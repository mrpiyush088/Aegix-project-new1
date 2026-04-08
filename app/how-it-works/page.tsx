"use client";

import { motion } from "framer-motion";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { 
  Eye, 
  BrainCircuit, 
  Zap, 
  ShieldCheck, 
  ChevronRight,
  Shield,
  Activity,
  UserCheck,
  ZapOff
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const steps = [
  {
    title: "1. Monitor Assets",
    description: "Continuous monitoring of all web assets, endpoints, and server logs for anomalous behavior.",
    icon: Eye,
    color: "bg-aegis-cyan/10 text-aegis-cyan",
  },
  {
    title: "2. Detect Threats",
    description: "AI-powered analysis engine correlates events to identify sophisticated multi-stage attack patterns.",
    icon: BrainCircuit,
    color: "bg-orange-500/10 text-orange-500",
  },
  {
    title: "3. Trigger Defense",
    description: "Automatic orchestration of defensive actions such as IP blocking and traffic rate limiting.",
    icon: Zap,
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    title: "4. Self-Heal System",
    description: "System automatically stabilizes, patches vulnerabilities, and returns to a baseline healthy state.",
    icon: ShieldCheck,
    color: "bg-aegis-cyan/20 text-aegis-cyan",
  },
];

const features = [
  {
    title: "Autonomous Defense",
    description: "Defense that works even when you're offline. AI-driven response within milliseconds.",
    icon: Shield,
  },
  {
    title: "Real-Time Tracking",
    description: "Witness threats as they happen with high-precision timestamping and source tracking.",
    icon: Activity,
  },
  {
    title: "Intelligence Analysis",
    description: "AegisX understands intent, not just traffic. It differentiates between bots and humans.",
    icon: UserCheck,
  },
  {
    title: "Reduced Effort",
    description: "Automate 95% of routine SOC activity. Let your team focus on high-impact strategy.",
    icon: ZapOff,
  },
];

export default function HowItWorksPage() {
  return (
    <div className="flex min-h-screen bg-aegis-navy">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 items-center border-b border-aegis-border bg-aegis-navy/30 px-8 backdrop-blur-md">
          <div className="flex items-center gap-3">
             <ShieldCheck className="h-4 w-4 text-aegis-cyan" />
             <Separator orientation="vertical" className="h-4 bg-aegis-border" />
             <h2 className="text-sm font-bold tracking-tight text-white uppercase tracking-widest underline decoration-aegis-cyan/50 underline-offset-4">Logic Pipeline</h2>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 aegis-grid-bg">
          <div className="mx-auto max-w-[1200px] space-y-16 pb-20">
            
            {/* Page Header */}
            <div className="space-y-4 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-aegis-cyan/20 bg-aegis-cyan/5 text-[10px] font-bold text-aegis-cyan"
              >
                 PLATFORM CORE ARCHITECTURE
              </motion.div>
              <h1 className="text-5xl font-black tracking-tight text-white mb-2">How AegisX Works</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Understand the autonomous logic behind the world&apos;s most advanced self-healing security platform.
              </p>
            </div>

            {/* Workflow Timeline */}
            <div className="relative">
              {/* Connector Line (Desktop) */}
              <div className="absolute top-24 left-1/2 -ml-[45%] h-0.5 w-[90%] bg-gradient-to-r from-aegis-cyan/0 via-aegis-cyan/20 to-aegis-cyan/0 hidden lg:block" />
              
              <div className="grid gap-8 lg:grid-cols-4 relative z-10">
                {steps.map((step, idx) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex flex-col items-center text-center space-y-6"
                  >
                    <div className={`relative h-20 w-20 flex items-center justify-center rounded-2xl border border-aegis-border bg-aegis-surface shadow-2xl ${step.color}`}>
                       <step.icon className="h-10 w-10" />
                       <div className="absolute -bottom-2 -right-2 h-6 w-6 rounded-full bg-aegis-navy border border-aegis-border flex items-center justify-center text-[10px] font-bold text-white shadow-lg">
                          0{idx + 1}
                       </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-white">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed px-4">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <Separator className="bg-aegis-border/20 max-w-4xl mx-auto" />

            {/* Feature Grid */}
            <div className="space-y-8">
               <div className="text-center space-y-2">
                 <h2 className="text-3xl font-black text-white">Why AegisX?</h2>
                 <p className="text-muted-foreground">The competitive advantage of autonomous security operations.</p>
               </div>

               <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                 {features.map((feat, idx) => (
                   <motion.div
                     key={feat.title}
                     whileHover={{ y: -5 }}
                     className="p-6 rounded-2xl border border-aegis-border bg-aegis-surface/40 backdrop-blur-md space-y-4 hover:border-aegis-cyan/30 transition-all"
                   >
                     <div className="p-2.5 rounded-lg bg-aegis-cyan/10 text-aegis-cyan w-fit">
                        <feat.icon className="h-5 w-5" />
                     </div>
                     <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">{feat.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {feat.description}
                        </p>
                     </div>
                   </motion.div>
                 ))}
               </div>
            </div>

            {/* Final CTA Simulation */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="p-10 rounded-3xl border border-aegis-cyan/20 bg-aegis-cyan/5 text-center space-y-6"
            >
               <h3 className="text-2xl font-black text-white">Ready to automate your defense?</h3>
               <p className="text-muted-foreground max-w-lg mx-auto">
                 Deploy AegisX in minutes and experience the peace of mind of autonomous protection.
               </p>
               <div className="flex items-center justify-center gap-4">
                  <button className="h-11 px-8 rounded-lg bg-aegis-cyan text-aegis-navy font-bold hover:bg-aegis-cyan-dim transition-all">
                     Start Free Trial
                  </button>
                  <button className="h-11 px-8 rounded-lg border border-aegis-border text-white font-bold hover:bg-white/5 transition-all">
                     View Documentation
                  </button>
               </div>
            </motion.div>

          </div>
        </div>
      </main>
    </div>
  );
}
