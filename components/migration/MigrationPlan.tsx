"use client";

import React, { useState } from "react";
import { GitPullRequest, ArrowRight, ShieldCheck, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PQCRecommendation } from "@/types/migration";
import { Asset } from "@/types/asset";
import { generatePqcRecommendations } from "@/lib/quantum/pqc-recommendations";

interface MigrationPlanProps {
  assets: Asset[];
}

export function MigrationPlan({ assets }: MigrationPlanProps) {
  const [priorityFilter, setPriorityFilter] = useState<string>("ALL");
  const recommendations = generatePqcRecommendations(assets);

  const filtered = recommendations.filter((r) => {
    if (priorityFilter === "ALL") return true;
    return r.priority === priorityFilter;
  });

  return (
    <div className="space-y-4">
      {/* Filter Chips */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 font-semibold">Filter by Priority:</span>
        {["ALL", "P1", "P2", "P3", "P4"].map((p) => (
          <button
            key={p}
            onClick={() => setPriorityFilter(p)}
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              priorityFilter === p
                ? "bg-cyan-500 text-white shadow-sm"
                : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
            }`}
          >
            {p === "ALL" ? "All Priorities" : `${p} Priority`}
          </button>
        ))}
      </div>

      {/* Grid of Recommendation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((rec) => {
          const isP1 = rec.priority === "P1";
          const isP2 = rec.priority === "P2";

          return (
            <Card
              key={rec.assetId}
              className={`border transition-all hover:scale-[1.01] shadow-xl ${
                isP1
                  ? "border-red-500/40 bg-slate-900/90"
                  : isP2
                  ? "border-amber-500/30 bg-slate-900/90"
                  : "border-slate-800 bg-slate-900/80"
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge
                    variant={isP1 ? "critical" : isP2 ? "high" : "low"}
                    className="text-[10px] uppercase font-bold"
                  >
                    Priority {rec.priority}
                  </Badge>
                  <span className="text-[10px] text-slate-500">{rec.suggestedPhase}</span>
                </div>
                <CardTitle className="text-sm font-semibold text-slate-100 mt-1.5 truncate">
                  {rec.assetName}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 text-xs">
                <div className="rounded-lg bg-slate-950/80 p-2.5 border border-slate-800/80 grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <div className="text-[10px] text-slate-500">Current Cipher:</div>
                    <div className="font-mono text-slate-300 font-semibold truncate">
                      {rec.currentAlgorithm} ({rec.keySize}-bit)
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-cyan-400 font-semibold">Recommended PQC:</div>
                    <div className="font-mono text-cyan-300 font-semibold truncate">
                      {rec.recommendedAlgorithm}
                    </div>
                  </div>
                </div>

                <p className="text-slate-300 text-[11px] leading-relaxed line-clamp-3">
                  {rec.reason}
                </p>

                <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800/60">
                  <span>Standard: <strong className="text-slate-400">{rec.nistStandard}</strong></span>
                  <span>Complexity: <strong className="text-slate-400">{rec.migrationComplexity}</strong></span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
