"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Search, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ScannerInputProps {
  onStartScan: (url: string) => void;
  isLoading: boolean;
}

export function ScannerInput({ onStartScan, isLoading }: ScannerInputProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const validateUrl = (value: string) => {
    try {
      new URL(value.startsWith("http") ? value : `https://${value}`);
      return true;
    } catch {
      return false;
    }
  };

  const handleStart = () => {
    if (!url) return;
    if (!validateUrl(url)) {
      setError("Please enter a valid URL (e.g. https://example.com)");
      return;
    }
    setError("");
    onStartScan(url);
  };

  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md overflow-hidden">
      <CardContent className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row items-start sm:items-center">
          <div className="relative flex-1 w-full">
            <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="https://example.com"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError("");
              }}
              disabled={isLoading}
              className="pl-10 h-11 bg-background/50 border-aegis-border/50 focus-visible:ring-aegis-cyan"
            />
          </div>
          <Button
            onClick={handleStart}
            disabled={isLoading || !url}
            className="w-full sm:w-auto h-11 px-8 bg-aegis-cyan text-aegis-navy font-bold hover:bg-aegis-cyan-dim transition-all gap-2"
          >
            {isLoading ? (
               <motion.div
                 animate={{ rotate: 360 }}
                 transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
               >
                 <Search className="h-4 w-4" />
               </motion.div>
            ) : (
              <Search className="h-4 w-4" />
            )}
            {isLoading ? "Analyzing..." : "Start Scan"}
          </Button>
        </div>
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-3 flex items-center gap-2 text-xs font-medium text-destructive"
          >
            <AlertCircle className="h-3 w-3" />
            {error}
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
