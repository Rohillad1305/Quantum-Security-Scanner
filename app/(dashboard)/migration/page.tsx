import React from "react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { MigrationPlan } from "@/components/migration/MigrationPlan";
import { MigrationRoadmap } from "@/components/migration/MigrationRoadmap";
import { SimulationRunner } from "@/components/migration/SimulationRunner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Asset } from "@/types/asset";
import { MigrationTask } from "@/types/migration";

export const dynamic = "force-dynamic";

export default async function MigrationPage() {
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  const assets = await prisma.asset.findMany({
    where: organizationId ? { organizationId } : {},
    include: { profile: true },
    orderBy: { criticality: "desc" },
  });

  const tasks = await prisma.migrationTask.findMany({
    where: organizationId ? { migrationPlan: { organizationId } } : {},
    orderBy: { phase: "asc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Post-Quantum Migration Advisor & Roadmap"
        description="Prioritized remediation strategies and multi-phase roadmap for deploying NIST FIPS 203 / 204 PQC standards across infrastructure."
        badge="NIST FIPS 203 / 204 Aligned"
      />

      {/* Dynamic Database-Driven Simulation Engine */}
      <SimulationRunner organizationId={organizationId} />

      {/* Tabs for Prioritized Recommendations vs 6-Phase Roadmap */}
      <Tabs defaultValue="recommendations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="recommendations">
            Prioritized Asset Recommendations (P1-P4)
          </TabsTrigger>
          <TabsTrigger value="roadmap">
            6-Phase Enterprise Transition Roadmap ({tasks.length} Tasks)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations">
          <MigrationPlan assets={assets as unknown as Asset[]} />
        </TabsContent>

        <TabsContent value="roadmap">
          <MigrationRoadmap tasks={tasks as unknown as MigrationTask[]} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
