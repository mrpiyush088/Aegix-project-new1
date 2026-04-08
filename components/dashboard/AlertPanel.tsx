"use client";

import { motion } from "framer-motion";
import { 
  Bell, 
  ChevronRight, 
  AlertCircle, 
  AlertTriangle, 
  ShieldQuestion 
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const activeAlerts = [
  { id: 1, type: "Unauthorized Access Probe", severity: "high", time: "5m ago" },
  { id: 2, type: "Data Exfiltration Detection", severity: "critical", time: "12m ago" },
  { id: 3, type: "Inconsistent Login Pattern", severity: "medium", time: "1h ago" },
  { id: 4, type: "Shadow IT Service Detected", severity: "low", time: "3h ago" },
];

export function AlertPanel() {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg font-medium text-white/90 flex items-center gap-2">
          <Bell className="h-4 w-4 text-aegis-cyan" />
          Active Alerts
        </CardTitle>
        <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground hover:text-aegis-cyan">
          View All <ChevronRight className="h-3 w-3 ml-1" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeAlerts.map((alert) => (
          <div 
            key={alert.id} 
            className="flex items-center justify-between p-3 rounded-lg border border-aegis-border/20 bg-aegis-navy/20 hover:bg-aegis-navy/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`p-1.5 rounded-full ${
                alert.severity === 'critical' ? 'bg-destructive/10 text-destructive' :
                alert.severity === 'high' ? 'bg-orange-500/10 text-orange-500' :
                alert.severity === 'medium' ? 'bg-amber-500/10 text-amber-500' :
                'bg-aegis-cyan/10 text-aegis-cyan'
              }`}>
                {alert.severity === 'critical' ? <AlertCircle className="h-4 w-4" /> :
                 alert.severity === 'high' ? <AlertTriangle className="h-4 w-4" /> :
                 <ShieldQuestion className="h-4 w-4" />}
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-white/90">{alert.type}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{alert.time}</p>
              </div>
            </div>
            <Badge className={`text-[10px] font-bold h-5 ${
              alert.severity === 'critical' ? 'bg-destructive/20 text-destructive border-destructive/30' :
              alert.severity === 'high' ? 'bg-orange-500/20 text-orange-500 border-orange-500/30' :
              alert.severity === 'medium' ? 'bg-amber-500/20 text-amber-500 border-amber-500/30' :
              'bg-aegis-cyan/20 text-aegis-cyan border-aegis-cyan/30'
            }`}>
              {alert.severity.toUpperCase()}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
