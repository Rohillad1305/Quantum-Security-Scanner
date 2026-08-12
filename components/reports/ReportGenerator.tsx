"use client";

import React, { useState } from "react";
import { FileText, Download, CheckCircle2, Shield, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { generateQuantumSecurityReport } from "@/lib/reports/pdf-generator";
import { Asset } from "@/types/asset";
import { QuantumReadinessResult, RiskDistribution } from "@/types/risk";
import { Organization } from "@/types/organization";

interface ReportGeneratorProps {
  organization: Organization;
  readiness: QuantumReadinessResult;
  riskDistribution: RiskDistribution;
  assets: Asset[];
  cryptoAgility: {
    overallScore: number;
    weaknesses: string[];
    recommendations: string[];
  };
}

export function ReportGenerator({
  organization,
  readiness,
  riskDistribution,
  assets,
  cryptoAgility,
}: ReportGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSuccess, setGeneratedSuccess] = useState(false);

  async function handleGeneratePdf() {
    setIsGenerating(true);
    setGeneratedSuccess(false);

    try {
      await new Promise((r) => setTimeout(r, 600));

      const doc = generateQuantumSecurityReport({
        organization,
        readiness,
        riskDistribution,
        assets,
        cryptoAgility,
        generatedBy: "Quantum Security Scanner & Migration Advisor",
      });

      // Trigger client-side download
      const fileName = `Quantum_Security_Report_${organization.name.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`;
      doc.save(fileName);

      // Create a report record in the database for tracking
      await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organizationId: organization.id,
          title: `Executive Quantum Security Briefing (${readiness.overallScore}/100)`,
          reportType: "EXECUTIVE_SECURITY_SUMMARY",
          summaryData: {
            overallScore: readiness.overallScore,
            totalAssets: assets.length,
            highRiskCount: riskDistribution.critical + riskDistribution.high,
            pqcReadyCount: riskDistribution.pqcReady,
          },
        }),
      });

      setGeneratedSuccess(true);
    } catch (e) {
      console.error("PDF generation failed", e);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <Card className="border-slate-800 bg-slate-900/90 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <FileText className="h-5 w-5 text-cyan-400" />
          Enterprise Quantum Security Assessment Report
        </CardTitle>
        <CardDescription>
          Generate a comprehensive executive PDF briefing complete with cryptographic inventory summaries, vulnerability distributions, Mosca&apos;s Theorem evaluation, and 6-phase PQC roadmaps.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 text-xs">
        {/* Report Preview Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <div className="text-[10px] text-slate-500 uppercase font-semibold">Included Section 1</div>
            <div className="font-semibold text-slate-200 mt-1">Executive Summary & Readiness</div>
            <div className="text-[11px] text-cyan-400 mt-0.5">{readiness.overallScore}/100 Overall Score</div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <div className="text-[10px] text-slate-500 uppercase font-semibold">Included Section 2</div>
            <div className="font-semibold text-slate-200 mt-1">Cryptographic Inventory Table</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{assets.length} total database assets</div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <div className="text-[10px] text-slate-500 uppercase font-semibold">Included Section 3</div>
            <div className="font-semibold text-slate-200 mt-1">6-Phase PQC Migration Roadmap</div>
            <div className="text-[11px] text-purple-400 mt-0.5">FIPS 203 & 204 Targets</div>
          </div>
        </div>

        {generatedSuccess && (
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            PDF Report successfully generated and downloaded.
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-end pt-2">
        <Button
          variant="quantum"
          onClick={handleGeneratePdf}
          disabled={isGenerating}
          className="gap-2 text-xs"
        >
          <Download className="h-4 w-4" />
          {isGenerating ? "Compiling Executive PDF Report..." : "Generate & Download Security Report"}
        </Button>
      </CardFooter>
    </Card>
  );
}
