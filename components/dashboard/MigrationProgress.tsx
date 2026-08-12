"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface MigrationProgressProps {
  tasks: Array<{
    id: string;
    phase: string;
    title: string;
    priority: string;
    status: string;
    owner: string;
  }>;
}

export function MigrationProgress({ tasks }: MigrationProgressProps) {
  const completedCount = tasks.filter((t) => t.status === "COMPLETED").length;
  const totalCount = tasks.length || 1;
  const percentage = Math.round((completedCount / totalCount) * 100);

  // Group by phases
  const phases = [
    { name: "Phase 1 - Discovery & Inventory", icon: CheckCircle2 },
    { name: "Phase 2 - Risk Assessment", icon: CheckCircle2 },
    { name: "Phase 3 - High-Priority Pilots", icon: Clock },
    { name: "Phase 4 - Enterprise Rollout", icon: Clock },
    { name: "Phase 5 - Legacy Retirement", icon: Clock },
    { name: "Phase 6 - Continuous Agility", icon: Clock },
  ];

  return (
    <Card className="border-slate-800 bg-slate-900/80 shadow-xl">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-sm">Post-Quantum Migration Roadmap Status</CardTitle>
          <CardDescription>
            {completedCount} of {totalCount} transition tasks completed ({percentage}%)
          </CardDescription>
        </div>
        <Link href="/migration">
          <Button variant="ghost" size="sm" className="gap-1 text-cyan-400 text-xs hover:bg-cyan-950/40">
            Open Roadmap <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
          {phases.map((p, idx) => {
            const phaseTasks = tasks.filter((t) => t.phase.startsWith(`Phase ${idx + 1}`));
            const isPhaseDone =
              phaseTasks.length > 0 && phaseTasks.every((t) => t.status === "COMPLETED");
            const hasActiveTasks = phaseTasks.some((t) => t.status === "IN_PROGRESS");

            return (
              <div
                key={idx}
                className={`rounded-lg border p-2.5 text-center transition-all ${
                  isPhaseDone
                    ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-300"
                    : hasActiveTasks
                    ? "border-cyan-500/40 bg-cyan-950/20 text-cyan-300 animate-pulse"
                    : "border-slate-800 bg-slate-950/40 text-slate-400"
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-wider">
                  Phase {idx + 1}
                </div>
                <div className="text-[11px] font-semibold truncate mt-1">
                  {p.name.split("-")[1]?.trim() || p.name}
                </div>
                <div className="mt-1.5 flex justify-center">
                  {isPhaseDone ? (
                    <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Done
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500">Pending</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
