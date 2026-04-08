"use client";

import { motion } from "framer-motion";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Skull, 
  Zap, 
  Wifi, 
  Database,
  Terminal,
  Gauge
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SCENARIOS = [
  { id: "ransom", name: "Ransomware Delivery", icon: Database, color: "text-destructive", description: "Stealthy credential harvesting followed by data encryption." },
  { id: "exfil", name: "Data Exfiltration", icon: Wifi, color: "text-amber-500", description: "Long-term persistence with slow data tunneling over DNS." },
  { id: "ddos", name: "Targeted API Abuse", icon: Zap, color: "text-aegis-cyan", description: "Distributed exhaustion of specific microservice endpoints." },
];

interface SimulatorControlsProps {
  onStart: (scenario: string) => void;
  onReset: () => void;
  isPaused: boolean;
  onTogglePause: () => void;
  isRunning: boolean;
}

export function SimulatorControls({ 
  onStart, 
  onReset, 
  isPaused, 
  onTogglePause, 
  isRunning 
}: SimulatorControlsProps) {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader>
        <div className="flex items-center gap-2">
           <Terminal className="h-5 w-5 text-aegis-cyan" />
           <CardTitle className="text-lg font-bold text-white/90">Tactical Control Center</CardTitle>
        </div>
        <CardDescription className="text-xs">
          Select an adversary scenario and configure execution parameters.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-3">
          {SCENARIOS.map((scenario) => (
            <motion.button
              key={scenario.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onStart(scenario.id)}
              disabled={isRunning}
              className={cn(
                "flex flex-col gap-2 p-4 rounded-xl border text-left transition-all",
                isRunning ? "opacity-50 grayscale border-aegis-border/20 bg-background/20" : "border-aegis-border/40 bg-aegis-navy/20 hover:border-aegis-cyan/30 hover:bg-aegis-navy/40"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <div className={cn("p-1.5 rounded-md bg-background/50 border border-aegis-border", scenario.color)}>
                      <scenario.icon className="h-4 w-4" />
                   </div>
                   <span className="text-sm font-bold text-white/90">{scenario.name}</span>
                </div>
                <Badge variant="outline" className="text-[9px] border-aegis-cyan/40 text-aegis-cyan">READY</Badge>
              </div>
              <p className="text-[10px] text-muted-foreground leading-tight">
                {scenario.description}
              </p>
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
           <Button
             variant="outline"
             onClick={onTogglePause}
             disabled={!isRunning}
             className="h-10 border-aegis-border bg-background/20 font-bold gap-2 text-xs"
           >
              {isPaused ? <Play className="h-3 w-3 fill-current" /> : <Pause className="h-3 w-3 fill-current" />}
              {isPaused ? "RESUME" : "PAUSE"}
           </Button>
           <Button
             variant="outline"
             onClick={onReset}
             disabled={!isRunning}
             className="h-10 border-destructive/20 text-destructive bg-destructive/5 hover:bg-destructive hover:text-white font-bold gap-2 text-xs"
           >
              <RotateCcw className="h-3 w-3" />
              ABORT
           </Button>
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg bg-aegis-cyan/5 border border-aegis-cyan/10">
           <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-aegis-cyan" />
              <span className="text-[10px] font-bold text-aegis-cyan uppercase">Sim Speed</span>
           </div>
           <span className="text-xs font-mono text-white">1.2x (Fast)</span>
        </div>
      </CardContent>
    </Card>
  );
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
