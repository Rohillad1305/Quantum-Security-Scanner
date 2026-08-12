import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { AssetForm } from "@/components/assets/AssetForm";
import { Asset } from "@/types/asset";

export const dynamic = "force-dynamic";

export default async function EditAssetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const asset = await prisma.asset.findUnique({
    where: { id },
  });

  if (!asset) {
    notFound();
  }

  return (
    <div className="py-4">
      <AssetForm initialData={asset as unknown as Asset} organizationId={asset.organizationId} />
    </div>
  );
}
