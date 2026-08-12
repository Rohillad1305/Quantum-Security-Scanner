"use client";

import React, { useState } from "react";
import { HelpCircle, Calculator, Info, ShieldAlert, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { evaluateMoscaTheorem } from "@/lib/quantum/threat-model";

export function MoscaTheoremCard() {
  const [shelfLife, setShelfLife] = useState(10); // X: Confidentiality lifespan (years)
  const [migrationTime, setMigrationTime] = useState(4); // Y: Migration duration (years)
  const [quantumHorizon, setQuantumHorizon] = useState(8); // Z: Estimated years to CRQC

  const result = evaluateMoscaTheorem({
    shelfLifeYears: shelfLife,
    migrationTimeYears: migrationTime,
    quantumHorizonYears: quantumHorizon,
  });

  return (
    <Card className="border-slate-800 bg-slate-900/90 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Calculator className="h-5 w-5 text-cyan-400" />
              Educational Mosca&apos;s Theorem Evaluator
            </CardTitle>
            <CardDescription>
              Pedagogical model explaining why organizations must begin migration before cryptographically relevant quantum computers arrive.
            </CardDescription>
          </div>
          <span className="text-[11px] font-mono text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/30 bg-cyan-950/20">
            Formula: X + Y &gt; Z
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 text-xs">
        {/* Interactive Parameter Sliders / Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-1.5">
            <label className="text-slate-300 font-semibold flex items-center justify-between">
              <span>X: Data Shelf Life</span>
              <span className="font-mono text-cyan-400">{shelfLife} yrs</span>
            </label>
            <p className="text-[10px] text-slate-500">
              How long confidential data must remain secure (e.g. healthcare, banking).
            </p>
            <input
              type="range"
              min={1}
              max={25}
              value={shelfLife}
              onChange={(e: any) => setShelfLife(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-1.5">
            <label className="text-slate-300 font-semibold flex items-center justify-between">
              <span>Y: Migration Duration</span>
              <span className="font-mono text-cyan-400">{migrationTime} yrs</span>
            </label>
            <p className="text-[10px] text-slate-500">
              Time required to audit, re-architect, and deploy PQC across enterprise.
            </p>
            <input
              type="range"
              min={1}
              max={15}
              value={migrationTime}
              onChange={(e: any) => setMigrationTime(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-1.5">
            <label className="text-slate-300 font-semibold flex items-center justify-between">
              <span>Z: Theoretical CRQC Horizon</span>
              <span className="font-mono text-cyan-400">{quantumHorizon} yrs</span>
            </label>
            <p className="text-[10px] text-slate-500">
              Estimated timeline until a fault-tolerant quantum computer exists.
            </p>
            <input
              type="range"
              min={3}
              max={20}
              value={quantumHorizon}
              onChange={(e: any) => setQuantumHorizon(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Dynamic Result Box */}
        <div
          className={`rounded-xl border p-4 space-y-2 transition-all ${
            result.isVulnerableNow
              ? "border-red-500/40 bg-red-950/20"
              : "border-emerald-500/40 bg-emerald-950/20"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="font-bold text-sm flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${result.isVulnerableNow ? "bg-red-500" : "bg-emerald-500"}`} />
              <span className={result.isVulnerableNow ? "text-red-400" : "text-emerald-400"}>
                {result.isVulnerableNow ? "Retrospective Decryption Exposure Detected!" : "Migration Timeline Currently Within Safe Window"}
              </span>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-300">
              {result.moscaFormula}
            </span>
          </div>

          <p className="text-slate-300 leading-relaxed text-[11px]">
            {result.explanation}
          </p>

          <div className="pt-1 text-[11px] text-slate-400">
            <strong className="text-cyan-400">Action:</strong> {result.recommendation}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
