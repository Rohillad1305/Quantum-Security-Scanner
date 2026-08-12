import { Asset, CryptographicProfile } from "@/types/asset";
import { QuantumReadinessResult } from "@/types/risk";
import { ALGORITHM_TAXONOMY } from "../constants";

export interface ReadinessCalculationInput {
  assets: (Asset & { profile?: CryptographicProfile | null })[];
  totalTasks?: number;
  completedTasks?: number;
}

export function calculateQuantumReadiness(
  input: ReadinessCalculationInput
): QuantumReadinessResult {
  const { assets, totalTasks = 0, completedTasks = 0 } = input;

  if (!assets || assets.length === 0) {
    return {
      overallScore: 0,
      pqcAdoptionScore: 0,
      cryptoAgilityScore: 0,
      migrationProgressScore: 0,
      riskMitigationScore: 0,
      inventoryCompleteness: 0,
      totalAssets: 0,
      highRiskCount: 0,
      pqcReadyCount: 0,
      completedMigrationsCount: 0,
    };
  }

  const totalAssets = assets.length;
  let pqcReadyCount = 0;
  let highRiskCount = 0;
  let totalAgilityScore = 0;
  let completedMigrationsCount = 0;
  let totalRiskScoreSum = 0;
  let documentedInventoryFields = 0;

  for (const asset of assets) {
    // 1. Check PQC Ready
    const algoUpper = asset.algorithm.toUpperCase();
    const isPqc =
      asset.profile?.isPqcReady ||
      algoUpper.includes("ML-KEM") ||
      algoUpper.includes("ML-DSA") ||
      algoUpper.includes("SLH-DSA") ||
      algoUpper.includes("HYBRID") ||
      algoUpper.includes("KYBER") ||
      algoUpper.includes("DILITHIUM");

    if (isPqc) {
      pqcReadyCount++;
    }

    // 2. Risk Evaluation
    const riskScore = asset.profile?.quantumRiskScore ?? 50;
    totalRiskScoreSum += riskScore;

    if (
      asset.profile?.quantumRiskLevel === "HIGH" ||
      asset.profile?.quantumRiskLevel === "CRITICAL" ||
      riskScore >= 50
    ) {
      highRiskCount++;
    }

    // 3. Crypto-Agility
    totalAgilityScore += asset.cryptoAgilityScore ?? 50;

    // 4. Migration Status
    if (asset.migrationStatus === "COMPLETED") {
      completedMigrationsCount++;
    }

    // 5. Inventory completeness (checking key fields populated)
    let completeness = 0;
    if (asset.name) completeness += 20;
    if (asset.type) completeness += 20;
    if (asset.owner) completeness += 20;
    if (asset.protocol) completeness += 20;
    if (asset.keySize > 0) completeness += 20;
    documentedInventoryFields += completeness;
  }

  // 1. PQC Adoption Component (0 - 100)
  const pqcAdoptionScore = Math.min(100, Math.round((pqcReadyCount / totalAssets) * 100));

  // 2. Crypto-Agility Component (0 - 100)
  const cryptoAgilityScore = Math.min(
    100,
    Math.round(totalAgilityScore / totalAssets)
  );

  // 3. Migration Progress Component (0 - 100)
  let migrationProgressScore = 0;
  if (totalTasks > 0) {
    migrationProgressScore = Math.min(100, Math.round((completedTasks / totalTasks) * 100));
  } else {
    migrationProgressScore = Math.min(
      100,
      Math.round((completedMigrationsCount / totalAssets) * 100)
    );
  }

  // 4. Risk Mitigation Component (0 - 100) -> Inverted average quantum risk
  const avgRisk = totalRiskScoreSum / totalAssets;
  const riskMitigationScore = Math.max(0, Math.min(100, Math.round(100 - avgRisk)));

  // 5. Inventory Completeness Component (0 - 100)
  const inventoryCompleteness = Math.min(
    100,
    Math.round(documentedInventoryFields / totalAssets)
  );

  // Overall Weighted Score:
  // PQC Adoption: 30%
  // Risk Mitigation: 25%
  // Crypto-Agility: 20%
  // Migration Progress: 15%
  // Inventory Completeness: 10%
  const weightedScore =
    pqcAdoptionScore * 0.30 +
    riskMitigationScore * 0.25 +
    cryptoAgilityScore * 0.20 +
    migrationProgressScore * 0.15 +
    inventoryCompleteness * 0.10;

  const overallScore = Math.max(0, Math.min(100, Math.round(weightedScore)));

  return {
    overallScore,
    pqcAdoptionScore,
    cryptoAgilityScore,
    migrationProgressScore,
    riskMitigationScore,
    inventoryCompleteness,
    totalAssets,
    highRiskCount,
    pqcReadyCount,
    completedMigrationsCount,
  };
}

export function calculateCryptoAgilityBreakdown(assets: Asset[]): {
  overallScore: number;
  hardcodedAlgorithmsPercentage: number;
  centralizedPolicyCompliance: number;
  keyRotationMaturity: number;
  abstractionLayerSupport: number;
  weaknesses: string[];
  recommendations: string[];
} {
  if (!assets || assets.length === 0) {
    return {
      overallScore: 0,
      hardcodedAlgorithmsPercentage: 0,
      centralizedPolicyCompliance: 0,
      keyRotationMaturity: 0,
      abstractionLayerSupport: 0,
      weaknesses: ["No asset data available for crypto-agility evaluation."],
      recommendations: ["Register cryptographic assets to begin agility scoring."],
    };
  }

  let hardcodedCount = 0;
  let legacyProtocolsCount = 0;
  let lowAgilityAssets = 0;

  for (const asset of assets) {
    if (asset.cryptoAgilityScore < 50) lowAgilityAssets++;
    if (asset.protocol?.toLowerCase().includes("1.0") || asset.protocol?.toLowerCase().includes("1.1")) {
      legacyProtocolsCount++;
    }
    if (asset.type === "IoT Gateway" || asset.type === "Payment Terminal" || asset.type === "Database") {
      hardcodedCount++;
    }
  }

  const hardcodedAlgorithmsPercentage = Math.round((hardcodedCount / assets.length) * 100);
  const centralizedPolicyCompliance = Math.max(20, Math.round(100 - (legacyProtocolsCount / assets.length) * 100));
  const keyRotationMaturity = Math.max(30, Math.round(100 - (lowAgilityAssets / assets.length) * 60));
  const abstractionLayerSupport = Math.max(25, Math.round(85 - hardcodedAlgorithmsPercentage * 0.6));

  const overallScore = Math.round(
    centralizedPolicyCompliance * 0.35 +
      keyRotationMaturity * 0.35 +
      abstractionLayerSupport * 0.3
  );

  const weaknesses: string[] = [];
  const recommendations: string[] = [];

  if (hardcodedAlgorithmsPercentage > 30) {
    weaknesses.push(`Hardcoded cryptographic configurations detected in ${hardcodedAlgorithmsPercentage}% of assets.`);
    recommendations.push("Decouple cipher suites from application code using dynamic cryptographic configuration profiles.");
  }
  if (centralizedPolicyCompliance < 80) {
    weaknesses.push("Inconsistent cryptographic policy enforcement across legacy protocol endpoints.");
    recommendations.push("Enforce organization-wide TLS 1.3 / PQC-ready ciphers via centralized API gateways.");
  }
  if (keyRotationMaturity < 70) {
    weaknesses.push("Automated certificate & key lifecycle management not fully integrated across internal services.");
    recommendations.push("Deploy automated ACME / short-lived certificate automation for continuous key turnover.");
  }

  if (weaknesses.length === 0) {
    weaknesses.push("Minor legacy dependencies in non-production environments.");
    recommendations.push("Maintain automated crypto-agility monitoring across CI/CD deployment pipelines.");
  }

  return {
    overallScore,
    hardcodedAlgorithmsPercentage,
    centralizedPolicyCompliance,
    keyRotationMaturity,
    abstractionLayerSupport,
    weaknesses,
    recommendations,
  };
}
