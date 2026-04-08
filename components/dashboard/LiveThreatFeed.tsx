"use client";

import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { AlertCircle, AlertTriangle, Info, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type ThreatEvent = {
  id: string;
  type: string;
  source: string;
  severity: "critical" | "warning" | "info";
  timestamp: Date;
};

interface LiveThreatFeedProps {
  events: ThreatEvent[];
}

export function LiveThreatFeed({ events }: LiveThreatFeedProps) {
  return (
    <Card className="flex flex-col border-aegis-border bg-aegis-surface/40 backdrop-blur-md h-[400px]">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium text-white/90 flex items-center gap-2">
          <Terminal className="h-4 w-4 text-aegis-cyan" />
          Live Threat Activity
        </CardTitle>
        <div className="flex items-center gap-1">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-aegis-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-aegis-cyan"></span>
          </span>
          <span className="text-[10px] uppercase tracking-wider text-aegis-cyan font-bold">Live</span>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full pr-4">
          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {events.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: "auto" }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-start gap-4 rounded-lg border border-aegis-border/50 bg-aegis-navy/30 p-3"
                >
                  <div className={`mt-1 p-1.5 rounded-md ${
                    event.severity === 'critical' ? 'bg-destructive/10 text-destructive' :
                    event.severity === 'warning' ? 'bg-amber-500/10 text-amber-500' :
                    'bg-aegis-cyan/10 text-aegis-cyan'
                  }`}>
                    {event.severity === 'critical' ? <AlertCircle className="h-4 w-4" /> :
                     event.severity === 'warning' ? <AlertTriangle className="h-4 w-4" /> :
                     <Info className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-white/90">{event.type}</p>
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {format(event.timestamp, "HH:mm:ss")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground font-mono">{event.source}</p>
                      <Badge variant="outline" className={`text-[10px] h-4 uppercase ${
                        event.severity === 'critical' ? 'border-destructive/50 text-destructive' :
                        event.severity === 'warning' ? 'border-amber-500/50 text-amber-500' :
                        'border-aegis-cyan/50 text-aegis-cyan'
                      }`}>
                        {event.severity}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
