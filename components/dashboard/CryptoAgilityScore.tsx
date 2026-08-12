"use client";

import React from "react";
import { Zap, AlertTriangle, CheckCircle2, Sliders } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface CryptoAgilityProps {
  agility: {
    overallScore: number;
    hardcodedAlgorithmsPercentage: number;
    centralizedPolicyCompliance: number;
    keyRotationMaturity: number;
    abstractionLayerSupport: number;
    weaknesses: string[];
    recommendations: string[];
  };
}

export function CryptoAgilityScore({ agility }: CryptoAgilityProps) {
  const score = agility.overallScore;

  return (
    <Card className="border-slate-800 bg-slate-900/90 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="h-5 w-5 text-blue-400" />
              Crypto-Agility Maturity Index
            </CardTitle>
            <CardDescription>
              Measures how rapidly and cleanly algorithms can be upgraded without system rewrites
            </CardDescription>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-blue-400">{score}</span>
            <span className="text-xs text-slate-400">/100</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Agility Sub-Pillars */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Centralized Policy</div>
            <div className="text-base font-bold text-slate-100 mt-0.5">{agility.centralizedPolicyCompliance}%</div>
            <Progress value={agility.centralizedPolicyCompliance} className="h-1.5 mt-1.5" indicatorClassName="bg-blue-400" />
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Key Rotation</div>
            <div className="text-base font-bold text-slate-100 mt-0.5">{agility.keyRotationMaturity}%</div>
            <Progress value={agility.keyRotationMaturity} className="h-1.5 mt-1.5" indicatorClassName="bg-emerald-400" />
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Abstraction Layer</div>
            <div className="text-base font-bold text-slate-100 mt-0.5">{agility.abstractionLayerSupport}%</div>
            <Progress value={agility.abstractionLayerSupport} className="h-1.5 mt-1.5" indicatorClassName="bg-cyan-400" />
          </div>
        </div>

        {/* Identified Weaknesses & Strategic Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
          {/* Weaknesses */}
          <div className="rounded-lg border border-red-500/20 bg-red-950/10 p-3">
            <div className="font-semibold text-red-400 flex items-center gap-1.5 mb-1.5">
              <AlertTriangle className="h-3.5 w-3.5" />
              Identified Bottlenecks
            </div>
            <ul className="space-y-1 text-slate-300 text-[11px]">
              {agility.weaknesses.slice(0, 2).map((w, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-red-400 font-bold">•</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-950/10 p-3">
            <div className="font-semibold text-cyan-400 flex items-center gap-1.5 mb-1.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Agility Recommendations
            </div>
            <ul className="space-y-1 text-slate-300 text-[11px]">
              {agility.recommendations.slice(0, 2).map((r, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
