"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  ShieldCheck, 
  Search, 
  Settings, 
  LogOut,
  AlertCircle,
  Menu,
  HelpCircle,
  Terminal,
  Activity,
  History
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const sidebarItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Self-Healing", href: "/self-healing", icon: ShieldCheck },
  { name: "Scanner", href: "/scanner", icon: Search },
  { name: "Simulator", href: "/simulator", icon: Terminal },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "How It Works", href: "/how-it-works", icon: HelpCircle },
];

interface SidebarProps {
  stats?: {
    login_count: number;
    active_minutes: number;
  };
}

export function Sidebar({ stats }: SidebarProps) {
  const pathname = usePathname();

  const activeHours = stats ? Math.floor(stats.active_minutes / 60) : 0;
  const activeMins = stats ? stats.active_minutes % 60 : 0;

  return (
    <div className="flex h-screen w-64 flex-col border-r border-aegis-border bg-aegis-navy/50 backdrop-blur-xl">
      <div className="flex h-16 items-center px-6">
        <Link href="/" className="flex items-center gap-2">
          <AlertCircle className="h-6 w-6 text-aegis-cyan" />
          <span className="text-xl font-bold tracking-tighter text-white">AegisX</span>
        </Link>
      </div>

      <div className="flex-1 space-y-1 px-3 py-4">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-aegis-cyan/10 hover:text-aegis-cyan",
                isActive ? "bg-aegis-cyan/10 text-aegis-cyan" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-y-0 left-0 w-1 rounded-full bg-aegis-cyan"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>

      {/* User Engagement Stats */}
      {stats && (
        <div className="mx-3 mb-6 p-4 rounded-xl bg-aegis-surface border border-aegis-border/50 space-y-3">
          <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <Activity className="h-3 w-3 text-aegis-cyan" />
            OPERATOR STATS
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Logins:</span>
              <span className="text-white font-mono font-bold">{stats.login_count}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">Active Time:</span>
              <span className="text-white font-mono font-bold">
                {activeHours > 0 ? `${activeHours}h ` : ""}{activeMins}m
              </span>
            </div>
          </div>
          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mt-1">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${Math.min(100, (stats.active_minutes / 60) * 10)}%` }}
               className="h-full bg-aegis-cyan" 
             />
          </div>
        </div>
      )}

      <div className="border-t border-aegis-border p-4">
        <Button
          variant="ghost"
          onClick={() => {
             localStorage.clear();
             window.location.href = "/";
          }}
          className="w-full justify-start gap-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
