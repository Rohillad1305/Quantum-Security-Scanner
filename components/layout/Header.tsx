"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Shield,
  Building2,
  LogOut,
  Sparkles,
  RefreshCw,
  Bell,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [orgName, setOrgName] = useState<string>("QuantumTech Solutions");
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    fetchSession();
  }, []);

  async function fetchSession() {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
        }
      }
    } catch {
      // Default to guest/demo
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  }

  async function handleSeedDemo() {
    setIsSeeding(true);
    try {
      const res = await fetch("/api/demo/seed", { method: "POST" });
      if (res.ok) {
        router.refresh();
        window.location.reload();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSeeding(false);
    }
  }

  const roleBadgeVariant =
    user?.role === "ADMIN"
      ? "critical"
      : user?.role === "SECURITY_ANALYST"
      ? "high"
      : "low";

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-800/80 bg-slate-950/80 px-6 backdrop-blur-xl">
      {/* Organization Indicator */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300">
          <Building2 className="h-4 w-4 text-cyan-400" />
          <span className="font-semibold text-white">{orgName}</span>
          <span className="text-[10px] text-slate-500">| Financial & Cloud</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Load Demo Org Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={handleSeedDemo}
          disabled={isSeeding}
          className="border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/30 gap-1.5 text-xs"
        >
          {isSeeding ? (
            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          )}
          <span>{isSeeding ? "Loading Demo..." : "LOAD DEMO ORGANIZATION"}</span>
        </Button>

        {/* Role Badge */}
        {user && (
          <Badge variant={roleBadgeVariant} className="text-[11px] px-2 py-0.5 uppercase">
            {user.role}
          </Badge>
        )}

        {/* User Dropdown / Info */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
          <div className="flex flex-col text-right">
            <span className="text-xs font-semibold text-slate-200">
              {user ? user.name : "SecOps User"}
            </span>
            <span className="text-[10px] text-slate-400">
              {user ? user.email : "admin@demo.com"}
            </span>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            title="Log Out"
            className="text-slate-400 hover:text-red-400 hover:bg-red-500/10"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
