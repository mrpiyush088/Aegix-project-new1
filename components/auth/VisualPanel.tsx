"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Activity, Cpu } from "lucide-react";

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  delay: number;
}

function FeatureCard({ icon: Icon, title, delay }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="flex items-center gap-4 rounded-xl border border-aegis-border bg-aegis-surface/50 p-4 backdrop-blur-sm"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-aegis-cyan/10 text-aegis-cyan">
        <Icon className="h-5 w-5" />
      </div>
      <span className="text-sm font-medium text-foreground/90">{title}</span>
    </motion.div>
  );
}

interface VisualPanelProps {
  messages: string[];
}

export default function VisualPanel({ messages }: VisualPanelProps) {
  const icons = [Shield, Zap, Activity, Cpu];

  return (
    <div className="relative hidden h-full w-full flex-col justify-center overflow-hidden bg-aegis-navy p-12 lg:flex">
      {/* Background Decor */}
      <div className="absolute inset-0 aegis-grid-bg opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-aegis-cyan/5 via-transparent to-aegis-blue/5" />
      
      {/* Floating Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-aegis-cyan/10 blur-[100px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-aegis-blue/10 blur-[100px]"
      />

      <div className="relative z-10 flex flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="aegis-text-glow mb-2 text-3xl font-bold tracking-tight text-white">
            Advanced Security Infrastructure
          </h2>
          <p className="text-muted-foreground">
            Empowering organizations with autonomous defense capabilities.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {messages.map((msg, i) => (
            <FeatureCard
              key={msg}
              title={msg}
              icon={icons[i % icons.length]}
              delay={0.2 + i * 0.1}
            />
          ))}
        </div>
      </div>

      {/* Subtle animated lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="var(--color-aegis-cyan)" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <motion.line
            x1="-100%"
            y1="20%"
            x2="0%"
            y2="20%"
            stroke="url(#line-grad)"
            strokeWidth="1"
            animate={{ x1: ["-100%", "200%"], x2: ["0%", "300%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />
          <motion.line
            x1="-100%"
            y1="80%"
            x2="0%"
            y2="80%"
            stroke="url(#line-grad)"
            strokeWidth="1"
            animate={{ x1: ["-100%", "200%"], x2: ["0%", "300%"] }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 2 }}
          />
        </svg>
      </div>
    </div>
  );
}
