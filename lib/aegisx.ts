/**
 * Shared AegisX demo configuration.
 * All demo sites use this real, seeded API key.
 */
export const AEGISX_API_BASE = "http://localhost:8000";
export const AEGISX_DEMO_API_KEY = "aegisx-demo-2024-medicare-shopsecure-key";

export async function checkIP(ipAddress: string): Promise<{ is_blocked: boolean }> {
  const res = await fetch(
    `${AEGISX_API_BASE}/check-ip?api_key=${AEGISX_DEMO_API_KEY}&ip_address=${encodeURIComponent(ipAddress)}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error(`check-ip failed: ${res.status}`);
  return res.json();
}

export async function reportEvent(
  ip_address: string,
  event_type: string,
  metadata: Record<string, unknown> = {},
  website_name?: string,
  user_email?: string,
  status?: "success" | "failed",
  attempt_number: number = 1
): Promise<{ id: number; is_blocked: boolean }> {
  const res = await fetch(`${AEGISX_API_BASE}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: AEGISX_DEMO_API_KEY,
      event_type,
      ip_address,
      website_name,
      user_email,
      status,
      attempt_number,
      event_metadata: metadata,
    }),
  });
  if (!res.ok) throw new Error(`report event failed: ${res.status}`);
  return res.json();
}

export async function fetchServiceStatus(): Promise<{
  system_state: string;
  recent_defenses: Array<{
    id: number;
    action_type: string;
    target: string;
    status: string;
    created_at: string;
  }>;
}> {
  const res = await fetch(`${AEGISX_API_BASE}/service-status`, { cache: "no-store" });
  if (!res.ok) throw new Error(`service-status failed: ${res.status}`);
  return res.json();
}

export async function fetchDashboardMetrics(): Promise<{
  total_threats: number;
  active_alerts: number;
  blocked_ips: number;
  system_health: string;
}> {
  const res = await fetch(`${AEGISX_API_BASE}/events/metrics`, { cache: "no-store" });
  if (!res.ok) throw new Error(`metrics failed: ${res.status}`);
  return res.json();
}

export interface EventListResponse {
  id: number;
  event_type: string;
  ip_address: string;
  website_name?: string;
  user_email?: string;
  attempt_number?: number;
  status?: string;
  created_at: string;
}

export interface WebsiteStats {
  name: string;
  event_count: number;
}

export interface ConnectedWebsitesResponse {
  total_websites: number;
  websites: WebsiteStats[];
}

export async function fetchRecentEvents(): Promise<EventListResponse[]> {
  const res = await fetch(`${AEGISX_API_BASE}/events/recent`, { cache: "no-store" });
  if (!res.ok) throw new Error(`recent events failed: ${res.status}`);
  return res.json();
}

export async function fetchLiveEvents(): Promise<EventListResponse[]> {
  const res = await fetch(`${AEGISX_API_BASE}/live-events`, { cache: "no-store" });
  if (!res.ok) throw new Error(`live events failed: ${res.status}`);
  return res.json();
}

export async function fetchConnectedWebsites(): Promise<ConnectedWebsitesResponse> {
  const res = await fetch(`${AEGISX_API_BASE}/connected-websites`, { cache: "no-store" });
  if (!res.ok) throw new Error(`websites failed: ${res.status}`);
  return res.json();
}

export async function fetchBlockedIPs(): Promise<Array<{
  id: number;
  ip_address: string;
  reason: string;
  created_at: string;
}>> {
  const res = await fetch(`${AEGISX_API_BASE}/events/blocked-ips`, { cache: "no-store" });
  if (!res.ok) throw new Error(`blocked-ips failed: ${res.status}`);
  return res.json();
}

export async function unblockIP(ipAddress: string): Promise<{ message: string }> {
  const res = await fetch(`${AEGISX_API_BASE}/unblock-ip`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ip_address: ipAddress }),
  });
  if (!res.ok) throw new Error(`unblock failed: ${res.status}`);
  return res.json();
}

export async function recordSelfHealingAction(
  action_type: string,
  target: string,
  status: "success" | "failure" | "pending" = "success"
): Promise<{ id: number }> {
  const res = await fetch(`${AEGISX_API_BASE}/self-healing/actions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action_type, target, status }),
  });
  if (!res.ok) throw new Error(`record action failed: ${res.status}`);
  return res.json();
}

export async function sendHeartbeat(email: string): Promise<void> {
  await fetch(`${AEGISX_API_BASE}/auth/heartbeat?email=${encodeURIComponent(email)}`, {
    method: "POST"
  });
}

export async function fetchUserStatus(email: string): Promise<{
  login_count: number;
  active_minutes: number;
  last_login?: string;
}> {
  const res = await fetch(`${AEGISX_API_BASE}/auth/status?email=${encodeURIComponent(email)}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`fetch status failed: ${res.status}`);
  return res.json();
}
