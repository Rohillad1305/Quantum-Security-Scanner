import { prisma } from "../db";
import { calculateQuantumRisk } from "../quantum/risk-engine";
import { ScanSummary, ScanResultItem } from "@/types/scanner";

export async function runManualAssetScan(
  organizationId: string,
  assetId?: string | null
): Promise<ScanSummary> {
  const whereClause = assetId
    ? { id: assetId, organizationId }
    : { organizationId };

  const assets = await prisma.asset.findMany({
    where: whereClause,
    include: { profile: true },
  });

  if (assets.length === 0) {
    throw new Error("No assets found for scanning in this organization.");
  }

  const findings: ScanResultItem[] = [];
  let highRiskCount = 0;
  let mediumRiskCount = 0;
  let lowRiskCount = 0;
  let pqcReadyCount = 0;

  for (const asset of assets) {
    const riskResult = calculateQuantumRisk({
      algorithm: asset.algorithm,
      keySize: asset.keySize,
      criticality: asset.criticality,
      exposure: asset.exposure,
      dataSensitivity: asset.dataSensitivity,
    });

    const isPqc = riskResult.quantumCategory === "PQC_CANDIDATE";
    if (isPqc) pqcReadyCount++;
    if (riskResult.level === "CRITICAL" || riskResult.level === "HIGH") highRiskCount++;
    else if (riskResult.level === "MEDIUM") mediumRiskCount++;
    else lowRiskCount++;

    // Upsert Cryptographic Profile
    await prisma.cryptographicProfile.upsert({
      where: { assetId: asset.id },
      update: {
        isPqcReady: isPqc,
        quantumRiskScore: riskResult.totalScore,
        quantumRiskLevel: riskResult.level,
        reason: riskResult.explanation,
        recommendations: riskResult.recommendations,
        lastScannedAt: new Date(),
      },
      create: {
        assetId: asset.id,
        isPqcReady: isPqc,
        quantumRiskScore: riskResult.totalScore,
        quantumRiskLevel: riskResult.level,
        reason: riskResult.explanation,
        recommendations: riskResult.recommendations,
        lastScannedAt: new Date(),
      },
    });

    // Create a new RiskAssessment record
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

    findings.push({
      id: asset.id,
      name: asset.name,
      type: asset.type,
      algorithm: asset.algorithm,
      keySize: asset.keySize,
      criticality: asset.criticality,
      quantumRiskScore: riskResult.totalScore,
      quantumRiskLevel: riskResult.level,
      isPqcReady: isPqc,
      status: riskResult.level === "CRITICAL" ? "CRITICAL" : riskResult.level === "HIGH" ? "WARNING" : "SCANNED",
      recommendations: riskResult.recommendations,
    });
  }

  // Create Scan record in DB
  const scanRecord = await prisma.scan.create({
    data: {
      organizationId,
      assetId: assetId || undefined,
      scanType: "MANUAL",
      status: "COMPLETED",
      findingsSummary: JSON.stringify({
        totalScanned: assets.length,
        highRiskCount,
        mediumRiskCount,
        lowRiskCount,
        pqcReadyCount,
      }),
    },
  });

  return {
    id: scanRecord.id,
    organizationId,
    scanType: "MANUAL",
    status: "COMPLETED",
    scannedAt: scanRecord.createdAt,
    totalAssetsScanned: assets.length,
    highRiskCount,
    mediumRiskCount,
    lowRiskCount,
    pqcReadyCount,
    findings,
  };
}
