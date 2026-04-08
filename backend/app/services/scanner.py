import requests
from requests.packages.urllib3.exceptions import InsecureRequestWarning
from sqlalchemy.orm import Session
from ..models import security as models
from urllib.parse import urlparse

# Suppress certificate warnings for scanner
requests.packages.urllib3.disable_warnings(InsecureRequestWarning)

def assign_score(severity: str) -> int:
    if severity == "high": return 40
    if severity == "medium": return 20
    if severity == "low": return 10
    return 0

def resolve_url(url: str):
    if not url.startswith("http"):
        return "http://" + url
    return url

def scan_website(db: Session, url: str):
    target_url = resolve_url(url)
    findings_list = []
    
    parsed = urlparse(target_url)
    domain = f"{parsed.scheme}://{parsed.netloc}"

    # Check 1: HTTPS check
    if parsed.scheme == "http":
        findings_list.append({
            "issue_name": "Insecure Protocol (HTTP)",
            "severity": "high",
            "description": "The website is served over unencrypted HTTP, leaving traffic exposed to interception.",
            "recommendation": "Enable HTTPS redirect and configure TLS certificates."
        })

    # Execute main request
    host_unreachable = False
    try:
        response = requests.get(domain, timeout=5, verify=False)
        
        # Check 2: Security Headers
        headers = response.headers
        if "Content-Security-Policy" not in headers:
            findings_list.append({
                "issue_name": "Missing Content-Security-Policy",
                "severity": "low",
                "description": "CSP protects against XSS attacks and data injection.",
                "recommendation": "Add a CSP header defining trusted script sources."
            })
            
        if "Strict-Transport-Security" not in headers and parsed.scheme == "https":
            findings_list.append({
                "issue_name": "Missing HSTS Header",
                "severity": "medium",
                "description": "HSTS ensures browsers only connect via HTTPS.",
                "recommendation": "Add Strict-Transport-Security header."
            })
            
        if "X-Frame-Options" not in headers:
            findings_list.append({
                "issue_name": "Missing X-Frame-Options",
                "severity": "low",
                "description": "Protects against clickjacking attacks.",
                "recommendation": "Add X-Frame-Options set to DENY or SAMEORIGIN."
            })

        # Check 3: Response Status
        if response.status_code >= 400:
            findings_list.append({
                "issue_name": f"Server Error ({response.status_code})",
                "severity": "low",
                "description": f"The root endpoint returned a {response.status_code} status.",
                "recommendation": "Investigate root index availability."
            })
            
    except requests.exceptions.RequestException as e:
        host_unreachable = True
        findings_list.append({
            "issue_name": "Host Unreachable",
            "severity": "high",
            "description": f"Could not establish a reliable connection: {str(e)}",
            "recommendation": "Verify host availability and DNS propagation."
        })

    # Check 4: Endpoint Probing
    if not host_unreachable:
        probes = ["/admin", "/login", "/debug"]
        for probe in probes:
            probe_url = f"{domain}{probe}"
            try:
                r = requests.get(probe_url, timeout=3, verify=False, allow_redirects=False)
                if r.status_code == 200:
                    findings_list.append({
                        "issue_name": f"Exposed Endpoint ({probe})",
                        "severity": "medium",
                        "description": f"The endpoint {probe} is accessible without authentication wrappers.",
                        "recommendation": "Restrict access via WAF or internal networking rules."
                    })
            except:
                pass # ignore timeouts on probes

    # Calculate Total Risk
    total_score = sum([assign_score(f["severity"]) for f in findings_list])
    risk_score = min(total_score, 100)
    
    # Save to Database
    db_scan = models.WebsiteScan(
        url=target_url,
        risk_score=risk_score
    )
    db.add(db_scan)
    db.commit()
    db.refresh(db_scan)
    
    finding_objects = []
    for f in findings_list:
        db_finding = models.WebsiteFinding(
            scan_id=db_scan.id,
            issue_name=f["issue_name"],
            severity=f["severity"],
            description=f["description"],
            recommendation=f["recommendation"]
        )
        db.add(db_finding)
        finding_objects.append(db_finding)
        
    db.commit()
    
    return {
        "url": db_scan.url,
        "risk_score": db_scan.risk_score,
        "findings": finding_objects
    }
