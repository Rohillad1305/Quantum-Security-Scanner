import { RiskLevel } from "./asset";

export interface RiskScoreBreakdown {
  algorithmRiskScore: number;    // 0 - 40
  criticalityScore: number;      // 0 - 20
  exposureScore: number;         // 0 - 15
  dataSensitivityScore: number;  // 0 - 15
  complexityScore: number;       // 0 - 10
  totalScore: number;            // 0 - 100
  level: RiskLevel;
  explanation: string;
  recommendations: string;
  quantumCategory: "PUBLIC_KEY" | "SYMMETRIC" | "HASH" | "PQC_CANDIDATE";
}

export interface RiskDistribution {
  critical: number;
  high: number;
  medium: number;
  low: number;
  pqcReady: number;
  total: number;
}

export interface QuantumReadinessResult {
  overallScore: number;         // 0 - 100
  pqcAdoptionScore: number;     // 0 - 100
  cryptoAgilityScore: number;   // 0 - 100
  migrationProgressScore: number;// 0 - 100
  riskMitigationScore: number;  // 0 - 100
  inventoryCompleteness: number;// 0 - 100
  totalAssets: number;
  highRiskCount: number;
  pqcReadyCount: number;
  completedMigrationsCount: number;
}

export interface AlgorithmVulnerabilityInfo {
  name: string;
  type: "PUBLIC_KEY" | "SYMMETRIC" | "HASH" | "PQC";
  threatShor: "VULNERABLE" | "SAFE" | "NOT_APPLICABLE";
  threatGrover: "IMPACTED_KEY_HALVING" | "NEGLIGIBLE" | "SAFE";
  status: "DEPRECATED_QUANTUM" | "ACCEPTABLE_QUANTUM_MARGIN" | "QUANTUM_RESISTANT_CANDIDATE";
  nistStandard?: string;
  replacementSuggestion: string;
}
