"use client";

import { motion } from "framer-motion";
import { Play, AlertCircle, Zap, Globe, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface ScenarioPanelProps {
  onTrigger: (type: string, source: string, severity: "critical" | "warning" | "info") => void;
}

export function ScenarioPanel({ onTrigger }: ScenarioPanelProps) {
  const scenarios = [
    {
      title: "Simulate Brute Force",
      description: "Trigger multiple failed login attempts from a dynamic IP range.",
      icon: AlertCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      type: "Brute Force Attack Detected",
      source: "IP: 185.220.101.32",
      severity: "critical" as const,
    },
    {
      title: "Simulate API Abuse",
      description: "Trigger rapid successive API calls exceeding established rate limits.",
      icon: Zap,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      type: "API Rate Limit Violation",
      source: "User: api_service_user_7",
      severity: "warning" as const,
    },
    {
      title: "Simulate Path Probe",
      description: "Simulate an automated scanner probing for hidden internal directories.",
      icon: Globe,
      color: "text-aegis-cyan",
      bgColor: "bg-aegis-cyan/10",
      type: "Directory Traversal Attempt",
      source: "Path: /etc/passwd",
      severity: "info" as const,
    },
  ];

  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader>
        <div className="flex items-center gap-2">
          <FlaskConical className="h-5 w-5 text-aegis-cyan" />
          <CardTitle className="text-lg font-medium text-white/90">Security Simulation Rig</CardTitle>
        </div>
        <CardDescription className="text-xs text-muted-foreground">
          Trigger simulated attack scenarios to test defensive response pipelines.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {scenarios.map((scenario) => (
          <motion.div
            key={scenario.title}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="group relative flex items-center justify-between rounded-xl border border-aegis-border/40 bg-aegis-navy/20 p-4 transition-all hover:border-aegis-cyan/30 hover:bg-aegis-navy/40"
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${scenario.bgColor} ${scenario.color}`}>
                <scenario.icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white/90">{scenario.title}</h4>
                <p className="text-[11px] text-muted-foreground leading-tight max-w-[200px]">
                  {scenario.description}
                </p>
              </div>
            </div>
            <Button
              size="sm"
              onClick={() => onTrigger(scenario.type, scenario.source, scenario.severity)}
              className="h-8 bg-aegis-cyan/10 text-aegis-cyan hover:bg-aegis-cyan hover:text-aegis-navy font-bold gap-2 text-xs"
            >
              <Play className="h-3 w-3 fill-current" />
              Fire
            </Button>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
