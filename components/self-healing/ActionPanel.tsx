"use client";

import { motion } from "framer-motion";
import { 
  WifiOff, 
  Zap, 
  RefreshCw, 
  ShieldAlert, 
  CircleCheck, 
  CircleDashed 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const actionCards = [
  {
    id: "ip-block",
    title: "IP Blocking",
    description: "Automatically isolate suspicious IPs after threshold breach.",
    icon: WifiOff,
    activeText: "Dynamic Isolation Active",
    inactiveText: "Idle - Monitoring",
  },
  {
    id: "rate-limit",
    title: "Rate Limiting",
    description: "Intelligent traffic shaping for aggressive API consumers.",
    icon: Zap,
    activeText: "Shaping Traffic",
    inactiveText: "Standard Policy",
  },
  {
    id: "service-restart",
    title: "Service Restart",
    description: "Self-healing microservice lifecycle management.",
    icon: RefreshCw,
    activeText: "Remediating Nodes",
    inactiveText: "Standby",
  },
  {
    id: "isolation",
    title: "Threat Isolation",
    description: "Container sandboxing for identified zero-day anomalies.",
    icon: ShieldAlert,
    activeText: "Sandbox Enabled",
    inactiveText: "Monitoring Flow",
  },
];

interface ActionPanelProps {
  isHealing: boolean;
}

export function ActionPanel({ isHealing }: ActionPanelProps) {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white/90">Autonomous Defensive Modules</CardTitle>
        <CardDescription className="text-xs">
          Each module below can be independently triggered by the healing engine.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        {actionCards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.02 }}
            className={`flex flex-col justify-between p-4 rounded-xl border transition-all ${
              isHealing 
                ? "border-aegis-cyan/30 bg-aegis-cyan/5" 
                : "border-aegis-border/20 bg-background/20"
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${isHealing ? "bg-aegis-cyan/20 text-aegis-cyan" : "bg-muted/10 text-muted-foreground"}`}>
                <card.icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-white/90">{card.title}</p>
            </div>
            
            <p className="text-[11px] text-muted-foreground leading-relaxed mb-4">
               {card.description}
            </p>

            <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${isHealing ? "text-aegis-cyan" : "text-muted-foreground"}`}>
              {isHealing ? (
                <>
                  <CircleCheck className="h-3 w-3 fill-current opacity-50" />
                  {card.activeText}
                </>
              ) : (
                <>
                  <CircleDashed className="h-3 w-3 opacity-50" />
                  {card.inactiveText}
                </>
              )}
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
