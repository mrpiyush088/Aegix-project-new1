"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  ShieldAlert, 
  RefreshCw, 
  WifiOff, 
  Lock, 
  Terminal, 
  History 
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export type HealingAction = {
  id: string;
  action: string;
  type: "ISOLATION" | "RECOVERY" | "SYSTEM" | "THREAT";
  timestamp: Date;
};

interface ActivityLogProps {
  actions: HealingAction[];
}

export function ActivityLog({ actions }: ActivityLogProps) {
  const getActionIcon = (type: HealingAction["type"]) => {
    switch (type) {
      case "ISOLATION": return <WifiOff className="h-4 w-4" />;
      case "RECOVERY": return <RefreshCw className="h-4 w-4" />;
      case "THREAT": return <ShieldAlert className="h-4 w-4" />;
      case "SYSTEM": return <ShieldCheck className="h-4 w-4" />;
      default: return <Terminal className="h-4 w-4" />;
    }
  };

  const getActionColor = (type: HealingAction["type"]) => {
    switch (type) {
      case "ISOLATION": return "text-orange-500 bg-orange-500/10 border-orange-500/20";
      case "RECOVERY": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      case "THREAT": return "text-destructive bg-destructive/10 border-destructive/20";
      case "SYSTEM": return "text-aegis-cyan bg-aegis-cyan/10 border-aegis-cyan/20";
      default: return "text-muted-foreground bg-muted/10 border-muted/20";
    }
  };

  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md h-[400px]">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-lg font-bold text-white/90 flex items-center gap-2">
            <History className="h-5 w-5 text-aegis-cyan" />
            Autonomous Activity Log
          </CardTitle>
          <CardDescription className="text-xs">
            Real-time feed of defensive actions taken by the self-healing engine.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-[300px] px-6">
          <div className="space-y-3 pb-6">
            <AnimatePresence initial={false}>
              {actions.map((act) => (
                <motion.div
                  key={act.id}
                  initial={{ opacity: 0, x: -20, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: "auto" }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4, type: "spring", damping: 15 }}
                  className="flex items-start gap-4 p-3 rounded-lg border border-aegis-border/20 bg-background/20 group hover:border-aegis-cyan/30 transition-all"
                >
                  <div className={`mt-1 p-2 rounded-md border flex items-center justify-center ${getActionColor(act.type)}`}>
                    {getActionIcon(act.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                        {act.type} ACTION
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {format(act.timestamp, "HH:mm:ss.SS")}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white/90 group-hover:text-aegis-cyan transition-colors">
                      {act.action}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {actions.length === 0 && (
              <p className="text-center text-xs text-muted-foreground py-12">
                No defensive actions recorded in the current session.
              </p>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
