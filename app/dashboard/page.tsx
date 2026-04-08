"use client";

import { useState, useEffect } from "react";
import { 
  AlertCircle, 
  Activity, 
  Users, 
  Settings, 
  LogOut, 
  Search,
  ShieldCheck,
  Zap,
  Lock,
  WifiOff,
  RefreshCw
} from "lucide-react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { cn } from "@/lib/utils";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ThreatChart } from "@/components/dashboard/ThreatChart";
import { LiveThreatFeed, ThreatEvent } from "@/components/dashboard/LiveThreatFeed";
import { AlertPanel } from "@/components/dashboard/AlertPanel";
import { BlockedIPTable, BlockedIPData } from "@/components/dashboard/BlockedIPTable";
import { ScenarioPanel } from "@/components/dashboard/ScenarioPanel";
import { LiveActivityPanel } from "@/components/dashboard/LiveActivityPanel";
import { Separator } from "@/components/ui/separator";
import { playAlertBeep } from "@/lib/sound";
import { 
  fetchDashboardMetrics, 
  fetchRecentEvents, 
  fetchBlockedIPs, 
  unblockIP,
  fetchUserStatus,
  sendHeartbeat,
  fetchLiveEvents,
  fetchConnectedWebsites,
  EventListResponse,
  WebsiteStats
} from "@/lib/aegisx";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [events, setEvents] = useState<ThreatEvent[]>([]);
  const [liveActivity, setLiveActivity] = useState<EventListResponse[]>([]);
  const [blockedIps, setBlockedIps] = useState<BlockedIPData[]>([]);
  const [websiteStats, setWebsiteStats] = useState<WebsiteStats[]>([]);
  const [metrics, setMetrics] = useState({
    total_threats: 0,
    active_alerts: 0,
    blocked_ips: 0,
    system_health: "99.8%"
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  
  // Audio & User Activity State
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [userStats, setUserStats] = useState({
    login_count: 0,
    active_minutes: 0
  });
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const refreshData = async () => {
    try {
      const [m, e, b, live, websites] = await Promise.all([
        fetchDashboardMetrics(),
        fetchRecentEvents(),
        fetchBlockedIPs(),
        fetchLiveEvents(),
        fetchConnectedWebsites()
      ]);

      setMetrics(m);
      setLiveActivity(live);
      setWebsiteStats(websites.websites);
      
      // Map backend events to frontend ThreatEvent type
      const mappedEvents: ThreatEvent[] = e.map(evt => ({
        id: evt.id.toString(),
        type: evt.event_type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        source: evt.ip_address,
        severity: evt.event_type.includes('failed') ? "warning" : "info",
        timestamp: new Date(evt.created_at)
      }));
      setEvents(mappedEvents);

      // Map backend blocked IPs to table data
      const mappedBlocked: BlockedIPData[] = b.map(blk => ({
        ip: blk.ip_address,
        reason: blk.reason,
        time: formatDistanceToNow(new Date(blk.created_at), { addSuffix: true }),
        severity: "high"
      }));
      setBlockedIps(mappedBlocked);

      setError(false);
      setLastUpdated(new Date());

      // SOC Alert Logic: Trigger beep for failed login on attempt #2
      if (live.length > 0 && isAudioEnabled) {
          const latest = live[0];
          const isSecondAttemptFailure = latest.status === "failed" && latest.attempt_number === 2;
          
          if (isSecondAttemptFailure) {
              // Trigger a 5-second alert sequence
              playAlertBeep(true); // Initial critical beep
              let count = 0;
              const interval = setInterval(() => {
                playAlertBeep(true);
                count++;
                if (count >= 4) clearInterval(interval); // ~5 seconds total
              }, 1200);
          }
      }

    } catch (err) {
      console.error("Dashboard sync error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Initial load and periodic polling
  useEffect(() => {
    // Get user from storage
    const email = localStorage.getItem("aegis_user_email");
    setUserEmail(email);

    refreshData();
    const interval = setInterval(refreshData, 2000); // Poll every 2s for Real-Time SOC feel
    return () => clearInterval(interval);
  }, []);

  // Heartbeat and Stats Polling
  useEffect(() => {
    if (!userEmail) return;

    const fetchStats = async () => {
      try {
        const stats = await fetchUserStatus(userEmail);
        setUserStats(stats);
      } catch (err) {
        console.error("Stats fetch failed:", err);
      }
    };

    fetchStats();
    
    // Heartbeat every 60s
    const heartbeatInterval = setInterval(() => {
       sendHeartbeat(userEmail).then(fetchStats);
    }, 60000);

    return () => clearInterval(heartbeatInterval);
  }, [userEmail]);

  const handleToggleAudio = () => {
    if (!isAudioEnabled) {
      // Direct user action to initialize AudioContext
      playAlertBeep(false);
      setIsAudioEnabled(true);
    } else {
      setIsAudioEnabled(false);
    }
  };

  const handleUnblock = async (ip: string) => {
    await unblockIP(ip);
    await refreshData();
  };

  const addSimulatedEvent = (type: string, source: string, severity: "critical" | "warning" | "info") => {
    // This local simulation still works for UI feedback, 
    // but the next poll will probably overwrite it with real DB events.
    const newEvent: ThreatEvent = {
       id: `sim-${Math.random().toString(36).substring(7)}`,
       type,
       source,
       severity,
       timestamp: new Date(),
    };
    setEvents(prev => [newEvent, ...prev].slice(0, 15));
    if (severity === 'critical' || severity === 'warning') {
      playAlertBeep(severity === 'critical');
    }
  };

  return (
    <div className="flex min-h-screen bg-aegis-navy">
      <Sidebar stats={userStats} />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 items-center justify-between border-b border-aegis-border bg-aegis-navy/30 px-8 backdrop-blur-md">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">Security Command Centre</h2>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
                <span>Node: Alpha-7</span>
                <span className="h-1 w-1 rounded-full bg-slate-700" />
                <span>Status: {error ? "Offline" : "Secure"}</span>
                <span className="h-1 w-1 rounded-full bg-slate-700" />
                <span>Sync: {formatDistanceToNow(lastUpdated, { addSuffix: true })}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleToggleAudio}
                className={cn(
                  "font-bold text-[10px] uppercase tracking-wider",
                  isAudioEnabled ? "text-emerald-500 bg-emerald-500/10" : "text-slate-500 bg-slate-500/10"
                )}
             >
                {isAudioEnabled ? (
                  <>
                    <Zap className="h-3.5 w-3.5 mr-2 animate-pulse" />
                    Audio On
                  </>
                ) : (
                  <>
                    <WifiOff className="h-3.5 w-3.5 mr-2" />
                    Audio Muted
                  </>
                )}
             </Button>
             <Button 
                variant="ghost" 
                size="sm" 
                onClick={refreshData}
                className="text-muted-foreground hover:text-aegis-cyan"
             >
                <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} />
                Sync
             </Button>
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-aegis-cyan/20 bg-aegis-cyan/5 text-[10px] font-bold text-aegis-cyan">
                <div className="h-1.5 w-1.5 rounded-full bg-aegis-cyan animate-pulse" />
                ACTIVE DEFENSE ENABLED
             </div>
          </div>
        </header>

        {/* Scrollable Dashboard Area */}
        <div className="flex-1 overflow-y-auto p-8 aegis-grid-bg">
          <div className="mx-auto max-w-[1600px] space-y-8">
            
            {/* Metric Cards Row */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard 
                title="Consolidated Threats" 
                value={metrics.total_threats.toLocaleString()} 
                trend={{ value: "+12%", isUp: false }} 
                icon={AlertCircle} 
              />
              <MetricCard 
                title="ShopSecure Feed" 
                value={websiteStats.find(w => w.name.toLowerCase().includes('shop'))?.event_count || 0} 
                trend={{ value: "Active", isUp: true }} 
                icon={Search} 
                className="border-violet-500/30"
              />
              <MetricCard 
                title="MediCare Feed" 
                value={websiteStats.find(w => w.name.toLowerCase().includes('medicare'))?.event_count || 0} 
                trend={{ value: "Active", isUp: true }} 
                icon={ShieldCheck} 
                className="border-blue-500/30"
              />
              <MetricCard 
                title="System Health" 
                value={metrics.system_health} 
                trend={{ value: "Stable", isUp: true }} 
                icon={Zap} 
              />
            </div>

            {/* Live SOC Activity Panel */}
            <LiveActivityPanel events={liveActivity} />

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-12">
              
              {/* Left Column: Analytics + Tables */}
              <div className="lg:col-span-8 space-y-6">
                <ThreatChart />
                <div className="grid gap-6 md:grid-cols-2">
                   <AlertPanel />
                   <BlockedIPTable data={blockedIps} onUnblock={handleUnblock} />
                </div>
              </div>

              {/* Right Column: Feed + Simulation */}
              <div className="lg:col-span-4 space-y-6">
                <ScenarioPanel onTrigger={addSimulatedEvent} />
                <LiveThreatFeed events={events} />
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
