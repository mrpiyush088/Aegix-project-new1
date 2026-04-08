"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { ScannerHeader } from "@/components/scanner/ScannerHeader";
import { ScannerInput } from "@/components/scanner/ScannerInput";
import { ScanningProgress, SCAN_STEPS } from "@/components/scanner/ScanningProgress";
import { ScannerResults, Finding } from "@/components/scanner/ScannerResults";
import { RemediationSection } from "@/components/scanner/RemediationSection";
import { ScannerHistory } from "@/components/scanner/ScannerHistory";
import { Separator } from "@/components/ui/separator";

/* ─── Mock Data ─────────────────────────────────────────────────────── */
const MOCK_FINDINGS: Finding[] = [
  {
    id: "f1",
    title: "Strict-Transport-Security (HSTS) Header Missing",
    severity: "high",
    description: "The HSTS header is not present in the HTTP response. This allows attackers to downgrade existing connections from HTTPS to HTTP.",
    impact: "Vulnerable to man-in-the-middle (MITM) attacks and cookie hijacking.",
  },
  {
    id: "f2",
    title: "Content-Security-Policy (CSP) Not Configured",
    severity: "medium",
    description: "No CSP header detected. CSP is a powerful security layer that helps detect and mitigate certain types of attacks, including Cross-Site Scripting (XSS).",
    impact: "Increased risk of XSS attacks and unauthorized data exfiltration from the client side.",
  },
  {
    id: "f3",
    title: "Insecure Cookie Configuration",
    severity: "critical",
    description: "Session cookies are missing the 'Secure' and 'HttpOnly' flags. This allows them to be captured over unencrypted connections or via JavaScript.",
    impact: "Session hijacking via side-channel attacks or malicious scripts.",
  },
  {
    id: "f4",
    title: "Outdated TLS Version Supported",
    severity: "low",
    description: "The server still supports TLS 1.0/1.1 which are deprecated and have known cryptographic weaknesses.",
    impact: "Potential for decryption of intercepted traffic using advanced crypto-analytical methods.",
  },
];

interface ResultData {
  score: number;
  grade: string;
  risk: "Low" | "Medium" | "High" | "Critical";
  findings: Finding[];
}

type ScanState = "IDLE" | "SCANNING" | "COMPLETED";

export default function ScannerPage() {
  const [state, setState] = useState<ScanState>("IDLE");
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [activeUrl, setActiveUrl] = useState("");
  const [scanData, setScanData] = useState<ResultData | null>(null);

  /* ─── Scan Simulation Logic ────────────────────────────────────────── */
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (state === "SCANNING") {
      interval = setInterval(() => {
        setProgress((prev) => {
          let next = prev + Math.floor(Math.random() * 8) + 2;
          
          if (scanData && prev >= 90) {
             next = prev + 10; // accelerate to 100 when data completes
          } else if (!scanData && next >= 95) {
             next = 95; // hover at 95% waiting for backend
          }
          
          if (next >= 100) {
            clearInterval(interval);
            setTimeout(() => setState("COMPLETED"), 800);
            return 100;
          }
          
          const stepIndex = Math.floor((next / 100) * SCAN_STEPS.length);
          setCurrentStep(Math.min(stepIndex, SCAN_STEPS.length - 1));
          
          return next;
        });
      }, 400);
    }
    return () => clearInterval(interval);
  }, [state, scanData]);

  const handleStartScan = async (url: string) => {
    setActiveUrl(url);
    setProgress(0);
    setCurrentStep(0);
    setScanData(null);
    setState("SCANNING");
    
    try {
      const res = await fetch("http://localhost:8000/scan-website", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
      const data = await res.json();
      
      interface FindingAPI {
         issue_name: string;
         severity: string;
         description: string;
         recommendation?: string;
      }
      const mappedFindings = data.findings.map((f: FindingAPI, i: number) => ({
         id: `f${i}`,
         title: f.issue_name,
         severity: f.severity.toLowerCase(),
         description: f.description,
         impact: f.recommendation || f.description 
      }));
      
      const healthScore = 100 - data.risk_score;
      setScanData({
         score: healthScore,
         grade: healthScore > 80 ? "A" : healthScore > 60 ? "B" : healthScore > 40 ? "C" : "D",
         risk: data.risk_score > 70 ? "Critical" : data.risk_score > 40 ? "High" : data.risk_score > 20 ? "Medium" : "Low",
         findings: mappedFindings
      });
    } catch (e) {
      console.error("Scan failed", e);
      // Fallback on error
      setScanData({
         score: 0,
         grade: "F",
         risk: "Critical",
         findings: [{
             id: "err_1",
             title: "Backend Connection Failure",
             severity: "critical",
             description: "Failed to reach Scanner Backend.",
             impact: "Service offline."
         }]
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-aegis-navy">
      {/* Sidebar - Fixed */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Consistent with Dashboard */}
        <header className="flex h-16 items-center justify-between border-b border-aegis-border bg-aegis-navy/30 px-8 backdrop-blur-md">
          <div className="flex items-center gap-3">
             <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest bg-aegis-cyan/5 border border-aegis-cyan/10 px-2 py-0.5 rounded">
                SEC-SCAN-V4
             </div>
             <Separator orientation="vertical" className="h-4 bg-aegis-border" />
             <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
               Crawler Engine: Active
             </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold text-aegis-cyan">
             SCANNER NODE: OMEGA-SCAN
          </div>
        </header>

        {/* Scrollable Scanner Area */}
        <div className="flex-1 overflow-y-auto p-8 aegis-grid-bg">
          <div className="mx-auto max-w-[1200px] space-y-8">
            
            <ScannerHeader />

            <div className="space-y-6">
              <ScannerInput onStartScan={handleStartScan} isLoading={state === "SCANNING"} />

              <AnimatePresence mode="wait">
                {state === "SCANNING" && (
                  <motion.div
                    key="scanning-state"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ScanningProgress currentStep={currentStep} progress={progress} />
                  </motion.div>
                )}

                {state === "COMPLETED" && (
                  <motion.div
                    key="results-state"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, type: "spring", damping: 20 }}
                    className="space-y-8"
                  >
                    <div className="flex items-center gap-4">
                       <h3 className="text-xl font-bold text-white flex gap-2 items-center">
                          Detailed Security Audit: <span className="text-aegis-cyan">{activeUrl}</span>
                       </h3>
                       <div className="h-px flex-1 bg-gradient-to-r from-aegis-cyan/30 to-transparent" />
                    </div>
                    
                    <ScannerResults data={scanData || {
                      score: 64,
                      grade: "D",
                      risk: "High",
                      findings: MOCK_FINDINGS
                    }} />

                    <RemediationSection />
                  </motion.div>
                )}
              </AnimatePresence>

              {state !== "SCANNING" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <ScannerHistory />
                </motion.div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
