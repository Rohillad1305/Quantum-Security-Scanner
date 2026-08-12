import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { assetSchema } from "@/lib/validations";
import { handleApiError } from "@/lib/utils/errors";
import { calculateQuantumRisk } from "@/lib/quantum/risk-engine";
import { getSession } from "@/lib/session";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const orgId = searchParams.get("organizationId");

    const where = orgId ? { organizationId: orgId } : {};

    const assets = await prisma.asset.findMany({
      where,
      include: {
        profile: true,
        riskAssessments: {
          orderBy: { calculatedAt: "desc" },
          take: 1,
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ assets });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const body = await req.json();
    const organizationId = body.organizationId;

    if (!organizationId) {
      return NextResponse.json({ error: "organizationId is required" }, { status: 400 });
    }

    const validated = assetSchema.parse(body);

    const asset = await prisma.asset.create({
      data: {
        organizationId,
        ...validated,
      },
    });

    // Run through deterministic quantum risk engine
    const riskResult = calculateQuantumRisk({
      algorithm: asset.algorithm,
      keySize: asset.keySize,
      criticality: asset.criticality,
      exposure: asset.exposure,
      dataSensitivity: asset.dataSensitivity,
    });

    const isPqc = riskResult.quantumCategory === "PQC_CANDIDATE";

    await prisma.cryptographicProfile.create({
      data: {
        assetId: asset.id,
        isPqcReady: isPqc,
        quantumRiskScore: riskResult.totalScore,
        quantumRiskLevel: riskResult.level,
        reason: riskResult.explanation,
        recommendations: riskResult.recommendations,
      },
    });

    await prisma.riskAssessment.create({
      data: {
        assetId: asset.id,
        score: riskResult.totalScore,
        level: riskResult.level,
        algorithmRiskScore: riskResult.algorithmRiskScore,
        criticalityScore: riskResult.criticalityScore,
        exposureScore: riskResult.exposureScore,
        dataSensitivityScore: riskResult.dataSensitivityScore,
        complexityScore: riskResult.complexityScore,
        explanation: riskResult.explanation,
        recommendations: riskResult.recommendations,
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        organizationId,
        userEmail: session?.email || "system@demo.com",
        action: "ASSET_CREATED",
        entity: "Asset",
        entityId: asset.id,
        metadata: { name: asset.name, algorithm: asset.algorithm, risk: riskResult.level },
      },
    });

    const createdAsset = await prisma.asset.findUnique({
      where: { id: asset.id },
      include: { profile: true },
    });

    return NextResponse.json({ asset: createdAsset }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
