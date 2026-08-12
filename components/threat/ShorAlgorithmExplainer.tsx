"use client";

import React from "react";
import { Cpu, AlertOctagon, CheckCircle2, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ShorExplainerProps {
  model: {
    title: string;
    mathematicalBasis: string;
    targetPrimitive: string;
    theoreticalImpact: string;
    vulnerableAlgorithms: string[];
    quantumResistantCandidates: string[];
  };
}

export function ShorAlgorithmExplainer({ model }: ShorExplainerProps) {
  return (
    <div className="space-y-4 text-xs">
      {/* Overview Card */}
      <div className="rounded-xl border border-red-500/30 bg-red-950/10 p-4 space-y-2">
        <div className="font-bold text-red-400 text-sm flex items-center gap-2">
          <AlertOctagon className="h-4 w-4" />
          {model.title}
        </div>
        <p className="text-slate-300 leading-relaxed text-[11px]">
          {model.theoreticalImpact}
        </p>
      </div>

      {/* 4-Step Educational Logic Progression */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
        <div className="font-semibold text-slate-200">
          Shor&apos;s Algorithm Impact Flow (Educational Model):
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
            <div className="text-[10px] text-slate-500 font-bold uppercase">Step 1</div>
            <div className="font-semibold text-slate-200 mt-1">Current Public-Key Crypto</div>
            <div className="text-[11px] text-slate-400 mt-1">
              RSA (Integer Factoring) & ECC (Discrete Log) protect PKI, TLS handshakes, and signatures.
            </div>
          </div>

          <div className="rounded-lg border border-red-500/30 bg-red-950/20 p-3">
            <div className="text-[10px] text-red-400 font-bold uppercase">Step 2</div>
            <div className="font-semibold text-red-400 mt-1">Quantum Fourier Transform</div>
            <div className="text-[11px] text-slate-300 mt-1">
              Shor&apos;s period-finding reduces super-polynomial complexity to $O((\log N)^3)$ polynomial gate steps.
            </div>
          </div>

          <div className="rounded-lg border border-orange-500/30 bg-orange-950/20 p-3">
            <div className="text-[10px] text-orange-400 font-bold uppercase">Step 3</div>
            <div className="font-semibold text-orange-400 mt-1">Future Exposure</div>
            <div className="text-[11px] text-slate-300 mt-1">
              All classical public keys can be inverted to derive private keys in seconds once a CRQC is built.
            </div>
          </div>

          <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-3">
            <div className="text-[10px] text-cyan-400 font-bold uppercase">Step 4</div>
            <div className="font-semibold text-cyan-300 mt-1">Post-Quantum Migration</div>
            <div className="text-[11px] text-slate-300 mt-1">
              Transition to lattice-based primitives (ML-KEM, ML-DSA) that lack periodic algebraic structure.
            </div>
          </div>
        </div>
      </div>

      {/* Vulnerable vs Quantum-Resistant Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg border border-red-500/20 bg-slate-950/60 p-3.5 space-y-2">
          <div className="font-semibold text-red-400 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            Vulnerable Classical Algorithms (Shor Compromised)
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {model.vulnerableAlgorithms.map((algo, i) => (
              <Badge key={i} variant="destructive" className="text-[10px] font-mono">
                {algo}
              </Badge>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-cyan-500/20 bg-slate-950/60 p-3.5 space-y-2">
          <div className="font-semibold text-cyan-400 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Standardized PQC / Quantum-Resistant Candidates
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {model.quantumResistantCandidates.map((algo, i) => (
              <Badge key={i} variant="pqc" className="text-[10px] font-mono">
                {algo}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
