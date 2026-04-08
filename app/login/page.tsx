"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Lock, Mail, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthLayout from "@/components/auth/AuthLayout";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showVerifiedMessage, setShowVerifiedMessage] = useState(false);

  useEffect(() => {
    if (searchParams.get("verified") === "true") {
      setShowVerifiedMessage(true);
    }
  }, [searchParams]);

  const visualMessages = [
    "AI-Powered Detection",
    "Autonomous Response",
    "Self-Healing Infrastructure",
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      // Use standard OAuth2 body format for FastAPI
      const loginData = new URLSearchParams();
      loginData.append("username", email);
      loginData.append("password", password);

      const response = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: loginData,
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error("EMAIL_UNVERIFIED");
        }
        throw new Error(data.detail || "Invalid credentials");
      }

      // Success
      localStorage.setItem("aegis_token", data.access_token);
      localStorage.setItem("aegis_user_email", email);
      router.push("/dashboard");
    } catch (e) {
      const err = e as Error;
      if (err.message === "EMAIL_UNVERIFIED") {
        setError("Your email is not verified. Please register again to receive a new OTP.");
      } else {
        setError(err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout visualMessages={visualMessages}>
      <div className="space-y-6">
        <div className="flex flex-col space-y-2 text-center lg:text-left">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-aegis-cyan">AegisX</Link>
          <h1 className="text-2xl font-semibold tracking-tight text-white">Login to SOC</h1>
          <p className="text-sm text-muted-foreground">Access your automated security dashboard.</p>
        </div>

        {showVerifiedMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-lg bg-aegis-cyan/10 border border-aegis-cyan/20 text-xs font-medium text-aegis-cyan"
          >
            Email verified successfully! You can now login.
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input id="email" name="email" placeholder="name@company.com" type="email" required className="pl-10" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="#" className="text-xs text-aegis-cyan hover:underline">Forgot password?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input id="password" name="password" placeholder="••••••••" type={showPassword ? "text" : "password"} required className="pl-10 pr-10" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-xs text-destructive">
               <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
               <span>{error}</span>
            </div>
          )}

          <Button type="submit" disabled={isLoading} className="w-full bg-aegis-cyan font-bold text-aegis-navy hover:bg-aegis-cyan-dim">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
          </Button>
        </form>

        <div className="text-center text-sm">
          <span className="text-muted-foreground">Don&apos;t have an account? </span>
          <Link href="/register" className="font-medium text-aegis-cyan hover:underline">Create Account</Link>
        </div>
      </div>
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#0a0f18]"><Loader2 className="h-8 w-8 animate-spin text-aegis-cyan" /></div>}>
      <LoginForm />
    </Suspense>
  );
}
