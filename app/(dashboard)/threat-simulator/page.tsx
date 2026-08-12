import React from "react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { EducationalThreatModel } from "@/components/threat/EducationalThreatModel";
import { Asset } from "@/types/asset";

export const dynamic = "force-dynamic";

export default async function ThreatSimulatorPage() {
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  const assets = await prisma.asset.findMany({
    where: organizationId ? { organizationId } : {},
    include: { profile: true },
    orderBy: { criticality: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Educational Quantum Threat-Model Simulation"
        description="Pedagogical modeling of theoretical quantum computing impacts (Shor's & Grover's algorithms) on organizational cryptographic assets."
        badge="Pedagogical Simulation Only"
      />

      <EducationalThreatModel assets={assets as unknown as Asset[]} />
    </div>
  );
}
