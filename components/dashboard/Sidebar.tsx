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
  Terminal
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

export function Sidebar() {
  const pathname = usePathname();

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

      <div className="border-t border-aegis-border p-4">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
