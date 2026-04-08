"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Loader2, Lock, Mail, User, ShieldCheck, ChevronRight, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthLayout from "@/components/auth/AuthLayout";
import { useRouter } from "next/navigation";

type Step = "REGISTER" | "VERIFY";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("REGISTER");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");

  const visualMessages = [
    "Simulate Attacks",
    "Detect Threats",
    "Auto-Heal Systems",
  ];

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const name = formData.get("fullName") as string;
    const mail = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (password !== confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match." });
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: mail, full_name: name, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Registration failed");
      }

      // Success
      setEmail(mail);
      setFullName(name);
      setStep("VERIFY");
    } catch (e) {
      const err = e as Error;
      setErrors({ global: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const otp = formData.get("otp") as string;

    try {
      const response = await fetch("http://localhost:8000/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Verification failed");
      }

      // Success
      console.log("AegisX Registration: Success. Transitioning to OTP verification.");
      router.push("/login?verified=true");
    } catch (e) {
      const err = e as Error;
      console.error("AegisX Verification Error:", err);
      setErrors({ otp: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout visualMessages={visualMessages}>
      <AnimatePresence mode="wait">
        {step === "REGISTER" ? (
          <motion.div
            key="register"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <div className="flex flex-col space-y-2 text-center lg:text-left">
              <Link href="/" className="text-2xl font-bold tracking-tighter text-aegis-cyan">AegisX</Link>
              <h1 className="text-2xl font-semibold tracking-tight text-white">Join the Defensive Front</h1>
              <p className="text-sm text-muted-foreground">Create your account to start securing your assets.</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="fullName" name="fullName" placeholder="John Doe" required className="pl-10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" name="email" placeholder="name@company.com" type="email" required className="pl-10" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="password" name="password" placeholder="••••••••" type={showPassword ? "text" : "password"} required className="pl-10 pr-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="confirmPassword" name="confirmPassword" placeholder="••••••••" type={showPassword ? "text" : "password"} required className="pl-10 pr-10" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-muted-foreground hover:text-foreground">
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {errors.global && <p className="text-xs font-medium text-destructive">{errors.global}</p>}
              {errors.confirmPassword && <p className="text-xs font-medium text-destructive">{errors.confirmPassword}</p>}

              <Button type="submit" disabled={isLoading} className="w-full bg-aegis-cyan font-bold text-aegis-navy hover:bg-aegis-cyan-dim">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Create Account"}
              </Button>
            </form>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <Link href="/login" className="font-medium text-aegis-cyan hover:underline">Login</Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="verify"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="space-y-2 text-center lg:text-left">
              <div className="h-12 w-12 rounded-full bg-aegis-cyan/10 flex items-center justify-center mb-4 mx-auto lg:mx-0">
                <ShieldCheck className="h-6 w-6 text-aegis-cyan" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-white">Verify your Identity</h1>
              <p className="text-sm text-muted-foreground">
                We&apos;ve sent a 6-digit code to <span className="text-white font-medium">{email}</span>.
              </p>
            </div>

            <form onSubmit={handleVerify} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="otp" className="text-xs uppercase tracking-widest font-bold">Verification Code</Label>
                <div className="relative">
                  <Input 
                    id="otp" 
                    name="otp" 
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="000000" 
                    maxLength={6} 
                    required 
                    autoFocus
                    className="text-center text-4xl tracking-[0.2em] font-black h-16 bg-aegis-navy/50 border-aegis-cyan/30 focus:border-aegis-cyan text-white selection:bg-aegis-cyan/30" 
                  />
                </div>
                {errors.otp && (
                  <motion.p 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-semibold text-destructive flex items-center gap-1.5"
                  >
                    <TriangleAlert className="h-3 w-3" />
                    {errors.otp}
                  </motion.p>
                )}
                <p className="text-[11px] text-muted-foreground">Valid for 5 minutes. Check your spam folder if you don&apos;t see it.</p>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full bg-aegis-cyan font-bold text-aegis-navy h-12">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Verify & Continue"}
                {!isLoading && <ChevronRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>

            <button 
              onClick={() => setStep("REGISTER")}
              className="w-full text-center text-xs text-muted-foreground hover:text-aegis-cyan transition-colors"
            >
              Wait, I used the wrong email address
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
