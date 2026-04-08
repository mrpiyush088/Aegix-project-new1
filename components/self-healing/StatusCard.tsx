"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, RefreshCw, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type DefensiveState = "HEALTHY" | "ATTACKED" | "HEALING" | "RECOVERED";

interface StatusCardProps {
  state: DefensiveState;
  protectionMode: boolean;
}

export function StatusCard({ state, protectionMode }: StatusCardProps) {
  const getStatusConfig = () => {
    switch (state) {
      case "HEALTHY":
      case "RECOVERED":
        return {
          label: "System Protected",
          sublabel: "Active Monitoring Enabled",
          icon: ShieldCheck,
          color: "text-aegis-cyan",
          glow: "bg-aegis-cyan/20",
          border: "border-aegis-cyan/30"
        };
      case "ATTACKED":
        return {
          label: "Under Attack",
          sublabel: "Threat Detected: Isolate Immediate",
          icon: ShieldAlert,
          color: "text-destructive",
          glow: "bg-destructive/20",
          border: "border-destructive/30"
        };
      case "HEALING":
        return {
          label: "Healing in Progress",
          sublabel: "Autonomous Remediation Active",
          icon: RefreshCw,
          color: "text-amber-500",
          glow: "bg-amber-500/20",
          border: "border-amber-500/30"
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <Card className={cn(
      "relative overflow-hidden border bg-aegis-surface/40 backdrop-blur-xl transition-all duration-500",
      config.border
    )}>
      {/* Dynamic Glow Effect */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: state === "HEALING" ? [0.4, 0.7, 0.4] : [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className={cn("absolute -right-20 -top-20 h-64 w-64 rounded-full blur-[80px]", config.glow)}
      />

      <CardContent className="relative flex items-center justify-between p-8">
        <div className="flex items-center gap-6">
          <div className={cn(
            "flex h-20 w-20 items-center justify-center rounded-2xl border bg-background/50",
            config.border,
            config.color
          )}>
            <motion.div
              animate={state === "HEALING" ? { rotate: 360 } : {}}
              transition={state === "HEALING" ? { repeat: Infinity, duration: 2, ease: "linear" } : {}}
            >
              <Icon className="h-10 w-10" />
            </motion.div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full animate-pulse", config.color.replace('text-', 'bg-'))} />
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Current Status</p>
            </div>
            <h2 className={cn("text-3xl font-black tracking-tight", config.color)}>{config.label}</h2>
            <p className="text-sm font-medium text-white/60">{config.sublabel}</p>
          </div>
        </div>

        <div className="hidden border-l border-aegis-border pl-12 sm:block">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Defense Policy</p>
          <div className="flex items-center gap-3">
             <div className={cn(
               "flex h-10 px-4 items-center justify-center rounded-lg border font-bold text-xs gap-2 transition-all",
               protectionMode 
                ? "bg-aegis-cyan/10 border-aegis-cyan/40 text-aegis-cyan" 
                : "bg-destructive/10 border-destructive/40 text-destructive"
             )}>
                <Zap className={cn("h-3 w-3", protectionMode ? "fill-aegis-cyan" : "fill-none")} />
                PROTECTION {protectionMode ? "ON" : "OFF"}
             </div>
          </div>
        </div>
      </CardContent>

      {/* Healing Progress Indicator */}
      {state === "HEALING" && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          className="absolute bottom-0 left-0 h-1 w-full bg-amber-500 origin-left shadow-[0_-4px_12px_rgba(245,158,11,0.5)]"
        />
      )}
    </Card>
  );
}
