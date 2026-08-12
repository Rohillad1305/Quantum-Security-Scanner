"use client";

import React from "react";
import { CheckCircle2, AlertTriangle, AlertOctagon, ShieldCheck, ArrowRight } from "lucide-react";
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
import { ScanSummary } from "@/types/scanner";

interface ScanResultProps {
  summary: ScanSummary;
}

export function ScanResult({ summary }: ScanResultProps) {
  return (
    <Card className="border-cyan-500/30 bg-slate-900/90 shadow-2xl animate-in fade-in-50 duration-500">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base text-cyan-300 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-cyan-400" />
              Scan Completed — Findings & Risk Summary
            </CardTitle>
            <CardDescription>
              Evaluated {summary.totalAssetsScanned} cryptographic asset(s) against NIST PQC standards
            </CardDescription>
          </div>
          <Badge variant="pqc" className="text-xs">
            {summary.pqcReadyCount} / {summary.totalAssetsScanned} PQC Ready
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Quick stat cards */}
        <div className="grid grid-cols-4 gap-3 text-center">
          <div className="rounded-lg border border-red-500/30 bg-red-950/20 p-2.5">
            <div className="text-[10px] text-red-400 font-semibold uppercase">High / Critical</div>
            <div className="text-xl font-bold text-red-400 mt-0.5">{summary.highRiskCount}</div>
          </div>

          <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-2.5">
            <div className="text-[10px] text-amber-400 font-semibold uppercase">Medium Risk</div>
            <div className="text-xl font-bold text-amber-400 mt-0.5">{summary.mediumRiskCount}</div>
          </div>

          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-2.5">
            <div className="text-[10px] text-emerald-400 font-semibold uppercase">Low Risk</div>
            <div className="text-xl font-bold text-emerald-400 mt-0.5">{summary.lowRiskCount}</div>
          </div>

          <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-2.5">
            <div className="text-[10px] text-cyan-400 font-semibold uppercase">PQC Candidates</div>
            <div className="text-xl font-bold text-cyan-400 mt-0.5">{summary.pqcReadyCount}</div>
          </div>
        </div>

        {/* Detailed Findings Table */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Algorithm</TableHead>
              <TableHead>Quantum Risk</TableHead>
              <TableHead>Recommendation</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {summary.findings.map((item) => {
              const riskBadgeVariant = item.isPqcReady
                ? "pqc"
                : item.quantumRiskLevel === "CRITICAL"
                ? "critical"
                : item.quantumRiskLevel === "HIGH"
                ? "high"
                : item.quantumRiskLevel === "MEDIUM"
                ? "medium"
                : "low";

              return (
                <TableRow key={item.id}>
                  <TableCell className="font-semibold text-slate-100 text-xs">
                    {item.name}
                  </TableCell>
                  <TableCell className="text-xs text-slate-400">{item.type}</TableCell>
                  <TableCell className="font-mono text-xs text-slate-200">
                    {item.algorithm} ({item.keySize}-bit)
                  </TableCell>
                  <TableCell>
                    <Badge variant={riskBadgeVariant} className="text-[10px] uppercase">
                      {item.isPqcReady ? "PQC Ready" : `${item.quantumRiskScore}/100 - ${item.quantumRiskLevel}`}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-slate-300 max-w-xs truncate">
                    {item.recommendations}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
