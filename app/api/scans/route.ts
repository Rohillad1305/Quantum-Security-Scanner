import { NextRequest, NextResponse } from "next/server";
import { runManualAssetScan } from "@/lib/scanner/scanner";
import { handleApiError } from "@/lib/utils/errors";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const organizationId = searchParams.get("organizationId");

    const where = organizationId ? { organizationId } : {};

    const scans = await prisma.scan.findMany({
      where,
      include: { asset: true },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return NextResponse.json({ scans });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const body = await req.json();
    const { organizationId, assetId } = body;

    if (!organizationId) {
      return NextResponse.json({ error: "organizationId is required" }, { status: 400 });
    }

    const summary = await runManualAssetScan(organizationId, assetId);

    // Audit log
    await prisma.auditLog.create({
      data: {
        organizationId,
        userEmail: session?.email || "system@demo.com",
        action: "CRYPTOGRAPHIC_SCAN_EXECUTED",
        entity: "Scan",
        entityId: summary.id,
        metadata: {
          scannedCount: summary.totalAssetsScanned,
          highRiskCount: summary.highRiskCount,
        },
      },
    });

    return NextResponse.json({ summary });
  } catch (error) {
    return handleApiError(error);
  }
}
