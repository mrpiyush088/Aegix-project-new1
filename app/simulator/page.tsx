"use client";

import { useState, useEffect, useCallback } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { KillChain } from "@/components/simulator/KillChain";
import { SimulatorControls } from "@/components/simulator/SimulatorControls";
import { SimulationLog, TacticalLog } from "@/components/simulator/SimulationLog";
import { Separator } from "@/components/ui/separator";
import { playAlertBeep } from "@/lib/sound";
import { reportEvent } from "@/lib/aegisx";
import { 
  Terminal, 
  Cpu, 
  Activity, 
  ShieldAlert, 
  Zap, 
  Settings2,
  AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SimulatorPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentStage, setCurrentStage] = useState(-1);
  const [logs, setLogs] = useState<TacticalLog[]>([]);
  const [status, setStatus] = useState<"idle" | "active" | "blocked">("idle");

  const addLog = useCallback((message: string, type: TacticalLog["type"] = "info") => {
    const newLog: TacticalLog = {
      id: Math.random().toString(36).substring(7),
      message,
      type,
      timestamp: new Date(),
    };
    setLogs(prev => [...prev].slice(-50).concat(newLog)); // Keep buffer clean
  }, []);


  const handleStart = (scenario: string) => {
    setIsRunning(true);
    setIsPaused(false);
    setCurrentStage(0);
    setStatus("active");
    setLogs([]);
    addLog(`INITIALIZING ADVERSARY EMULATION: ${scenario.toUpperCase()}`, "info");
    addLog("PHASE 01: EXTERNAL RECONNAISSANCE INITIATED", "info");
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    setCurrentStage(-1);
    setStatus("idle");
    addLog("SIMULATION ABORTED BY USER: CLEANING ENVIRONMENT", "error");
  };

  // Simulation Stage Logic
  useEffect(() => {
    if (!isRunning || isPaused || currentStage >= 6 || status === "blocked") return;

    const timer = setTimeout(() => {
      const nextStage = currentStage + 1;
      
      // Artificial logic for "blocking" at Phase 3 (Exploitation) for demo
      if (nextStage === 3) {
         setStatus("blocked");
         addLog(`CRITICAL: HEURISTIC ENGINE DETECTED EXPLOIT PATTERN`, "error");
         addLog(`ACTION: ISOLATING TARGET NODE ALPHA-09`, "success");
         addLog(`THREAT NEUTRALIZED AT EXPLOITATION STAGE`, "success");
         playAlertBeep(true);
         return;
      }

      setCurrentStage(nextStage);
      
      const phaseLogs = [
        "PHASE 02: WEAPONIZATION - PAYLOAD WRAPPED IN SSL",
        "PHASE 03: DELIVERY - PHISHING VECTOR EXECUTED",
        "PHASE 04: EXPLOITATION - CVE-2024-8231 ATTEMPTED",
        "PHASE 05: INSTALLATION - LATERAL MOVEMENT TOOLS DEPLOYED",
        "PHASE 06: C&C - ESTABLISHING OUTBOUND TUNNEL",
        "PHASE 07: ACTIONS - DATA EXFILTRATION IN PROGRESS"
      ];
      
      const eventTypes = [
        "sim_weaponization",
        "sim_delivery",
        "sim_exploitation",
        "sim_installation",
        "sim_command_control",
        "sim_actions_exfiltration"
      ];

      addLog(phaseLogs[currentStage], "warning");
      
      // Report simulation step to backend for Dashboard visibility
      if (currentStage >= 0 && currentStage < eventTypes.length) {
        reportEvent("10.0.0.1", eventTypes[currentStage] as "login_failed" | "login_success" | "api_abuse", { 
          scenario: "Tactical Emulation",
          stage_index: currentStage.toString() 
        }).catch(err => console.error("Sim report failed:", err));
      }

      if (currentStage > 0) playAlertBeep(false);

    }, 3000);

    return () => clearTimeout(timer);
  }, [isRunning, isPaused, currentStage, status, addLog]);

  return (
    <div className="flex min-h-screen bg-aegis-navy">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-aegis-border bg-aegis-navy/30 px-8 backdrop-blur-md">
           <div className="flex items-center gap-3">
              <Terminal className="h-4 w-4 text-aegis-cyan" />
              <Separator orientation="vertical" className="h-4 bg-aegis-border" />
              <div className="flex flex-col">
                 <h2 className="text-sm font-bold tracking-tight text-white uppercase tracking-widest">Tactical Simulator</h2>
                 <p className="text-[9px] text-muted-foreground uppercase">Virtual Sandbox Environment • Alpha-Sector</p>
              </div>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="hidden sm:flex items-center gap-4">
                 <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-aegis-cyan animate-pulse" />
                    <span className="text-[9px] font-bold text-muted-foreground uppercase">AI Monitoring Active</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Zap className="h-3 w-3 text-amber-500" />
                    <span className="text-[9px] font-bold text-muted-foreground uppercase">DORMANT THREATS: 0</span>
                 </div>
              </div>
              <div className="h-8 w-8 rounded-full border border-aegis-border bg-aegis-surface flex items-center justify-center text-[10px] font-bold text-white">
                 A7
              </div>
           </div>
        </header>

        {/* Workspace Area */}
        <div className="flex-1 overflow-y-auto p-8 aegis-grid-bg">
          <div className="mx-auto max-w-[1500px] space-y-8 pb-12">
            
            {/* Stage Tracker */}
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-black text-white italic tracking-tighter">CYBER KILL CHAIN TRACKER</h1>
                  <Badge variant="outline" className={`border-aegis-cyan/30 text-aegis-cyan bg-aegis-cyan/5 font-mono text-[10px] ${isRunning ? "flex" : "hidden"}`}>
                     LINK_STATE: {isPaused ? "PAUSED" : "FLOWING"}
                  </Badge>
               </div>
               <KillChain currentStage={currentStage} status={status} />
            </div>

            <div className="grid gap-6 lg:grid-cols-12 h-[500px]">
              {/* Left: Controls & Context */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                 <SimulatorControls 
                   onStart={handleStart} 
                   onReset={handleReset} 
                   isRunning={isRunning} 
                   isPaused={isPaused} 
                   onTogglePause={() => setIsPaused(!isPaused)} 
                 />

                 <Card className="flex-1 border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
                    <CardHeader className="py-4">
                       <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                          <Settings2 className="h-3 w-3" />
                          Adversary Intelligence
                       </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                       {status === "active" ? (
                          <div className="space-y-4">
                             <div className="flex items-start gap-3 p-3 rounded-lg border border-amber-500/20 bg-amber-500/5">
                                <AlertTriangle className="h-4 w-4 text-amber-500 mt-1" />
                                <div className="space-y-1">
                                   <p className="text-xs font-bold text-white">Aggressive Lateral Movement</p>
                                   <p className="text-[10px] text-muted-foreground leading-relaxed italic">The system has identified high-velocity lateral movement. AI engine is calculating remediation blast-radius.</p>
                                </div>
                             </div>
                          </div>
                       ) : (
                          <p className="text-[10px] text-muted-foreground italic text-center py-10 opacity-50">Launch a scenario to view real-time adversary analysis.</p>
                       )}
                    </CardContent>
                 </Card>
              </div>

              {/* Right: Tactical Log */}
              <div className="lg:col-span-8">
                 <SimulationLog logs={logs} />
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

function Card({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-xl border border-aegis-border bg-aegis-surface/40", className)}>{children}</div>;
}
function CardHeader({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <div className={cn("p-6", className)}>{children}</div>;
}
function CardTitle({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <h3 className={cn("text-lg font-bold", className)}>{children}</h3>;
}
function CardContent({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <div className={cn("px-6 pb-6", className)}>{children}</div>;
}
function Badge({ children, className, variant }: { children?: React.ReactNode; className?: string; variant?: string }) {
  return <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold border", className)}>{children}</span>;
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
