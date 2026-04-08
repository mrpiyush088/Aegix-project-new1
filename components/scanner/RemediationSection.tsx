"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, ArrowRight, Cog, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useState } from "react";
import { recordSelfHealingAction } from "@/lib/aegisx";

const suggestedFixes = [
  { id: 1, problem: "HSTS Header Missing", solution: "Enforce HTTPS by adding the Strict-Transport-Security header to your server config.", icon: ShieldCheck },
  { id: 2, problem: "CSP NOT Configured", solution: "Implement a Content Security Policy to mitigate XSS and data injection attacks.", icon: ShieldCheck },
  { id: 3, problem: "Referrer-Policy Missing", solution: "Configure how much referrer information should be included with requests.", icon: ShieldCheck },
];

export function RemediationSection() {
  const [fixedIds, setFixedIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleFix = async (fix: typeof suggestedFixes[0]) => {
    if (fixedIds.includes(fix.id)) return;
    setIsLoading(true);
    try {
      // Simulate network delay
      await new Promise(r => setTimeout(r, 1000));
      
      // Record real action in backend
      await recordSelfHealingAction("apply_remediation", fix.problem, "success");
      
      setFixedIds(prev => [...prev, fix.id]);
    } catch (err) {
      console.error("Remediation failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <Zap className="h-5 w-5 text-aegis-cyan" />
             <CardTitle className="text-lg font-medium text-white/90">Auto-Remediation Suggested Fixes</CardTitle>
          </div>
          <CardDescription className="text-xs">
            AegisX has identified automated fixes to improve your security posture instantly.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-3">
        {suggestedFixes.map((fix) => {
          const isFixed = fixedIds.includes(fix.id);
          return (
            <motion.div
              key={fix.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col justify-between p-4 rounded-xl border border-aegis-border/20 bg-aegis-navy/20 gap-4"
            >
              <div className="space-y-2">
                <p className="text-sm font-bold text-white/90">{fix.problem}</p>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {fix.solution}
                </p>
              </div>
              <Button
                size="sm"
                onClick={() => handleFix(fix)}
                disabled={isFixed || isLoading}
                className={`w-full h-8 text-[11px] font-bold gap-2 transition-all ${
                  isFixed 
                    ? "bg-aegis-cyan/10 text-aegis-cyan border border-aegis-cyan/40" 
                    : "bg-aegis-cyan/10 text-aegis-cyan hover:bg-aegis-cyan hover:text-aegis-navy border border-aegis-cyan/20"
                }`}
              >
                {isFixed ? (
                  <>
                    <ShieldCheck className="h-3 w-3" />
                    FIXED
                  </>
                ) : (
                  <>
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      >
                        <Search className="h-3 w-3" />
                      </motion.div>
                    ) : (
                      <Search className="h-3 w-3" />
                    )}
                    APPLY FIX
                  </>
                )}
              </Button>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}
