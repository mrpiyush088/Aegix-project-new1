"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { StatusCard, DefensiveState } from "@/components/self-healing/StatusCard";
import { ActivityLog, HealingAction } from "@/components/self-healing/ActivityLog";
import { ActionPanel } from "@/components/self-healing/ActionPanel";
import { ControlPanel } from "@/components/self-healing/ControlPanel";
import { SimulationRig } from "@/components/self-healing/SimulationRig";
import { Separator } from "@/components/ui/separator";
import { playAlertBeep } from "@/lib/sound";
import { fetchServiceStatus } from "@/lib/aegisx";

export default function SelfHealingPage() {
  const [state, setState] = useState<DefensiveState>("HEALTHY");
  const [isProtected, setIsProtected] = useState(true);
  const [actions, setActions] = useState<HealingAction[]>([]);
  const [liveState, setLiveState] = useState<string>("healthy");
  const [backendConnected, setBackendConnected] = useState(false);

  /* ── Poll real backend data every 5 seconds ───────────────────── */
  useEffect(() => {
    const loadLiveData = async () => {
      try {
        const data = await fetchServiceStatus();
        setLiveState(data.system_state);
        setBackendConnected(true);

        // Convert backend actions to HealingAction shape for ActivityLog
        const liveActions: HealingAction[] = data.recent_defenses.map(a => ({
          id: String(a.id),
          action: a.action_type === "block_ip"
            ? `ISOLATION: Blocked IP ${a.target} (Autonomous)`
            : `SYSTEM: Protection mode activated for ${a.target}`,
          type: a.action_type === "block_ip" ? "ISOLATION" : "SYSTEM",
          timestamp: new Date(a.created_at),
        }));

        setActions(prev => {
          // Merge: prepend live actions that aren't already in local state
          const existingIds = new Set(prev.map(p => p.id));
          const newOnes = liveActions.filter(a => !existingIds.has(a.id));
          return [...newOnes, ...prev];
        });

        // Sync defensive state gauge with live backend state
        if (data.system_state === "protected" && state === "HEALTHY") {
          setState("RECOVERED");
        }
      } catch {
        setBackendConnected(false);
      }
    };

    loadLiveData();
    const interval = setInterval(loadLiveData, 5000);
    return () => clearInterval(interval);
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  const addAction = (action: string, type: HealingAction["type"]) => {
    const newAction: HealingAction = {
      id: Math.random().toString(36).substring(7),
      action,
      type,
      timestamp: new Date(),
    };
    setActions(prev => [newAction, ...prev]);

    if (type === 'THREAT') {
      playAlertBeep(action.includes('CRITICAL'));
    }
  };

  const handleTriggerAttack = () => {
    setState("ATTACKED");
    addAction("CRITICAL: Brute force attack detected on Auth-Node-7", "THREAT");
    addAction("ALERT: Multiple authentication failures for user 'root'", "THREAT");
  };

  const handleStartHealing = () => {
    setState("HEALING");
    setTimeout(() => { addAction("ISOLATION: Blocking origin IP 185.22.10.43 (Permanent)", "ISOLATION"); }, 1500);
    setTimeout(() => { addAction("RECOVERY: Resetting failed login counters for root", "RECOVERY"); }, 3500);
    setTimeout(() => { addAction("RECOVERY: Restarting Authentication microservice", "RECOVERY"); }, 6000);
    setTimeout(() => {
      addAction("SYSTEM: Node Alpha-7 health verified. Policy stable.", "SYSTEM");
      setState("RECOVERED");
    }, 10000);
  };

  const handleReset = () => {
    setState("HEALTHY");
    setActions([]);
  };

  return (
    <div className="flex min-h-screen bg-aegis-navy">
      {/* Sidebar - Fixed */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header Consistency */}
        <header className="flex h-16 items-center justify-between border-b border-aegis-border bg-aegis-navy/30 px-8 backdrop-blur-md">
          <div className="flex items-center gap-3">
             <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest bg-aegis-cyan/5 border border-aegis-cyan/10 px-2 py-0.5 rounded">
                HEALING-PROTOCOL-V2
             </div>
             <Separator orientation="vertical" className="h-4 bg-aegis-border" />
             <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
                Engine Status: {state === "HEALTHY" ? "Dormant" : "Engaged"}
             </p>
          </div>
          <div className="flex items-center gap-4">
            {/* Live backend connection indicator */}
            <div className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 rounded-full ${backendConnected ? "bg-emerald-500 animate-pulse" : "bg-slate-600"}`} />
              <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                {backendConnected ? `SOC: ${liveState.toUpperCase()}` : "SOC: OFFLINE"}
              </span>
            </div>
            <Separator orientation="vertical" className="h-4 bg-aegis-border" />
            <div className="text-xs font-bold text-aegis-cyan">
              SELF-HEALING NODE: BETA-REMEDY
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8 aegis-grid-bg">
          <div className="mx-auto max-w-[1400px] space-y-8">
            
            {/* Header Title */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-white">Autonomous Self-Healing Engine</h1>
              <p className="text-muted-foreground max-w-2xl">
                AegisX leverages AI to detect anomalies and automatically deploy the appropriate defensive actions to stabilize the perimeter without manual intervention.
              </p>
            </div>

            {/* Top Status Area */}
            <StatusCard state={state} protectionMode={isProtected} />

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-12">
              
              {/* Left Column: Simulation & Controls */}
              <div className="lg:col-span-4 space-y-6">
                 <SimulationRig 
                   onTriggerAttack={handleTriggerAttack} 
                   onStartHealing={handleStartHealing} 
                   state={state} 
                 />
                 <ControlPanel 
                   protectionMode={isProtected} 
                   onToggleProtection={setIsProtected} 
                   onReset={handleReset}
                   isHealing={state === "HEALING"}
                 />
              </div>

              {/* Right Column: Actions & Logs */}
              <div className="lg:col-span-8 space-y-6">
                 <ActionPanel isHealing={state === "HEALING" || state === "ATTACKED"} />
                 <ActivityLog actions={actions} />
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
