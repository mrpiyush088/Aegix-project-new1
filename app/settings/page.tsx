"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Mail, 
  Key, 
  Shield, 
  Bell, 
  Trash2, 
  Save, 
  Copy, 
  RefreshCcw,
  LayoutDashboard,
  Check
} from "lucide-react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { SettingsCard } from "@/components/settings/SettingsCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("ae_live_8f3d...9k2m");
  const [isCopied, setIsCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleCopyKey = () => {
    navigator.clipboard.writeText("ae_live_8f3d7k92m1n5p8q");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleGenerateKey = () => {
    const random = Math.random().toString(36).substring(7);
    setApiKey(`ae_live_${random}...${Math.random().toString(36).substring(7)}`);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  };

  return (
    <div className="flex min-h-screen bg-aegis-navy">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 items-center justify-between border-b border-aegis-border bg-aegis-navy/30 px-8 backdrop-blur-md">
          <div className="flex items-center gap-3">
             <LayoutDashboard className="h-4 w-4 text-aegis-cyan" />
             <Separator orientation="vertical" className="h-4 bg-aegis-border" />
             <h2 className="text-sm font-bold tracking-tight text-white uppercase tracking-widest">Platform Settings</h2>
          </div>
          <Button 
            onClick={handleSave} 
            disabled={isSaving}
            className="bg-aegis-cyan text-aegis-navy font-bold h-9 hover:bg-aegis-cyan-dim gap-2"
          >
            {isSaving ? <RefreshCcw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-8 aegis-grid-bg">
          <div className="mx-auto max-w-[900px] space-y-8 pb-12">
            
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
              <p className="text-muted-foreground max-w-2xl">
                Manage your security workspace, team access, and platform-wide defensive policies.
              </p>
            </div>

            <div className="grid gap-8">
              
              {/* Account Settings */}
              <SettingsCard title="Account Profile" description="Manage your public profile and login credentials." icon={User}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fullname">Full Name</Label>
                    <Input id="fullname" defaultValue="Adrian Sterling" className="bg-background/20 border-aegis-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" defaultValue="adrian@aegisx.io" className="bg-background/20 border-aegis-border/50" />
                  </div>
                </div>
                <Button variant="outline" className="h-9 border-aegis-border text-xs gap-2">
                  <Key className="h-3.5 w-3.5" />
                  Update Password
                </Button>
              </SettingsCard>

              {/* Security Policy */}
              <SettingsCard title="Security & Defense Policy" description="Configure autonomous response thresholds and monitoring." icon={Shield}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl border border-aegis-border/20 bg-background/20 transition-colors hover:bg-background/30">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-white/90">Autonomous Protection Mode</p>
                      <p className="text-[11px] text-muted-foreground">Self-healing engine will automatically isolate threats.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl border border-aegis-border/20 bg-background/20 transition-colors hover:bg-background/30">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-white/90">Auto-Block Suspicious IPs</p>
                      <p className="text-[11px] text-muted-foreground">Threshold-based blocking of malicious traffic.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </SettingsCard>

              {/* API and Integrations */}
              <SettingsCard title="API & Integrations" description="Manage access keys for third-party service connections." icon={RefreshCcw}>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Master API Key</Label>
                    <div className="flex gap-2">
                       <Input value={apiKey} readOnly className="font-mono bg-background/20 border-aegis-border/50 text-aegis-cyan" />
                       <Button variant="outline" size="icon" onClick={handleCopyKey} className="border-aegis-border">
                          {isCopied ? <Check className="h-4 w-4 text-aegis-cyan" /> : <Copy className="h-4 w-4" />}
                       </Button>
                    </div>
                  </div>
                  <Button variant="ghost" onClick={handleGenerateKey} className="h-9 text-xs text-aegis-cyan hover:bg-aegis-cyan/10 gap-2">
                     Generate New API Key
                  </Button>
                </div>
              </SettingsCard>

              {/* Notification Preferences */}
              <SettingsCard title="Alerts & Notifications" description="Control how you stay informed about system events." icon={Bell}>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <p className="text-sm text-foreground/80 font-medium">Critical Event Email Alerts</p>
                       <Switch defaultChecked />
                    </div>
                    <Separator className="bg-aegis-border/20" />
                    <div className="flex items-center justify-between">
                       <p className="text-sm text-foreground/80 font-medium">Weekly Security Reports</p>
                       <Switch />
                    </div>
                 </div>
              </SettingsCard>

              {/* Danger Zone */}
              <SettingsCard title="Danger Zone" description="High-risk actions that cannot be undone." icon={Trash2} danger>
                 <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                       <p className="text-sm font-bold text-destructive">Purge System Logs</p>
                       <p className="text-[11px] text-muted-foreground">Wipe all threat history and activity records.</p>
                    </div>
                    <Button variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive hover:text-white transition-all font-bold">
                       Purge Now
                    </Button>
                 </div>
              </SettingsCard>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
