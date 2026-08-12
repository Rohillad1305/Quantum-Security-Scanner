import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { AssetTable } from "@/components/assets/AssetTable";
import { Button } from "@/components/ui/button";
import { Plus, Upload, Radio } from "lucide-react";
import { Asset } from "@/types/asset";

export const dynamic = "force-dynamic";

export default async function AssetsPage() {
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  const assets = await prisma.asset.findMany({
    where: organizationId ? { organizationId } : {},
    include: {
      profile: true,
      riskAssessments: {
        orderBy: { calculatedAt: "desc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cryptographic Asset Inventory"
        description="Comprehensive discovery ledger of organizational public keys, symmetric ciphers, and PKI certificates."
        badge={`${assets.length} Assets Registered`}
      >
        <Link href="/scanner">
          <Button variant="outline" size="sm" className="gap-1.5 text-xs border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/30">
            <Radio className="h-3.5 w-3.5" /> Bulk Scan
          </Button>
        </Link>
        <Link href="/assets/new">
          <Button variant="quantum" size="sm" className="gap-1.5 text-xs shadow-lg shadow-cyan-500/20">
            <Plus className="h-3.5 w-3.5" /> Register Asset
          </Button>
        </Link>
      </PageHeader>

      <AssetTable assets={assets as unknown as Asset[]} />
    </div>
  );
}
