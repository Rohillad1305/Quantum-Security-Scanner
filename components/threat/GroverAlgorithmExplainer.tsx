"use client";

import React from "react";
import { Cpu, AlertTriangle, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GroverExplainerProps {
  model: {
    title: string;
    mathematicalBasis: string;
    targetPrimitive: string;
    theoreticalImpact: string;
    impactedAlgorithms: string[];
    resilientAlgorithms: string[];
  };
}

export function GroverAlgorithmExplainer({ model }: GroverExplainerProps) {
  return (
    <div className="space-y-4 text-xs">
      {/* Overview Card */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-950/10 p-4 space-y-2">
        <div className="font-bold text-amber-400 text-sm flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" />
          {model.title}
        </div>
        <p className="text-slate-300 leading-relaxed text-[11px]">
          {model.theoreticalImpact}
        </p>
      </div>

      {/* 4-Step Educational Logic Progression for Grover */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
        <div className="font-semibold text-slate-200">
          Grover&apos;s Algorithm Impact Flow (Educational Model):
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
            <div className="text-[10px] text-slate-500 font-bold uppercase">Step 1</div>
            <div className="font-semibold text-slate-200 mt-1">Symmetric Cryptography</div>
            <div className="text-[11px] text-slate-400 mt-1">
              AES-128, AES-256, and SHA-2/SHA-3 hashes protect bulk encryption and data at rest.
            </div>
          </div>

          <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-3">
            <div className="text-[10px] text-amber-400 font-bold uppercase">Step 2</div>
            <div className="font-semibold text-amber-400 mt-1">Quadratic Search Speedup</div>
            <div className="text-[11px] text-slate-300 mt-1">
              Grover search searches an unstructured space of N = 2^k in O(2^(k/2)) operations, effectively halving key length.
            </div>
          </div>

          <div className="rounded-lg border border-orange-500/30 bg-orange-950/20 p-3">
            <div className="text-[10px] text-orange-400 font-bold uppercase">Step 3</div>
            <div className="font-semibold text-orange-400 mt-1">Security Margin Analysis</div>
            <div className="text-[11px] text-slate-300 mt-1">
              AES-128 is reduced to ~64-bit margin (brute-forceable). AES-256 retains 128 bits of security.
            </div>
          </div>

          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3">
            <div className="text-[10px] text-emerald-400 font-bold uppercase">Step 4</div>
            <div className="font-semibold text-emerald-300 mt-1">Key Size Standardization</div>
            <div className="text-[11px] text-slate-300 mt-1">
              Standardize on AES-256 and SHA-384. Unlike public-key crypto, symmetric crypto requires key enlargement, not algorithmic redesign.
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg border border-amber-500/20 bg-slate-950/60 p-3.5 space-y-2">
          <div className="font-semibold text-amber-400 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Impacted Ciphers (Reduced Margin)
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {model.impactedAlgorithms.map((algo, i) => (
              <Badge key={i} variant="medium" className="text-[10px]">
                {algo}
              </Badge>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-emerald-500/20 bg-slate-950/60 p-3.5 space-y-2">
          <div className="font-semibold text-emerald-400 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Resilient Ciphers (128+ bit Quantum Margin)
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {model.resilientAlgorithms.map((algo, i) => (
              <Badge key={i} variant="low" className="text-[10px]">
                {algo}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
