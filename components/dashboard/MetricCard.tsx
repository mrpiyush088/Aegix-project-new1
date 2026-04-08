"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  trend: {
    value: string;
    isUp: boolean;
  };
  icon: React.ElementType;
  className?: string;
}

export function MetricCard({ title, value, trend, icon: Icon, className }: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className={cn("overflow-hidden border-aegis-border bg-aegis-surface/40 backdrop-blur-md", className)}>
        <CardContent className="relative p-6">
          {/* Subtle Glow */}
          <div className="absolute -right-4 -top-4 h-24 w-24 bg-aegis-cyan/5 blur-2xl" />
          
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-aegis-cyan/10 text-aegis-cyan">
              <Icon className="h-5 w-5" />
            </div>
            <div className={cn(
              "flex items-center gap-1 text-xs font-medium",
              trend.isUp ? "text-aegis-cyan" : "text-destructive"
            )}>
              {trend.isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {trend.value}
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-3xl font-bold tracking-tight text-white mt-1">
              {value}
            </h3>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
