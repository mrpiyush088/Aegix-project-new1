"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, Search } from "lucide-react";

export function ScannerHeader() {
  return (
    <div className="space-y-2">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-aegis-cyan/10 text-aegis-cyan ring-1 ring-aegis-cyan/20">
          <Search className="h-5 w-5" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Website Security Scanner</h1>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-muted-foreground max-w-2xl"
      >
        Analyze your website for vulnerabilities, security misconfigurations, 
        and missing protective headers in real-time.
      </motion.p>
    </div>
  );
}
