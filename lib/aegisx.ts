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
  event_type: "login_failed" | "login_success" | "api_abuse",
  event_metadata?: Record<string, string>
): Promise<{ id: number; is_blocked: boolean; message: string }> {
  const res = await fetch(`${AEGISX_API_BASE}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: AEGISX_DEMO_API_KEY,
      event_type,
      ip_address,
      event_metadata,
    }),
  });
  if (!res.ok) throw new Error(`events failed: ${res.status}`);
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
