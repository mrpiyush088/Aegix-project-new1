"use client";

import { motion } from "framer-motion";
import VisualPanel from "./VisualPanel";
import { Container } from "@/components/layout/container";

interface AuthLayoutProps {
  children: React.ReactNode;
  visualMessages: string[];
}

export default function AuthLayout({ children, visualMessages }: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-background lg:bg-aegis-navy/20">
      <div className="flex h-full w-full max-w-[1400px] overflow-hidden lg:h-[800px] lg:rounded-3xl lg:border lg:border-aegis-border lg:bg-aegis-surface/30 lg:shadow-2xl lg:backdrop-blur-xl">
        {/* Left Side - Form */}
        <div className="flex w-full flex-col justify-center bg-background px-6 py-12 lg:w-1/2 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-full max-w-md"
          >
            {children}
          </motion.div>
        </div>

        {/* Right Side - Visual Panel */}
        <div className="hidden lg:block lg:w-1/2">
          <VisualPanel messages={visualMessages} />
        </div>
      </div>
    </div>
  );
}
