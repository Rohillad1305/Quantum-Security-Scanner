import React from "react";
import { prisma } from "@/lib/db";
import { AssetForm } from "@/components/assets/AssetForm";

export const dynamic = "force-dynamic";

export default async function NewAssetPage() {
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  return (
    <div className="py-4">
      <AssetForm organizationId={organizationId} />
    </div>
  );
}
