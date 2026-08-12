import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { ReadinessScore } from "@/components/dashboard/ReadinessScore";
import { CryptoAgilityScore } from "@/components/dashboard/CryptoAgilityScore";
import { RiskOverview } from "@/components/dashboard/RiskOverview";
import { AlgorithmChart } from "@/components/dashboard/AlgorithmChart";
import { MigrationProgress } from "@/components/dashboard/MigrationProgress";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { Button } from "@/components/ui/button";
import { calculateQuantumReadiness, calculateCryptoAgilityBreakdown } from "@/lib/quantum/readiness-score";
import { Radio, Cpu, TrendingUp, Sparkles, Server } from "lucide-react";
import { Asset } from "@/types/asset";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  // Fetch organization
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  // Fetch real assets from database
  const assets = await prisma.asset.findMany({
    where: organizationId ? { organizationId } : {},
    include: { profile: true },
    orderBy: { createdAt: "desc" },
  });

  // Fetch real migration tasks
  const tasks = await prisma.migrationTask.findMany({
    where: organizationId ? { migrationPlan: { organizationId } } : {},
    orderBy: { phase: "asc" },
  });

  // Fetch recent audit logs
  const logs = await prisma.auditLog.findMany({
    where: organizationId ? { organizationId } : {},
    orderBy: { timestamp: "desc" },
    take: 6,
  });

  const completedTasks = tasks.filter((t: { status: string }) => t.status === "COMPLETED").length;

  // Calculate dynamic Quantum Readiness Score from actual PostgreSQL database data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const readiness = calculateQuantumReadiness({
    assets: assets as unknown as Asset[],
    totalTasks: tasks.length,
    completedTasks,
  });

  // Calculate dynamic Crypto-Agility Score from actual database data
  const cryptoAgility = calculateCryptoAgilityBreakdown(assets as unknown as Asset[]);

  // Compute Risk Distribution
  let criticalCount = 0;
  let highCount = 0;
  let mediumCount = 0;
  let lowCount = 0;
  let pqcReadyCount = 0;

  for (const asset of assets) {
    const isPqc =
      asset.profile?.isPqcReady ||
      asset.algorithm.includes("ML-") ||
      asset.algorithm.includes("SLH-") ||
      asset.algorithm.includes("Hybrid");

    if (isPqc) pqcReadyCount++;
    else if (asset.profile?.quantumRiskLevel === "CRITICAL") criticalCount++;
    else if (asset.profile?.quantumRiskLevel === "HIGH") highCount++;
    else if (asset.profile?.quantumRiskLevel === "MEDIUM") mediumCount++;
    else lowCount++;
  }

  const riskDistribution = {
    critical: criticalCount,
    high: highCount,
    medium: mediumCount,
    low: lowCount,
    pqcReady: pqcReadyCount,
    total: assets.length,
  };

  const migrationProgressPercentage =
    tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Page Header with Quick Actions */}
      <PageHeader
        title="Quantum Security & Readiness Posture"
        description="Continuous cryptographic posture monitoring, deterministic risk exposure analysis, and post-quantum migration tracking."
        badge={org?.complianceFramework || "NIST PQC Standards Active"}
      >
        <Link href="/scanner">
          <Button variant="outline" size="sm" className="gap-1.5 text-xs border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/30">
            <Radio className="h-3.5 w-3.5" /> Run Scanner
          </Button>
        </Link>
        <Link href="/threat-simulator">
          <Button variant="outline" size="sm" className="gap-1.5 text-xs border-blue-500/40 text-blue-300 hover:bg-blue-950/30">
            <Cpu className="h-3.5 w-3.5" /> Threat Model
          </Button>
        </Link>
        <Link href="/migration">
          <Button variant="quantum" size="sm" className="gap-1.5 text-xs shadow-lg shadow-cyan-500/20">
            <TrendingUp className="h-3.5 w-3.5" /> Migration Advisor
          </Button>
        </Link>
      </PageHeader>

      {/* Main Dynamic Score Gauges: Readiness & Crypto-Agility */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <ReadinessScore readiness={readiness} />
        </div>
        <div className="lg:col-span-5">
          <CryptoAgilityScore agility={cryptoAgility} />
        </div>
      </div>

      {/* Database Risk Overview Metric Cards */}
      <RiskOverview
        distribution={riskDistribution}
        migrationProgressPercentage={migrationProgressPercentage}
      />

      {/* Cryptographic Algorithm Distribution Charts */}
      <AlgorithmChart assets={assets as unknown as Asset[]} />

      {/* Migration Roadmap Progress & Recent Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <MigrationProgress tasks={tasks} />
        </div>
        <div className="lg:col-span-5">
          <RecentActivity logs={logs} />
        </div>
      </div>
    </div>
  );
}
