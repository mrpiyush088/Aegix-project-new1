"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ShieldAlert, Lock, User, Loader2, AlertCircle, Info } from "lucide-react";
import { checkIP, reportEvent } from "@/lib/aegisx";

// Each demo page gets its own fixed demo IP for consistent story-telling
const DEMO_IP = "192.168.10.55";
const APP_NAME = "MediCare Secure";

export default function MedicareLoginPage() {
  const [isBlocked, setIsBlocked] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [backendDown, setBackendDown] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [attemptCount, setAttemptCount] = useState(0);
  const submitLock = useRef(false); // debounce guard

  /* ── Initial IP Check ─────────────────────────────────────────────── */
  useEffect(() => {
    const checkSecurity = async () => {
      try {
        const data = await checkIP(DEMO_IP);
        if (data.is_blocked) setIsBlocked(true);
      } catch {
        // Backend offline — gracefully degrade, don't block UI
        setBackendDown(true);
      } finally {
        setPageLoading(false);
      }
    };
    checkSecurity();
  }, []);

  /* ── Login Handler ────────────────────────────────────────────────── */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBlocked || submitting || submitLock.current) return;

    // Debounce — prevent rapid-fire submissions
    submitLock.current = true;
    setTimeout(() => { submitLock.current = false; }, 1500);

    setLoginError("");
    setSubmitting(true);

    // Simulate realistic 600ms processing delay
    await new Promise(r => setTimeout(r, 600));

    try {
      const data = await reportEvent(DEMO_IP, "login_failed", {
        user: username,
        application: APP_NAME,
      });

      const newCount = attemptCount + 1;
      setAttemptCount(newCount);

      if (data.is_blocked) {
        setIsBlocked(true);
      } else {
        setLoginError(
          newCount >= 2
            ? `Warning: ${3 - newCount} attempt(s) remaining before your IP is blocked by AegisX.`
            : "Invalid patient credentials. Please verify your details."
        );
      }
    } catch {
      if (backendDown) {
        setLoginError("Security services temporarily unavailable. Try again later.");
      } else {
        setBackendDown(true);
        setLoginError("Unable to reach AegisX security engine. System offline.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  /* ── Render ───────────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 flex flex-col justify-center items-center py-12 px-4 font-sans text-slate-800">

      {/* ── AegisX Security Trust Badge ─────────────────────────────── */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="fixed top-6 right-6 bg-white shadow-lg shadow-slate-200/80 border border-slate-100 px-4 py-2.5 rounded-full flex items-center gap-2.5 z-50"
      >
        <ShieldCheck className="w-[18px] h-[18px] text-emerald-500 shrink-0" />
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
          Protected by <span className="text-slate-700">AegisX</span>
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
      </motion.div>

      {/* ── Demo Hint Banner ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-6 flex items-start gap-2.5 bg-blue-50 border border-blue-200/70 text-blue-700 px-4 py-3 rounded-2xl max-w-[420px] w-full"
      >
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <p className="text-[12px] leading-relaxed font-medium">
          <span className="font-bold">Demo Mode:</span> Try logging in 3 times with any credentials to simulate an attack. AegisX will detect the brute-force pattern and automatically block access.
        </p>
      </motion.div>

      {/* ── Main Login Card ──────────────────────────────────────────── */}
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`bg-white p-8 sm:p-10 rounded-3xl max-w-[420px] w-full relative overflow-hidden transition-all duration-500 ${
          isBlocked
            ? "shadow-[0_0_40px_rgba(239,68,68,0.2),0_8px_30px_rgba(0,0,0,0.06)] border-2 border-red-300"
            : "shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-slate-100"
        }`}
      >
        {/* Top accent bar */}
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${isBlocked ? "from-red-400 to-red-600" : "from-blue-400 via-blue-500 to-cyan-400"} transition-all duration-700`} />

        {/* Logo */}
        <div className="flex justify-center mb-6 mt-2">
          <motion.div
            animate={isBlocked ? { rotate: [0, -5, 5, -5, 0] } : {}}
            transition={{ duration: 0.5 }}
            className={`h-16 w-16 rounded-2xl flex items-center justify-center shadow-inner border ${
              isBlocked
                ? "bg-red-50 border-red-200/50"
                : "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200/50"
            }`}
          >
            {isBlocked
              ? <ShieldAlert className="w-8 h-8 text-red-500" />
              : <span className="text-4xl font-extrabold text-blue-600 leading-none translate-y-[-2px]">+</span>
            }
          </motion.div>
        </div>

        <h1 className="text-2xl font-extrabold text-center text-slate-900 mb-1">
          {APP_NAME}
        </h1>
        <p className="text-center text-slate-400 text-sm mb-8 font-medium">
          Patient Portal Access
        </p>

        {/* ── Loading skeleton on initial check ───────────────────── */}
        {pageLoading ? (
          <div className="h-44 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-7 h-7 animate-spin text-blue-500" />
            <p className="text-[12px] text-slate-400 font-medium">Verifying security clearance…</p>
          </div>

        ) : isBlocked ? (
          /* ── Blocked State ──────────────────────────────────────── */
          <AnimatePresence mode="wait">
            <motion.div
              key="blocked"
              initial={{ opacity: 0, scale: 0.95, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="w-full bg-red-50 rounded-2xl border border-red-200/70 p-6 space-y-3">
                <h3 className="font-bold text-[17px] text-red-800">Access Blocked by AegisX</h3>
                <p className="text-[13px] text-red-600/80 leading-relaxed">
                  Your IP address has been flagged and blocked by the AegisX Autonomous Security Engine due to multiple failed authentication attempts.
                </p>
                <div className="mt-2 flex items-center justify-center gap-2 bg-red-100/60 border border-red-200/50 px-3 py-2 rounded-xl">
                  <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider font-mono">IP: {DEMO_IP}</span>
                  <span className="text-[11px] text-red-500">— Permanently Blocked</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                This action has been logged in the AegisX SOC dashboard. Contact your security administrator to restore access.
              </p>
            </motion.div>
          </AnimatePresence>

        ) : (
          /* ── Login Form ─────────────────────────────────────────── */
          <AnimatePresence mode="wait">
            <motion.form
              key="form"
              onSubmit={handleLogin}
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <AnimatePresence>
                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -4, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={`flex items-start gap-2 px-4 py-3 rounded-xl text-[13px] font-medium border ${
                      loginError.includes("Warning")
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-red-50 text-red-600 border-red-100"
                    }`}>
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{loginError}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Patient ID */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider pl-1">
                  Patient ID / Email
                </label>
                <div className="relative group">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    disabled={submitting}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-[15px] text-slate-900 placeholder:text-slate-400 placeholder:font-normal disabled:opacity-50"
                    placeholder="patient@medicare.local"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider pl-1">
                  Secure Password
                </label>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    disabled={submitting}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all text-slate-900 font-medium text-[15px] placeholder:text-slate-400 placeholder:font-normal disabled:opacity-50"
                    placeholder="••••••••••••"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="relative w-full bg-slate-900 hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all mt-6 active:scale-[0.98] overflow-hidden group flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying…</span>
                  </>
                ) : (
                  <>
                    <span className="relative z-10">Sign In Securely</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/30 to-blue-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  </>
                )}
              </button>
            </motion.form>
          </AnimatePresence>
        )}
      </motion.div>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 flex flex-col items-center gap-2"
      >
        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Real-time Threat Monitoring Enabled</span>
        </div>
        <p className="text-[11px] text-slate-400/70 text-center max-w-[320px] leading-relaxed">
          All access attempts are monitored and routed to the AegisX Autonomous SOC.
        </p>
      </motion.div>
    </div>
  );
}
