"use client";

import React from "react";
import { Server, AlertOctagon, CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Asset } from "@/types/asset";

interface ImpactMatrixProps {
  assets: Asset[];
  isSimulated?: boolean;
}

export function InfrastructureImpactMatrix({ assets, isSimulated }: ImpactMatrixProps) {
  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div className="text-slate-300 font-semibold">
          Theoretical CRQC Attack Vector Mapping Across Live Database Assets:
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1 text-red-400">
            <span className="h-2 w-2 rounded-full bg-red-500" /> Shor (Vulnerable)
          </span>
          <span className="flex items-center gap-1 text-amber-400">
            <span className="h-2 w-2 rounded-full bg-amber-500" /> Grover (Impacted)
          </span>
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Resilient / PQC
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {assets.map((asset) => {
          const u = (asset.algorithm || "").toUpperCase();
          const isPqc =
            asset.profile?.isPqcReady ||
            u.includes("ML-") ||
            u.includes("SLH-") ||
            u.includes("HYBRID") ||
            u.includes("KYBER") ||
            u.includes("DILITHIUM");

          let threatStatus = "SHOR_VULNERABLE";
          let statusBadge = "🔴 Vulnerable to Shor";
          let borderClass = "border-red-500/40 bg-red-950/10";
          let badgeVariant: "critical" | "medium" | "low" | "pqc" = "critical";

          if (isPqc) {
            threatStatus = "PQC_READY";
            statusBadge = "🟢 Quantum-Resistant";
            borderClass = "border-cyan-500/40 bg-cyan-950/20";
            badgeVariant = "pqc";
          } else if (u.includes("AES-256") || u.includes("SHA-384") || u.includes("SHA-3")) {
            threatStatus = "GROVER_SAFE";
            statusBadge = "🟢 128-bit Grover Margin";
            borderClass = "border-emerald-500/40 bg-emerald-950/10";
            badgeVariant = "low";
          } else if (u.includes("AES-128") || u.includes("SHA-1")) {
            threatStatus = "GROVER_IMPACTED";
            statusBadge = "🟠 Grover Margin Halved";
            borderClass = "border-amber-500/40 bg-amber-950/10";
            badgeVariant = "medium";
          }

          return (
            <div
              key={asset.id}
              className={`rounded-xl border ${borderClass} p-3.5 space-y-2 transition-all hover:scale-[1.01] shadow-lg`}
            >
              <div className="flex items-center justify-between">
                <div className="font-semibold text-slate-100 truncate pr-2">
                  {asset.name}
                </div>
                <Badge variant={badgeVariant} className="text-[10px]">
                  {statusBadge}
                </Badge>
              </div>

              <div className="text-[11px] text-slate-400">
                {asset.type} • <span className="text-slate-300">{asset.environment}</span>
              </div>

              <div className="rounded bg-slate-950/80 p-2 border border-slate-800/80 flex items-center justify-between font-mono text-[11px]">
                <span className="text-slate-400">Algorithm:</span>
                <span className="font-semibold text-cyan-400">
                  {asset.algorithm} ({asset.keySize}-bit)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
