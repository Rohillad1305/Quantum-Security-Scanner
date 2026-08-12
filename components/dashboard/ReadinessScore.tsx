"use client";

import React from "react";
import { ShieldCheck, Info } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { QuantumReadinessResult } from "@/types/risk";

interface ReadinessScoreProps {
  readiness: QuantumReadinessResult;
}

export function ReadinessScore({ readiness }: ReadinessScoreProps) {
  const score = readiness.overallScore;

  // Determine grade & color
  let statusText = "Vulnerable Posture";
  let statusColor = "text-red-400";
  let strokeColor = "#ef4444";

  if (score >= 80) {
    statusText = "Quantum-Ready Leader";
    statusColor = "text-emerald-400";
    strokeColor = "#10b981";
  } else if (score >= 60) {
    statusText = "Moderate Readiness";
    statusColor = "text-amber-400";
    strokeColor = "#f59e0b";
  } else if (score >= 40) {
    statusText = "High Exposure / In Transition";
    statusColor = "text-orange-400";
    strokeColor = "#f97316";
  }

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="relative overflow-hidden border-slate-800 bg-slate-900/90 shadow-2xl">
      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-cyan-400" />
              Quantum Readiness Score
            </CardTitle>
            <CardDescription>
              Deterministic index evaluated from current database infrastructure
            </CardDescription>
          </div>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border bg-slate-950/60 ${statusColor}`}>
            {statusText}
          </span>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Radial Gauge */}
          <div className="md:col-span-5 flex flex-col items-center justify-center relative py-2">
            <svg className="h-44 w-44 -rotate-90 transform" viewBox="0 0 160 160">
              {/* Background Track */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="12"
                fill="transparent"
              />
              {/* Animated Value Arc */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke={strokeColor}
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            {/* Score Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-4xl font-extrabold tracking-tight text-white">
                {score}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
                / 100
              </span>
            </div>
          </div>

          {/* Sub-Score Breakdown Bars */}
          <div className="md:col-span-7 space-y-3.5">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">PQC Adoption (Weight 30%)</span>
                <span className="text-cyan-400 font-semibold">{readiness.pqcAdoptionScore}%</span>
              </div>
              <Progress value={readiness.pqcAdoptionScore} indicatorClassName="bg-cyan-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Risk Mitigation (Weight 25%)</span>
                <span className="text-emerald-400 font-semibold">{readiness.riskMitigationScore}%</span>
              </div>
              <Progress value={readiness.riskMitigationScore} indicatorClassName="bg-emerald-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Crypto-Agility Maturity (Weight 20%)</span>
                <span className="text-blue-400 font-semibold">{readiness.cryptoAgilityScore}%</span>
              </div>
              <Progress value={readiness.cryptoAgilityScore} indicatorClassName="bg-blue-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Migration Completion (Weight 15%)</span>
                <span className="text-purple-400 font-semibold">{readiness.migrationProgressScore}%</span>
              </div>
              <Progress value={readiness.migrationProgressScore} indicatorClassName="bg-purple-500" />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Inventory Completeness (Weight 10%)</span>
                <span className="text-slate-300 font-semibold">{readiness.inventoryCompleteness}%</span>
              </div>
              <Progress value={readiness.inventoryCompleteness} indicatorClassName="bg-slate-400" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
