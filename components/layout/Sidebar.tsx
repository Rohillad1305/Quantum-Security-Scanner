"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Server,
  Radio,
  FileCheck2,
  ShieldAlert,
  Cpu,
  GitPullRequest,
  FileText,
  History,
  Users,
  Settings,
  Atom,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/components/ui/button";

const navSections = [
  {
    title: "Core Platform",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "Organizations", href: "/organizations", icon: Building2 },
      { name: "Asset Inventory", href: "/assets", icon: Server },
    ],
  },
  {
    title: "Cryptographic Audit",
    items: [
      { name: "Scanner", href: "/scanner", icon: Radio },
      { name: "Certificate Analyzer", href: "/certificates", icon: FileCheck2 },
    ],
  },
  {
    title: "Quantum Risk & Threat",
    items: [
      { name: "Quantum Risk", href: "/quantum-risk", icon: ShieldAlert },
      { name: "Threat Simulator", href: "/threat-simulator", icon: Cpu },
    ],
  },
  {
    title: "Post-Quantum Migration",
    items: [
      { name: "Migration Advisor", href: "/migration", icon: GitPullRequest },
      { name: "Security Reports", href: "/reports", icon: FileText },
    ],
  },
  {
    title: "Governance & Admin",
    items: [
      { name: "Audit Logs", href: "/audit-logs", icon: History },
      { name: "User Management", href: "/users", icon: Users },
      { name: "System Settings", href: "/settings", icon: Settings },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-800/80 bg-slate-950/95 backdrop-blur-xl transition-all">
      {/* Brand Header */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-800/80 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md shadow-cyan-500/20">
          <Atom className="h-5 w-5 text-white animate-spin-slow" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
            QuantumSec
            <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-400 border border-cyan-500/30">
              PQC
            </span>
          </span>
          <span className="text-[10px] text-slate-400">Scanner & Advisor</span>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 custom-scrollbar">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            <h4 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {section.title}
            </h4>
            <div className="mt-1 space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-all",
                      isActive
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-sm"
                        : "text-slate-400 hover:bg-slate-900 hover:text-slate-100 hover:border-slate-800"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={cn(
                          "h-4 w-4 transition-colors",
                          isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-slate-300"
                        )}
                      />
                      <span>{item.name}</span>
                    </div>
                    {isActive && (
                      <ChevronRight className="h-3 w-3 text-cyan-400" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info Box */}
      <div className="border-t border-slate-800/80 p-3.5 bg-slate-900/40">
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-center">
          <div className="text-[11px] font-semibold text-slate-300 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            NIST Standards Active
          </div>
          <p className="text-[10px] text-slate-500 mt-0.5">FIPS 203 / 204 / 205</p>
        </div>
      </div>
    </aside>
  );
}
