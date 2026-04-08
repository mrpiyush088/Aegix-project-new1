"use client";

import { motion } from "framer-motion";
import { Play, Zap, ShieldAlert, FlaskConical, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface SimulationRigProps {
  onTriggerAttack: () => void;
  onStartHealing: () => void;
  state: "HEALTHY" | "ATTACKED" | "HEALING" | "RECOVERED";
}

export function SimulationRig({ onTriggerAttack, onStartHealing, state }: SimulationRigProps) {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader>
        <div className="flex items-center gap-2">
           <FlaskConical className="h-5 w-5 text-aegis-cyan" />
           <CardTitle className="text-lg font-bold text-white/90">Autonomous Simulation Rig</CardTitle>
        </div>
        <CardDescription className="text-xs">
          Simulate a zero-day attack lifecycle to demonstrate autonomous stabilization.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Button
            className="flex flex-col h-auto p-6 gap-3 border-destructive/20 bg-destructive/5 text-destructive hover:bg-destructive hover:text-white group transition-all"
            onClick={onTriggerAttack}
            disabled={state !== "HEALTHY" && state !== "RECOVERED"}
          >
            <div className="p-3 rounded-full bg-destructive/10 group-hover:bg-white/20 transition-colors">
               <Radio className="h-6 w-6 animate-pulse" />
            </div>
            <div className="text-center">
               <p className="text-sm font-bold">Trigger Attack</p>
               <p className="text-[10px] opacity-70">Simulate Breach</p>
            </div>
          </Button>

          <Button
            className="flex flex-col h-auto p-6 gap-3 border-aegis-cyan/20 bg-aegis-cyan/5 text-aegis-cyan hover:bg-aegis-cyan hover:text-aegis-navy group transition-all"
            onClick={onStartHealing}
            disabled={state !== "ATTACKED"}
          >
            <div className="p-3 rounded-full bg-aegis-cyan/10 group-hover:bg-aegis-navy/20 transition-colors">
               <Zap className="h-6 w-6" />
            </div>
            <div className="text-center">
               <p className="text-sm font-bold">Start Healing</p>
               <p className="text-[10px] opacity-70">Auto Stabilize</p>
            </div>
          </Button>
        </div>

        <div className="p-4 rounded-xl border border-aegis-border/20 bg-background/20">
          <div className="flex items-center justify-between mb-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
             <span>Simulation Stage</span>
             <span className="text-aegis-cyan">{state}</span>
          </div>
          <div className="flex items-center gap-1">
             {[ "HEALTHY", "ATTACKED", "HEALING", "RECOVERED" ].map((s, idx) => (
                <div key={s} className="flex-1 flex flex-col gap-2">
                   <div className={`h-1 rounded-full transition-all duration-500 ${
                     (state === s || (state === "RECOVERED" && s === "HEALTHY")) 
                      ? "bg-aegis-cyan shadow-[0_0_8px_rgba(0,255,224,0.5)]" 
                      : "bg-aegis-border/30"
                   }`} />
                </div>
             ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
