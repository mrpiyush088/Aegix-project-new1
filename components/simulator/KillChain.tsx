"use client";

import { motion } from "framer-motion";
import { 
  Search, 
  Hammer, 
  Send, 
  Zap, 
  Download, 
  Wifi, 
  Flag 
} from "lucide-react";
import { cn } from "@/lib/utils";

const KILL_CHAIN_STAGES = [
  { id: "recon", label: "Reconnaissance", icon: Search },
  { id: "weaponization", label: "Weaponization", icon: Hammer },
  { id: "delivery", label: "Delivery", icon: Send },
  { id: "exploitation", label: "Exploitation", icon: Zap },
  { id: "installation", label: "Installation", icon: Download },
  { id: "cnc", label: "Command & Control", icon: Wifi },
  { id: "actions", label: "Actions on Objectives", icon: Flag },
];

interface KillChainProps {
  currentStage: number; // 0 to 6
  status: "idle" | "active" | "blocked";
}

export function KillChain({ currentStage, status }: KillChainProps) {
  return (
    <div className="w-full py-12 px-10 rounded-2xl border border-aegis-border bg-aegis-surface/40 backdrop-blur-md overflow-hidden relative">
      <div className="flex items-center justify-between relative z-10">
        {KILL_CHAIN_STAGES.map((stage, idx) => {
          const isPast = idx < currentStage;
          const isCurrent = idx === currentStage;
          const isPending = idx > currentStage;
          const Icon = stage.icon;

          return (
            <div key={stage.id} className="flex flex-col items-center group relative">
              {/* Connector Line */}
              {idx < KILL_CHAIN_STAGES.length - 1 && (
                <div className="absolute top-7 left-1/2 w-full h-[2px] bg-aegis-border/30 -z-10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: isPast ? "100%" : 0 }}
                    className="h-full bg-aegis-cyan shadow-[0_0_8px_rgba(0,255,224,0.5)]"
                    transition={{ duration: 0.8 }}
                  />
                </div>
              )}

              {/* Stage Icon Circle */}
              <motion.div
                animate={isCurrent ? { 
                  scale: [1, 1.1, 1],
                  borderColor: status === "blocked" ? "rgba(239, 68, 68, 0.4)" : "rgba(0, 255, 224, 0.4)"
                } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
                className={cn(
                  "h-14 w-14 rounded-full border-2 flex items-center justify-center transition-all duration-500",
                  isPast && "bg-aegis-cyan/10 border-aegis-cyan text-aegis-cyan shadow-[0_0_15px_rgba(0,255,224,0.3)]",
                  isCurrent && (status === "blocked" ? "bg-destructive/10 border-destructive text-destructive" : "bg-aegis-cyan/20 border-aegis-cyan text-aegis-cyan"),
                  isPending && "bg-background/20 border-aegis-border/40 text-muted-foreground"
                )}
              >
                <Icon className={cn("h-6 w-6", isCurrent && "animate-pulse")} />
              </motion.div>

              {/* Label */}
              <div className="mt-4 text-center">
                <p className={cn(
                  "text-[10px] font-bold uppercase tracking-widest transition-colors",
                  isPast || isCurrent ? "text-white" : "text-muted-foreground"
                )}>
                  {stage.label}
                </p>
                {isCurrent && (
                   <motion.p 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     className={cn(
                       "text-[9px] font-medium italic mt-1",
                       status === "blocked" ? "text-destructive" : "text-aegis-cyan"
                     )}
                   >
                     {status === "blocked" ? "BLOCKED" : "ACTIVE"}
                   </motion.p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none aegis-grid-bg" />
    </div>
  );
}
