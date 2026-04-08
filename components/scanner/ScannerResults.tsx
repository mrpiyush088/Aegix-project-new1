"use client";

import { motion } from "framer-motion";
import { TriangleAlert, ShieldCheck, ShieldAlert, Info, ArrowUpRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

interface ResultData {
  score: number;
  grade: string;
  risk: "Low" | "Medium" | "High" | "Critical";
  findings: Finding[];
}

export interface Finding {
  id: string;
  title: string;
  severity: "low" | "medium" | "high" | "critical";
  description: string;
  impact: string;
}

interface ScannerResultsProps {
  data: ResultData;
}

export function ScannerResults({ data }: ScannerResultsProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "text-aegis-cyan";
      case "Medium": return "text-amber-500";
      case "High": return "text-orange-500";
      case "Critical": return "text-destructive";
      default: return "text-white";
    }
  };

  const getSeverityIcon = (sev: string) => {
    switch (sev) {
      case "low": return <Info className="h-4 w-4 text-aegis-cyan" />;
      case "medium": return <TriangleAlert className="h-4 w-4 text-amber-500" />;
      case "high": return <ShieldAlert className="h-4 w-4 text-orange-500" />;
      case "critical": return <ShieldAlert className="h-4 w-4 text-destructive" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-12">
        {/* Score Card */}
        <Card className="md:col-span-4 border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Security Score
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
            <div className="relative flex items-center justify-center h-32 w-32">
              <svg className="h-full w-full rotate-[-90deg]">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-background"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="58"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray="364.4"
                  initial={{ strokeDashoffset: 364.4 }}
                  animate={{ strokeDashoffset: 364.4 * (1 - data.score / 100) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={getRiskColor(data.risk)}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-bold text-white">{data.score}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Level</span>
              </div>
            </div>
            <div className="text-center">
              <p className={`text-xl font-bold ${getRiskColor(data.risk)}`}>{data.risk} Risk</p>
              <p className="text-xs text-muted-foreground mt-1">Based on 12 security checkpoints</p>
            </div>
          </CardContent>
        </Card>

        {/* Findings Summary */}
        <Card className="md:col-span-8 border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-lg font-medium text-white/90">Vulnerability Findings</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion className="w-full space-y-2">
              {data.findings.map((finding) => (
                <AccordionItem 
                  key={finding.id} 
                  value={finding.id}
                  className="border border-aegis-border/30 rounded-lg px-4 bg-aegis-navy/20 overflow-hidden"
                >
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-3 text-left">
                      {getSeverityIcon(finding.severity)}
                      <div>
                        <p className="text-sm font-semibold text-white/90">{finding.title}</p>
                        <Badge variant="outline" className={`text-[10px] uppercase font-bold mt-0.5 ${
                          finding.severity === 'critical' ? 'border-destructive/50 text-destructive' :
                          finding.severity === 'high' ? 'border-orange-500/50 text-orange-500' :
                          finding.severity === 'medium' ? 'border-amber-500/50 text-amber-500' :
                          'border-aegis-cyan/50 text-aegis-cyan'
                        }`}>
                          {finding.severity}
                        </Badge>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm text-muted-foreground space-y-3">
                    <div className="p-3 rounded bg-background/20 border border-aegis-border/10">
                       <p className="font-bold text-white/80 mb-1">Observation</p>
                       {finding.description}
                    </div>
                    <div className="flex items-start gap-2">
                       <ShieldAlert className="h-4 w-4 text-orange-500 mt-0.5" />
                       <div>
                          <p className="font-bold text-white/80">Business Impact</p>
                          <p>{finding.impact}</p>
                       </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
