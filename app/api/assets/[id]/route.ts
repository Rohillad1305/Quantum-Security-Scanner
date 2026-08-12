import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { assetSchema } from "@/lib/validations";
import { handleApiError } from "@/lib/utils/errors";
import { calculateQuantumRisk } from "@/lib/quantum/risk-engine";
import { getSession } from "@/lib/session";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const asset = await prisma.asset.findUnique({
      where: { id },
      include: {
        profile: true,
        riskAssessments: { orderBy: { calculatedAt: "desc" } },
        certificates: true,
      },
    });

    if (!asset) {
      return NextResponse.json({ error: "Asset not found" }, { status: 404 });
    }

    return NextResponse.json({ asset });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const validated = assetSchema.parse(body);

    const updated = await prisma.asset.update({
      where: { id },
      data: validated,
    });

    // Recalculate risk profile
    const riskResult = calculateQuantumRisk({
      algorithm: updated.algorithm,
      keySize: updated.keySize,
      criticality: updated.criticality,
      exposure: updated.exposure,
      dataSensitivity: updated.dataSensitivity,
    });

    const isPqc = riskResult.quantumCategory === "PQC_CANDIDATE";

    await prisma.cryptographicProfile.upsert({
      where: { assetId: updated.id },
      update: {
        isPqcReady: isPqc,
        quantumRiskScore: riskResult.totalScore,
        quantumRiskLevel: riskResult.level,
        reason: riskResult.explanation,
        recommendations: riskResult.recommendations,
        lastScannedAt: new Date(),
      },
      create: {
        assetId: updated.id,
        isPqcReady: isPqc,
        quantumRiskScore: riskResult.totalScore,
        quantumRiskLevel: riskResult.level,
        reason: riskResult.explanation,
        recommendations: riskResult.recommendations,
      },
    });

    return NextResponse.json({ asset: updated });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || session.role === "VIEWER") {
      return NextResponse.json({ error: "Unauthorized. Write permissions required." }, { status: 403 });
    }

    const { id } = await params;
    await prisma.asset.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
