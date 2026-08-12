"use client";

import React from "react";
import { Radio, ShieldAlert, Cpu, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ScanProgressProps {
  progress: number;
  statusMessage: string;
}

export function ScanProgress({ progress, statusMessage }: ScanProgressProps) {
  return (
    <div className="rounded-xl border border-cyan-500/30 bg-slate-950 p-5 space-y-4 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-cyan-500/10 blur-2xl animate-pulse pointer-events-none" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400">
            <Radio className="h-4 w-4 animate-spin-slow" />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div>
            <div className="text-xs font-semibold text-white">Cryptographic Audit Engine Active</div>
            <div className="text-[11px] text-cyan-400 font-mono">{statusMessage}</div>
          </div>
        </div>
        <div className="text-sm font-bold text-cyan-400 font-mono">{progress}%</div>
      </div>

      <Progress value={progress} indicatorClassName="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500" />

      {/* Terminal log ticker */}
      <div className="rounded-md bg-slate-900 border border-slate-800 p-2.5 font-mono text-[10px] text-slate-400 space-y-1">
        <div className="text-slate-500">{">"} Initializing X.509 ASN.1 metadata and cipher suite extractor...</div>
        {progress >= 35 && <div className="text-cyan-400">{">"} Evaluating public key parameters: RSA (modulus length), ECC (curve specifications)...</div>}
        {progress >= 70 && <div className="text-purple-400">{">"} Calculating Grover key-halving margin and Shor integer factorization impact...</div>}
        {progress >= 100 && <div className="text-emerald-400">{">"} Scan completed successfully. Risk assessments committed to database.</div>}
      </div>
    </div>
  );
}
