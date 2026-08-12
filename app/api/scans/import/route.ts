import { NextRequest, NextResponse } from "next/server";
import { parseAssetConfiguration } from "@/lib/scanner/config-parser";
import { prisma } from "@/lib/db";
import { calculateQuantumRisk } from "@/lib/quantum/risk-engine";
import { handleApiError } from "@/lib/utils/errors";
import { getSession } from "@/lib/session";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const organizationId = formData.get("organizationId") as string | null;

    if (!file || !organizationId) {
      return NextResponse.json(
        { error: "Both 'file' and 'organizationId' are required." },
        { status: 400 }
      );
    }

    const fileContent = await file.text();
    const parsedConfigs = parseAssetConfiguration(fileContent, file.name);

    const createdAssets = [];

    for (const item of parsedConfigs) {
      const asset = await prisma.asset.create({
        data: {
          organizationId,
          ...item,
        },
      });

      const risk = calculateQuantumRisk({
        algorithm: asset.algorithm,
        keySize: asset.keySize,
        criticality: asset.criticality,
        exposure: asset.exposure,
        dataSensitivity: asset.dataSensitivity,
      });

      const isPqc = risk.quantumCategory === "PQC_CANDIDATE";

      await prisma.cryptographicProfile.create({
        data: {
          assetId: asset.id,
          isPqcReady: isPqc,
          quantumRiskScore: risk.totalScore,
          quantumRiskLevel: risk.level,
          reason: risk.explanation,
          recommendations: risk.recommendations,
        },
      });

      await prisma.riskAssessment.create({
        data: {
          assetId: asset.id,
          score: risk.totalScore,
          level: risk.level,
          algorithmRiskScore: risk.algorithmRiskScore,
          criticalityScore: risk.criticalityScore,
          exposureScore: risk.exposureScore,
          dataSensitivityScore: risk.dataSensitivityScore,
          complexityScore: risk.complexityScore,
          explanation: risk.explanation,
          recommendations: risk.recommendations,
        },
      });

      createdAssets.push(asset);
    }

    // Log scan
    const scan = await prisma.scan.create({
      data: {
        organizationId,
        scanType: "FILE_IMPORT",
        status: "COMPLETED",
        findingsSummary: `Imported ${createdAssets.length} assets from file ${file.name}`,
      },
    });

    await prisma.auditLog.create({
      data: {
        organizationId,
        userEmail: session?.email || "system@demo.com",
        action: "CONFIG_IMPORT_COMPLETED",
        entity: "Scan",
        entityId: scan.id,
        metadata: { fileName: file.name, assetCount: createdAssets.length },
      },
    });

    return NextResponse.json({
      success: true,
      importedCount: createdAssets.length,
      summary: {
        id: scan.id,
        organizationId,
        scanType: "FILE_IMPORT",
        status: "COMPLETED",
        scannedAt: scan.createdAt,
        totalAssetsScanned: createdAssets.length,
        highRiskCount: createdAssets.length,
        mediumRiskCount: 0,
        lowRiskCount: 0,
        pqcReadyCount: 0,
        findings: createdAssets.map((a) => ({
          id: a.id,
          name: a.name,
          type: a.type,
          algorithm: a.algorithm,
          keySize: a.keySize,
          criticality: a.criticality,
          quantumRiskScore: 80,
          quantumRiskLevel: "HIGH",
          isPqcReady: false,
          status: "SCANNED",
          recommendations: "Evaluate PQC hybrid upgrade",
        })),
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
