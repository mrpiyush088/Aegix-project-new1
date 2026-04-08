"use client";

import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { 
  Shield, 
  User, 
  Globe, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Activity
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EventListResponse } from "@/lib/aegisx";
import { cn } from "@/lib/utils";

interface LiveActivityPanelProps {
  events: EventListResponse[];
}

export function LiveActivityPanel({ events }: LiveActivityPanelProps) {
  return (
    <Card className="flex flex-col border-aegis-border bg-aegis-surface/40 backdrop-blur-md h-[500px]">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b border-aegis-border/50">
        <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
          <Activity className="h-4 w-4 text-aegis-cyan" />
          Real-Time SOC Activity Feed
        </CardTitle>
        <div className="flex items-center gap-2">
           <Badge variant="outline" className="text-[10px] uppercase tracking-tighter border-aegis-cyan text-aegis-cyan px-2">
             Monitoring Active
           </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="min-w-[800px]">
            {/* Table Header */}
            <div className="grid grid-cols-6 gap-4 px-6 py-3 bg-aegis-navy/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider sticky top-0 z-10">
              <div className="flex items-center gap-2"><Globe className="h-3 w-3" /> Website</div>
              <div className="flex items-center gap-2"><User className="h-3 w-3" /> User Email</div>
              <div className="flex items-center gap-2 text-center justify-center"><Shield className="h-3 w-3" /> Attempt</div>
              <div className="flex items-center gap-2"><Activity className="h-3 w-3" /> Event Type</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3" /> Status</div>
              <div className="flex items-center gap-2 justify-end"><Clock className="h-3 w-3" /> Time</div>
            </div>

            <div className="divide-y divide-aegis-border/30">
              <AnimatePresence initial={false}>
                {events.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                     <Shield className="h-8 w-8 mb-2 opacity-20" />
                     <p className="text-sm">Waiting for incoming telemetry...</p>
                  </div>
                ) : (
                  events.map((event) => {
                    const isSuccess = event.status === "success";
                    const isWarning = event.attempt_number === 2 && event.status === "failed";
                    const isFailed = event.status === "failed" && event.attempt_number !== 2;

                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-6 gap-4 px-6 py-4 hover:bg-aegis-cyan/5 transition-colors items-center group"
                      >
                        {/* Website */}
                        <div className="text-[13px] font-medium text-white/90 capitalize flex items-center gap-2">
                           <div className={cn(
                             "h-1.5 w-1.5 rounded-full shrink-0",
                             event.website_name?.toLowerCase().includes('shop') ? "bg-violet-500" : "bg-blue-500"
                           )} />
                           {event.website_name || "Unknown"}
                        </div>

                        {/* User Email */}
                        <div className="text-[12px] font-mono text-muted-foreground truncate" title={event.user_email || 'anonymous'}>
                          {event.user_email || 'anonymous'}
                        </div>

                        {/* Attempt */}
                        <div className="flex justify-center">
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[11px] font-bold font-mono",
                            event.attempt_number === 1 ? "bg-slate-800 text-slate-400" :
                            event.attempt_number === 2 ? "bg-amber-500/20 text-amber-500" :
                            "bg-red-500/20 text-red-500"
                          )}>
                             #{event.attempt_number || 1}
                          </span>
                        </div>

                        {/* Event Type */}
                        <div className="text-[11px] font-bold text-white/70 uppercase tracking-tight flex items-center gap-2">
                          {event.event_type.replace(/_/g, ' ')}
                        </div>

                        {/* Status */}
                        <div>
                          <Badge 
                            variant="outline" 
                            className={cn(
                              "text-[10px] uppercase font-bold border-none px-2",
                              isSuccess ? "bg-emerald-500/10 text-emerald-500" :
                              isWarning ? "bg-amber-500/10 text-amber-500 animate-pulse" :
                              "bg-red-500/10 text-red-500"
                            )}
                          >
                            {isSuccess ? <CheckCircle2 className="h-3 w-3 mr-1" /> : 
                             isWarning ? <AlertTriangle className="h-3 w-3 mr-1" /> : 
                             <XCircle className="h-3 w-3 mr-1" />}
                            {event.status || "Unknown"}
                          </Badge>
                        </div>

                        {/* Time */}
                        <div className="text-[11px] text-muted-foreground font-mono text-right">
                          {format(new Date(event.created_at), "HH:mm:ss")}
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
