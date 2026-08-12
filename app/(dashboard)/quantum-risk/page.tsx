import React from "react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { MoscaTheoremCard } from "@/components/risk/MoscaTheoremCard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { ShieldAlert, Cpu, AlertTriangle, CheckCircle2, HelpCircle } from "lucide-react";
import { calculateQuantumRisk } from "@/lib/quantum/risk-engine";
import { Asset } from "@/types/asset";

export const dynamic = "force-dynamic";

export default async function QuantumRiskPage() {
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  const assets = await prisma.asset.findMany({
    where: organizationId ? { organizationId } : {},
    include: { profile: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quantum Risk Exposure & Explainability Matrix"
        description="Deterministic 5-factor quantum vulnerability scoring with plain-language mathematical justification for every asset."
        badge="Deterministic 0-100 Scoring"
      />

      {/* Educational Mosca's Theorem Card */}
      <MoscaTheoremCard />

      {/* Deep-Dive Explainable Risk Assessment Ledger */}
      <Card className="border-slate-800 bg-slate-900/90 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-cyan-400" />
            Asset Quantum Risk Explainability Ledger
          </CardTitle>
          <CardDescription>
            Every risk calculation provides transparent mathematical root causes (Shor vs Grover impact) and targeted remediation steps.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset Name</TableHead>
                <TableHead>Current Cryptography</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Score Components (Algo / Crit / Expo / Sens / Comp)</TableHead>
                <TableHead>Mathematical &amp; Theoretical Root Cause</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset: any) => {
                const risk = calculateQuantumRisk({
                  algorithm: asset.algorithm,
                  keySize: asset.keySize,
                  criticality: asset.criticality,
                  exposure: asset.exposure,
                  dataSensitivity: asset.dataSensitivity,
                });

                const isPqc = risk.quantumCategory === "PQC_CANDIDATE";

                return (
                  <TableRow key={asset.id} className="hover:bg-slate-900/70">
                    <TableCell className="font-semibold text-slate-100 text-xs">
                      {asset.name}
                      <div className="text-[10px] text-slate-500">{asset.type} • {asset.environment}</div>
                    </TableCell>

                    <TableCell>
                      <span className="font-mono text-xs font-semibold text-cyan-400">
                        {asset.algorithm}
                      </span>
                      <div className="text-[10px] text-slate-500">{asset.keySize}-bit • {asset.protocol}</div>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          isPqc
                            ? "pqc"
                            : risk.level === "CRITICAL"
                            ? "critical"
                            : risk.level === "HIGH"
                            ? "high"
                            : risk.level === "MEDIUM"
                            ? "medium"
                            : "low"
                        }
                        className="text-[10px] uppercase font-bold"
                      >
                        {isPqc ? "PQC Ready" : `${risk.totalScore}/100 - ${risk.level}`}
                      </Badge>
                    </TableCell>

                    <TableCell className="font-mono text-[11px] text-slate-300">
                      <span className="text-red-400">{risk.algorithmRiskScore}</span> +{" "}
                      <span className="text-orange-400">{risk.criticalityScore}</span> +{" "}
                      <span className="text-amber-400">{risk.exposureScore}</span> +{" "}
                      <span className="text-cyan-400">{risk.dataSensitivityScore}</span> +{" "}
                      <span className="text-slate-400">{risk.complexityScore}</span>
                    </TableCell>

                    <TableCell className="text-xs text-slate-300 max-w-md leading-relaxed">
                      {risk.explanation}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
