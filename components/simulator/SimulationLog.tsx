"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Copy, ShieldCheck, TerminalSquare } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";
import { useEffect, useRef } from "react";

export type TacticalLog = {
  id: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
};

interface SimulationLogProps {
  logs: TacticalLog[];
}

export function SimulationLog({ logs }: SimulationLogProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getColor = (type: TacticalLog["type"]) => {
    switch (type) {
      case "success": return "text-aegis-cyan";
      case "error": return "text-destructive";
      case "warning": return "text-amber-500";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="flex flex-col h-full border border-aegis-border bg-aegis-navy/80 rounded-2xl overflow-hidden backdrop-blur-md">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-background/40 border-b border-aegis-border">
        <div className="flex items-center gap-2">
           <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-destructive/50" />
              <div className="h-2.5 w-2.5 rounded-full bg-amber-500/50" />
              <div className="h-2.5 w-2.5 rounded-full bg-aegis-cyan/50" />
           </div>
           <span className="text-[10px] font-mono font-bold text-muted-foreground ml-3 flex items-center gap-1.5">
             <TerminalSquare className="h-3 w-3" />
             TACTICAL_FEED_STDOUT
           </span>
        </div>
        <Copy className="h-3 w-3 text-muted-foreground hover:text-white cursor-pointer transition-colors" />
      </div>

      {/* Terminal Body */}
      <ScrollArea className="flex-1 p-4 font-mono text-xs leading-relaxed" viewportRef={scrollRef as React.RefObject<HTMLDivElement>}>
        <div className="space-y-1.5">
          <AnimatePresence initial={false}>
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-start gap-3 group"
              >
                <span className="text-muted-foreground/40 shrink-0">
                  {format(log.timestamp, "HH:mm:ss")}
                </span>
                <span className="text-aegis-cyan/40 shrink-0">λ</span>
                <p className={getColor(log.type)}>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity pr-1">[SOC]</span>
                  {log.message}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
          {logs.length === 0 && (
            <div className="py-20 text-center space-y-2 opacity-30">
               <Terminal className="h-10 w-10 mx-auto" />
               <p className="font-bold uppercase tracking-[0.2em]">Awaiting Simulation Input</p>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Status Bar */}
      <div className="px-4 py-1.5 bg-background/20 border-t border-aegis-border flex items-center justify-between">
         <div className="flex items-center gap-4 text-[9px] font-bold text-muted-foreground">
            <span className="flex items-center gap-1 text-aegis-cyan">
               <div className="h-1 w-1 rounded-full bg-aegis-cyan animate-pulse" />
               ENC-SSL: READY
            </span>
            <span>LINES: {logs.length}</span>
            <span>BUFF: 4.2KB</span>
         </div>
         <ShieldCheck className="h-3 w-3 text-aegis-cyan" />
      </div>
    </div>
  );
}
