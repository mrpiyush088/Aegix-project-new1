"use client";

import { motion } from "framer-motion";
import { Zap, RotateCcw, ShieldCheck, ShieldOff, AlertCircle } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

interface ControlPanelProps {
  protectionMode: boolean;
  onToggleProtection: (val: boolean) => void;
  onReset: () => void;
  isHealing: boolean;
}

export function ControlPanel({ 
  protectionMode, 
  onToggleProtection, 
  onReset,
  isHealing 
}: ControlPanelProps) {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white/90">Manual Override Controls</CardTitle>
        <CardDescription className="text-xs">
          Manually trigger system-wide defensive policies or reset current healing state.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 rounded-xl border border-aegis-border/20 bg-background/20">
          <div className="space-y-1">
            <Label className="text-sm font-bold text-white/90 cursor-pointer" htmlFor="protection-mode">
              Global Protection Mode
            </Label>
            <p className="text-[11px] text-muted-foreground">
              {protectionMode 
                ? "Automatic response and self-healing active." 
                : "Defensive actions disabled. Manual only."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {protectionMode ? (
              <ShieldCheck className="h-5 w-5 text-aegis-cyan" />
            ) : (
              <ShieldOff className="h-5 w-5 text-destructive" />
            )}
            <Switch 
              id="protection-mode"
              checked={protectionMode}
              onCheckedChange={onToggleProtection}
              disabled={isHealing}
            />
          </div>
        </div>

        <div className="space-y-4">
          <Button
            variant="outline"
            className="w-full h-11 border-destructive/20 bg-destructive/5 text-destructive hover:bg-destructive hover:text-white font-bold gap-2"
            onClick={onReset}
            disabled={isHealing}
          >
            <RotateCcw className="h-4 w-4" />
            Reset System State
          </Button>
          
          <div className="flex items-start gap-2 p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
            <AlertCircle className="h-3.5 w-3.5 text-orange-500 mt-0.5" />
            <p className="text-[10px] text-orange-200/80 leading-relaxed italic">
              Resetting will clear all active blocks, flush the activity log, and return the engine to its baseline state. USE WITH CAUTION.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
