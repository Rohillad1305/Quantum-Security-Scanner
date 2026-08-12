"use client";

import React from "react";
import {
  ShieldAlert,
  Cpu,
  Layers,
  FileKey,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Asset } from "@/types/asset";
import { calculateQuantumRisk } from "@/lib/quantum/risk-engine";
import { getRecommendationForAsset } from "@/lib/quantum/pqc-recommendations";

interface AssetDetailsProps {
  asset: Asset;
  open: boolean;
  onClose: () => void;
}

export function AssetDetails({ asset, open, onClose }: AssetDetailsProps) {
  // Deterministic risk calculation with full component breakdown
  const riskResult = calculateQuantumRisk({
    algorithm: asset.algorithm,
    keySize: asset.keySize,
    criticality: asset.criticality,
    exposure: asset.exposure,
    dataSensitivity: asset.dataSensitivity,
  });

  const recommendation = getRecommendationForAsset(asset);
  const isPqc = riskResult.quantumCategory === "PQC_CANDIDATE";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogHeader>
        <div className="flex items-center justify-between pr-6">
          <div>
            <DialogTitle className="text-base flex items-center gap-2">
              <FileKey className="h-4 w-4 text-cyan-400" />
              {asset.name}
            </DialogTitle>
            <DialogDescription>
              {asset.type} • {asset.environment} • {asset.owner}
            </DialogDescription>
          </div>
          <Badge
            variant={
              isPqc
                ? "pqc"
                : riskResult.level === "CRITICAL"
                ? "critical"
                : riskResult.level === "HIGH"
                ? "high"
                : riskResult.level === "MEDIUM"
                ? "medium"
                : "low"
            }
            className="text-xs uppercase"
          >
            {isPqc ? "PQC Ready" : `${riskResult.totalScore}/100 - ${riskResult.level}`}
          </Badge>
        </div>
      </DialogHeader>

      <div className="space-y-4 text-xs">
        {/* Risk Score Breakdown Box */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5 space-y-3">
          <div className="flex justify-between items-center text-slate-300 font-semibold border-b border-slate-800 pb-2">
            <span>Deterministic Quantum Risk Score</span>
            <span className="text-sm font-bold text-white">
              {riskResult.totalScore} <span className="text-slate-400 font-normal">/ 100</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div>
              <div className="flex justify-between text-slate-400 mb-0.5">
                <span>Algorithm Vulnerability:</span>
                <span className="font-semibold text-slate-200">{riskResult.algorithmRiskScore} / 40</span>
              </div>
              <Progress value={(riskResult.algorithmRiskScore / 40) * 100} indicatorClassName="bg-red-500" />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-0.5">
                <span>Asset Criticality:</span>
                <span className="font-semibold text-slate-200">{riskResult.criticalityScore} / 20</span>
              </div>
              <Progress value={(riskResult.criticalityScore / 20) * 100} indicatorClassName="bg-orange-500" />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-0.5">
                <span>Network Exposure:</span>
                <span className="font-semibold text-slate-200">{riskResult.exposureScore} / 15</span>
              </div>
              <Progress value={(riskResult.exposureScore / 15) * 100} indicatorClassName="bg-amber-500" />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-0.5">
                <span>Data Sensitivity:</span>
                <span className="font-semibold text-slate-200">{riskResult.dataSensitivityScore} / 15</span>
              </div>
              <Progress value={(riskResult.dataSensitivityScore / 15) * 100} indicatorClassName="bg-cyan-500" />
            </div>
          </div>
        </div>

        {/* Technical Root Cause Explanation (Viva-Friendly) */}
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3.5 space-y-1.5">
          <div className="font-semibold text-slate-200 flex items-center gap-1.5">
            <Cpu className="h-4 w-4 text-cyan-400" />
            Theoretical Quantum Exposure Explanation
          </div>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            {riskResult.explanation}
          </p>
        </div>

        {/* PQC Recommendation & Target */}
        <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-3.5 space-y-2">
          <div className="font-semibold text-cyan-400 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" />
            Recommended Migration Strategy ({recommendation.priority} Priority)
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
            <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
              <div className="text-[10px] text-slate-400">Current Cipher:</div>
              <div className="font-mono font-semibold text-slate-200">{asset.algorithm} ({asset.keySize}-bit)</div>
            </div>
            <div className="bg-slate-950/60 p-2 rounded border border-cyan-500/40">
              <div className="text-[10px] text-cyan-400 font-semibold">Target Post-Quantum:</div>
              <div className="font-mono font-semibold text-cyan-300">{recommendation.recommendedAlgorithm}</div>
            </div>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            {recommendation.reason}
          </p>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" size="sm" onClick={onClose}>
          Close
        </Button>
      </DialogFooter>
    </Dialog>
  );
}
