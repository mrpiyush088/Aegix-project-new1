"use client";

import { motion, Variants } from "framer-motion";
import { Container } from "@/components/layout/container";

/* ─── Animation variants ─────────────────────────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.7, 
      ease: [0.22, 1, 0.36, 1], 
      delay 
    },
  }),
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { 
      duration: 0.9, 
      ease: "easeOut", 
      delay 
    },
  }),
};

/* ─── Decorative animated ring ───────────────────────────────────────── */
function GlowRing({ size, delay }: { size: number; delay: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute rounded-full border border-[--color-aegis-cyan]/10"
      style={{ width: size, height: size }}
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

/* ─── Page ───────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden">
      {/* Layered backgrounds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 aegis-grid-bg aegis-glow-center"
      />

      {/* Glow rings centred */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <GlowRing size={320} delay={0.2} />
        <GlowRing size={520} delay={0.4} />
        <GlowRing size={720} delay={0.6} />
      </div>

      {/* Main content */}
      <Container className="relative z-10 flex flex-col items-center gap-6 py-24 text-center">
        {/* Status badge */}
        <motion.div
          custom={0}
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 rounded-full border border-[--color-aegis-cyan]/20
                     bg-[--color-aegis-cyan]/5 px-4 py-1.5 text-xs font-semibold
                     uppercase tracking-widest text-[--color-aegis-cyan]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[--color-aegis-cyan]"
          />
          System Initialising
        </motion.div>

        {/* Wordmark */}
        <motion.h1
          custom={0.15}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="aegis-text-glow bg-gradient-to-b from-white via-white/90 to-white/50
                     bg-clip-text text-7xl font-extrabold tracking-tight text-transparent
                     sm:text-8xl lg:text-9xl"
        >
          AegisX
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-xl text-base font-medium leading-relaxed text-slate-400 sm:text-lg"
        >
          Autonomous Cyber Defense Platform
        </motion.p>

        {/* Divider line */}
        <motion.div
          custom={0.45}
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          aria-hidden="true"
          className="h-px w-24 bg-gradient-to-r from-transparent via-[--color-aegis-cyan]/50 to-transparent"
        />

        {/* Descriptor row */}
        <motion.div
          custom={0.55}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2
                     text-xs font-semibold uppercase tracking-widest text-slate-500"
        >
          {["Purple SOC", "AI Threat Intel", "Self-Healing", "Zero-Trust"].map(
            (label) => (
              <span key={label} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[--color-aegis-cyan]/40"
                />
                {label}
              </span>
            ),
          )}
        </motion.div>
      </Container>

      {/* Bottom edge fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32
                   bg-gradient-to-t from-[--color-aegis-navy] to-transparent"
      />
    </main>
  );
}
