"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SettingsCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  icon?: React.ElementType;
  danger?: boolean;
}

export function SettingsCard({ title, description, children, icon: Icon, danger }: SettingsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className={cn(
        "border-aegis-border bg-aegis-surface/40 backdrop-blur-md overflow-hidden",
        danger && "border-destructive/30 bg-destructive/5"
      )}>
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          {Icon && (
             <div className={cn(
               "p-2 rounded-lg bg-aegis-navy/50 border border-aegis-border",
               danger && "text-destructive border-destructive/20"
             )}>
                <Icon className="h-4 w-4" />
             </div>
          )}
          <div className="space-y-1">
            <CardTitle className={cn("text-lg font-bold text-white/90", danger && "text-destructive")}>
              {title}
            </CardTitle>
            {description && (
              <CardDescription className="text-xs">
                {description}
              </CardDescription>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-2">
          {children}
        </CardContent>
      </Card>
    </motion.div>
  );
}
