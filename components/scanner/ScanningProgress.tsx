"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Circle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

export const SCAN_STEPS = [
  "Initializing security crawler...",
  "Running HTTPS configuration audit...",
  "Analyzing HTTP response headers...",
  "Scanning for XSS/CSP vulnerabilities...",
  "Detecting SSL/TLS version risks...",
  "Compiling vulnerability report...",
];

interface ScanningProgressProps {
  currentStep: number;
  progress: number;
}

export function ScanningProgress({ currentStep, progress }: ScanningProgressProps) {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardContent className="p-8 space-y-8">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-aegis-cyan animate-pulse">Scanning Active</span>
            <span className="text-muted-foreground">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-background/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SCAN_STEPS.map((step, idx) => {
            const isCompleted = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                  isCompleted ? "border-aegis-cyan/20 bg-aegis-cyan/5" : 
                  isCurrent ? "border-aegis-cyan/40 bg-aegis-cyan/10" :
                  "border-transparent bg-transparent opacity-40"
                }`}
              >
                {isCompleted ? (
                   <CheckCircle2 className="h-4 w-4 text-aegis-cyan" />
                ) : isCurrent ? (
                   <Loader2 className="h-4 w-4 text-aegis-cyan animate-spin" />
                ) : (
                   <Circle className="h-4 w-4 text-muted-foreground" />
                )}
                <span className={`text-xs font-medium ${isCurrent ? "text-white" : "text-muted-foreground"}`}>
                  {step}
                </span>
                {isCurrent && (
                   <motion.div
                     layoutId="scanning-indicator"
                     className="ml-auto flex items-center gap-1"
                   >
                     <span className="h-1 w-1 rounded-full bg-aegis-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                     <span className="h-1 w-1 rounded-full bg-aegis-cyan animate-bounce" style={{ animationDelay: '200ms' }} />
                     <span className="h-1 w-1 rounded-full bg-aegis-cyan animate-bounce" style={{ animationDelay: '400ms' }} />
                   </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
