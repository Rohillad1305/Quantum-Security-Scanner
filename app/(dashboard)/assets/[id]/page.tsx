import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { calculateQuantumRisk } from "@/lib/quantum/risk-engine";
import { getRecommendationForAsset } from "@/lib/quantum/pqc-recommendations";
import { Edit2, ArrowLeft, Shield, Cpu, Lock, CheckCircle2 } from "lucide-react";
import { Asset } from "@/types/asset";

export const dynamic = "force-dynamic";

export default async function AssetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const asset = await prisma.asset.findUnique({
    where: { id },
    include: {
      profile: true,
      riskAssessments: { orderBy: { calculatedAt: "desc" } },
      certificates: true,
      scans: { orderBy: { createdAt: "desc" }, take: 5 },
    },
  });

  if (!asset) {
    notFound();
  }

  const risk = calculateQuantumRisk({
    algorithm: asset.algorithm,
    keySize: asset.keySize,
    criticality: asset.criticality,
    exposure: asset.exposure,
    dataSensitivity: asset.dataSensitivity,
  });

  const recommendation = getRecommendationForAsset(asset as unknown as Asset);
  const isPqc = risk.quantumCategory === "PQC_CANDIDATE";

  return (
    <div className="space-y-6">
      <PageHeader
        title={asset.name}
        description={`${asset.type} • ${asset.environment} • Managed by ${asset.owner}`}
        badge={isPqc ? "PQC Ready" : `${risk.totalScore}/100 - ${risk.level}`}
      >
        <Link href="/assets">
          <Button variant="outline" size="sm" className="gap-1.5 text-xs">
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </Button>
        </Link>
        <Link href={`/assets/${asset.id}/edit`}>
          <Button variant="quantum" size="sm" className="gap-1.5 text-xs">
            <Edit2 className="h-3.5 w-3.5" /> Edit Asset
          </Button>
        </Link>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Risk & Explanation */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="border-slate-800 bg-slate-900/90 shadow-xl">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Cpu className="h-5 w-5 text-cyan-400" />
                Quantum Risk Assessment & Mathematical Root Cause
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-4 space-y-3">
                <div className="flex justify-between items-center text-slate-300 font-semibold border-b border-slate-800 pb-2">
                  <span>Deterministic Risk Index</span>
                  <span className="text-base font-bold text-white">
                    {risk.totalScore} <span className="text-slate-400 font-normal">/ 100</span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <div className="flex justify-between text-slate-400 mb-0.5">
                      <span>Algorithm Risk:</span>
                      <span className="font-semibold text-slate-200">{risk.algorithmRiskScore} / 40</span>
                    </div>
                    <Progress value={(risk.algorithmRiskScore / 40) * 100} indicatorClassName="bg-red-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-0.5">
                      <span>Asset Criticality:</span>
                      <span className="font-semibold text-slate-200">{risk.criticalityScore} / 20</span>
                    </div>
                    <Progress value={(risk.criticalityScore / 20) * 100} indicatorClassName="bg-orange-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-0.5">
                      <span>Network Exposure:</span>
                      <span className="font-semibold text-slate-200">{risk.exposureScore} / 15</span>
                    </div>
                    <Progress value={(risk.exposureScore / 15) * 100} indicatorClassName="bg-amber-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-0.5">
                      <span>Data Sensitivity:</span>
                      <span className="font-semibold text-slate-200">{risk.dataSensitivityScore} / 15</span>
                    </div>
                    <Progress value={(risk.dataSensitivityScore / 15) * 100} indicatorClassName="bg-cyan-500" />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 space-y-2">
                <div className="font-semibold text-slate-200">Plain-Language Explanation:</div>
                <p className="text-slate-300 leading-relaxed text-[11px]">{risk.explanation}</p>
              </div>

              <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-4 space-y-2">
                <div className="font-semibold text-cyan-400 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Migration Guidance ({recommendation.priority} Priority):
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">{recommendation.reason}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Cryptographic Specs */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="border-slate-800 bg-slate-900/90 shadow-xl">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Cryptographic Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="divide-y divide-slate-800/80">
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Algorithm:</span>
                  <span className="font-mono font-semibold text-cyan-400">{asset.algorithm}</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Key Size:</span>
                  <span className="font-mono text-slate-200">{asset.keySize} bits</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Protocol:</span>
                  <span className="text-slate-200">{asset.protocol}</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Exposure:</span>
                  <span className="text-slate-200">{asset.exposure}</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Sensitivity:</span>
                  <span className="text-slate-200">{asset.dataSensitivity}</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Crypto-Agility:</span>
                  <span className="font-semibold text-blue-400">{asset.cryptoAgilityScore} / 100</span>
                </div>
                <div className="py-2 flex justify-between">
                  <span className="text-slate-400">Migration Status:</span>
                  <Badge variant="outline" className="text-[10px]">{asset.migrationStatus}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
