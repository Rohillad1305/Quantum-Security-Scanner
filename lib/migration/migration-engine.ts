import { prisma } from "../db";
import { calculateQuantumRisk } from "../quantum/risk-engine";
import { calculateQuantumReadiness } from "../quantum/readiness-score";
import { getRecommendationForAsset } from "../quantum/pqc-recommendations";

export interface MigrationSimulationResult {
  migratedCount: number;
  remainingVulnerableCount: number;
  previousReadinessScore: number;
  newReadinessScore: number;
  migratedAssetNames: string[];
}

export async function runMigrationSimulation(organizationId: string): Promise<MigrationSimulationResult> {
  // 1. Fetch current assets & tasks to calculate previous score
  const currentAssets = await prisma.asset.findMany({
    where: { organizationId },
    include: { profile: true },
  });

  const totalTasks = await prisma.migrationTask.count({
    where: { migrationPlan: { organizationId } },
  });

  const initialCompletedTasks = await prisma.migrationTask.count({
    where: { migrationPlan: { organizationId }, status: "COMPLETED" },
  });

  const previousReadiness = calculateQuantumReadiness({
    assets: currentAssets,
    totalTasks,
    completedTasks: initialCompletedTasks,
  });

  // 2. Identify vulnerable public-key assets needing migration
  const vulnerableAssets = currentAssets.filter((asset) => {
    const isPqc =
      asset.profile?.isPqcReady ||
      asset.algorithm.includes("ML-KEM") ||
      asset.algorithm.includes("ML-DSA") ||
      asset.algorithm.includes("SLH-DSA") ||
      asset.algorithm.includes("Hybrid");
    return !isPqc && asset.migrationStatus !== "COMPLETED";
  });

  // Migrate top vulnerable assets (up to 12 at a time for realistic progression)
  const targetBatch = vulnerableAssets.slice(0, 12);
  const migratedNames: string[] = [];

  for (const asset of targetBatch) {
    const rec = getRecommendationForAsset(asset);
    migratedNames.push(asset.name);

    // Update the asset in the database to its post-quantum / hybrid state
    const newAlgorithm = rec.recommendedAlgorithm;
    const newKeySize = newAlgorithm.includes("1024") ? 1024 : newAlgorithm.includes("768") ? 768 : 65;

    await prisma.asset.update({
      where: { id: asset.id },
      data: {
        algorithm: newAlgorithm,
        keySize: newKeySize,
        migrationStatus: "COMPLETED",
        cryptoAgilityScore: Math.min(100, asset.cryptoAgilityScore + 25),
        isSimulated: true,
      },
    });

    // Recalculate and update cryptographic profile
    const newRisk = calculateQuantumRisk({
      algorithm: newAlgorithm,
      keySize: newKeySize,
      criticality: asset.criticality,
      exposure: asset.exposure,
      dataSensitivity: asset.dataSensitivity,
      migrationComplexity: "LOW",
    });

    await prisma.cryptographicProfile.upsert({
      where: { assetId: asset.id },
      update: {
        isPqcReady: true,
        quantumRiskScore: newRisk.totalScore,
        quantumRiskLevel: newRisk.level,
        reason: newRisk.explanation,
        recommendations: newRisk.recommendations,
        lastScannedAt: new Date(),
      },
      create: {
        assetId: asset.id,
        isPqcReady: true,
        quantumRiskScore: newRisk.totalScore,
        quantumRiskLevel: newRisk.level,
        reason: newRisk.explanation,
        recommendations: newRisk.recommendations,
      },
    });

    // Complete associated migration task if one exists
    await prisma.migrationTask.updateMany({
      where: { assetId: asset.id },
      data: { status: "COMPLETED" },
    });
  }

  // Complete Phase 1 and Phase 2 discovery/assessment tasks as well
  await prisma.migrationTask.updateMany({
    where: {
      migrationPlan: { organizationId },
      phase: { in: ["Phase 1 - Discovery & Inventory", "Phase 2 - Risk Assessment", "Phase 3 - High-Priority Pilots"] },
    },
    data: { status: "COMPLETED" },
  });

  // 3. Fetch fresh assets from database to calculate real dynamic score
  const updatedAssets = await prisma.asset.findMany({
    where: { organizationId },
    include: { profile: true },
  });

  const newCompletedTasks = await prisma.migrationTask.count({
    where: { migrationPlan: { organizationId }, status: "COMPLETED" },
  });

  const newReadiness = calculateQuantumReadiness({
    assets: updatedAssets,
    totalTasks,
    completedTasks: newCompletedTasks,
  });

  // Create audit log
  await prisma.auditLog.create({
    data: {
      organizationId,
      action: "MIGRATION_SIMULATION_EXECUTED",
      entity: "MigrationPlan",
      metadata: {
        migratedCount: targetBatch.length,
        previousReadiness: previousReadiness.overallScore,
        newReadiness: newReadiness.overallScore,
        migratedAssets: migratedNames,
      },
    },
  });

  return {
    migratedCount: targetBatch.length,
    remainingVulnerableCount: vulnerableAssets.length - targetBatch.length,
    previousReadinessScore: previousReadiness.overallScore,
    newReadinessScore: newReadiness.overallScore,
    migratedAssetNames: migratedNames,
  };
}

export async function resetMigrationSimulation(organizationId: string): Promise<{ success: boolean }> {
  // Re-seed demo baseline assets for this organization
  const simulatedAssets = await prisma.asset.findMany({
    where: { organizationId, isSimulated: true },
  });

  for (const asset of simulatedAssets) {
    let originalAlgo = "RSA-2048";
    let originalKeySize = 2048;

    if (asset.type === "VPN Gateway") {
      originalAlgo = "ECC P-256";
      originalKeySize = 256;
    } else if (asset.type === "API Gateway") {
      originalAlgo = "ECDSA P-256";
      originalKeySize = 256;
    } else if (asset.type === "Authentication Server") {
      originalAlgo = "RSA-2048";
      originalKeySize = 2048;
    }

    await prisma.asset.update({
      where: { id: asset.id },
      data: {
        algorithm: originalAlgo,
        keySize: originalKeySize,
        migrationStatus: "NOT_STARTED",
        cryptoAgilityScore: 45,
        isSimulated: false,
      },
    });

    const originalRisk = calculateQuantumRisk({
      algorithm: originalAlgo,
      keySize: originalKeySize,
      criticality: asset.criticality,
      exposure: asset.exposure,
      dataSensitivity: asset.dataSensitivity,
    });

    await prisma.cryptographicProfile.update({
      where: { assetId: asset.id },
      data: {
        isPqcReady: false,
        quantumRiskScore: originalRisk.totalScore,
        quantumRiskLevel: originalRisk.level,
        reason: originalRisk.explanation,
        recommendations: originalRisk.recommendations,
      },
    });
  }

  // Reset migration tasks to NOT_STARTED (except Phase 1 inventory tasks)
  await prisma.migrationTask.updateMany({
    where: {
      migrationPlan: { organizationId },
      phase: { not: "Phase 1 - Discovery & Inventory" },
    },
    data: { status: "NOT_STARTED" },
  });

  await prisma.auditLog.create({
    data: {
      organizationId,
      action: "MIGRATION_SIMULATION_RESET",
      entity: "MigrationPlan",
      metadata: { resetAssetsCount: simulatedAssets.length },
    },
  });

  return { success: true };
}
