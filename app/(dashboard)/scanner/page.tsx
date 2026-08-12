import React from "react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { ScannerForm } from "@/components/scanner/ScannerForm";
import { Asset } from "@/types/asset";

export const dynamic = "force-dynamic";

export default async function ScannerPage() {
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  const assets = await prisma.asset.findMany({
    where: organizationId ? { organizationId } : {},
    include: { profile: true },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cryptographic Inventory Scanner"
        description="Execute controlled cryptographic audits against inventory endpoints or ingested configuration manifests."
        badge="Zero-Intrusive Discovery"
      />

      <ScannerForm
        organizationId={organizationId}
        assets={assets as unknown as Asset[]}
      />
    </div>
  );
}
