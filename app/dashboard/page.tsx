"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  WifiOff
} from "lucide-react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ThreatChart } from "@/components/dashboard/ThreatChart";
import { LiveThreatFeed, ThreatEvent } from "@/components/dashboard/LiveThreatFeed";
import { AlertPanel } from "@/components/dashboard/AlertPanel";
import { BlockedIPTable } from "@/components/dashboard/BlockedIPTable";
import { ScenarioPanel } from "@/components/dashboard/ScenarioPanel";
import { Separator } from "@/components/ui/separator";
import { playAlertBeep } from "@/lib/sound";

const INITIAL_EVENTS: ThreatEvent[] = [
  { id: "1", type: "Multiple Failed Login Attempts", source: "192.168.1.104", severity: "warning", timestamp: new Date(Date.now() - 1000 * 60 * 2) },
  { id: "2", type: "SQL Injection Probe", source: "45.12.8.33", severity: "critical", timestamp: new Date(Date.now() - 1000 * 60 * 5) },
  { id: "3", type: "Authorized Access: Admin login", source: "Internal: admin_console", severity: "info", timestamp: new Date(Date.now() - 1000 * 60 * 12) },
  { id: "4", type: "Firewall Rule Updated", source: "System: NetGuard", severity: "info", timestamp: new Date(Date.now() - 1000 * 60 * 25) },
];

export default function DashboardPage() {
  const [events, setEvents] = useState<ThreatEvent[]>(INITIAL_EVENTS);

  // Function to add a new event (used by simulations and auto-timer)
  const addEvent = (type: string, source: string, severity: "critical" | "warning" | "info") => {
    const newEvent: ThreatEvent = {
       id: Math.random().toString(36).substring(7),
       type,
       source,
       severity,
       timestamp: new Date(),
    };
    setEvents(prev => [newEvent, ...prev].slice(0, 15)); // Keep last 15

    // Play alert sound for warning/critical
    if (severity === 'critical' || severity === 'warning') {
      playAlertBeep(severity === 'critical');
    }
  };

  // Simulated background activity
  useEffect(() => {
    const interval = setInterval(() => {
      const randomThreats = [
          { type: "Port Scan Detected", source: `IP: ${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.1.1`, severity: "info" as const },
          { type: "Credential Stuffing Attempt", source: "Endpoint: /auth/v1/login", severity: "warning" as const }
      ];
      if (Math.random() > 0.7) {
        const t = randomThreats[Math.floor(Math.random() * randomThreats.length)];
        addEvent(t.type, t.source, t.severity);
      }
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen bg-aegis-navy">
      {/* Sidebar - Fixed */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 items-center justify-between border-b border-aegis-border bg-aegis-navy/30 px-8 backdrop-blur-md">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">Security Command Centre</h2>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Node: Alpha-7 • Latency: 12ms • Status: Secure</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-aegis-cyan/20 bg-aegis-cyan/5 text-[10px] font-bold text-aegis-cyan">
                <div className="h-1.5 w-1.5 rounded-full bg-aegis-cyan animate-pulse" />
                ACTIVE DEFENSE ENABLED
             </div>
             <div className="h-8 w-8 rounded-full border border-aegis-border bg-aegis-surface flex items-center justify-center text-xs font-bold text-white">
                AD
             </div>
          </div>
        </header>

        {/* Scrollable Dashboard Area */}
        <div className="flex-1 overflow-y-auto p-8 aegis-grid-bg">
          <div className="mx-auto max-w-[1600px] space-y-8">
            
            {/* Metric Cards Row */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard 
                title="Threats Detected" 
                value="1,284" 
                trend={{ value: "+12%", isUp: false }} 
                icon={AlertCircle} 
              />
              <MetricCard 
                title="Active Alerts" 
                value="27" 
                trend={{ value: "-4%", isUp: true }} 
                icon={Activity} 
              />
              <MetricCard 
                title="Blocked IPs" 
                value="14,092" 
                trend={{ value: "+231", isUp: false }} 
                icon={WifiOff} 
              />
              <MetricCard 
                title="System Health" 
                value="99.8%" 
                trend={{ value: "+0.1%", isUp: true }} 
                icon={ShieldCheck} 
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-12">
              
              {/* Left Column: Analytics + Tables */}
              <div className="lg:col-span-8 space-y-6">
                <ThreatChart />
                <div className="grid gap-6 md:grid-cols-2">
                   <AlertPanel />
                   <BlockedIPTable />
                </div>
              </div>

              {/* Right Column: Feed + Simulation */}
              <div className="lg:col-span-4 space-y-6">
                <ScenarioPanel onTrigger={addEvent} />
                <LiveThreatFeed events={events} />
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
