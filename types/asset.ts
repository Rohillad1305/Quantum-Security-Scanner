export type Criticality = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type Exposure = "INTERNAL" | "DMZ" | "PARTNER" | "PUBLIC";
export type DataSensitivity = "PUBLIC" | "INTERNAL" | "CONFIDENTIAL" | "RESTRICTED";
export type MigrationStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED" | "BLOCKED";
export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface Asset {
  id: string;
  organizationId: string;
  name: string;
  type: string;
  environment: string;
  owner: string;
  criticality: Criticality;
  algorithm: string;
  keySize: number;
  protocol: string;
  exposure: Exposure;
  dataSensitivity: DataSensitivity;
  migrationStatus: MigrationStatus;
  description?: string | null;
  cryptoAgilityScore: number;
  isSimulated: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
  profile?: CryptographicProfile | null;
  riskAssessments?: RiskAssessment[];
}

export interface CryptographicProfile {
  id: string;
  assetId: string;
  isPqcReady: boolean;
  quantumRiskScore: number;
  quantumRiskLevel: RiskLevel;
  reason: string;
  recommendations: string;
  lastScannedAt: Date | string;
}

export interface RiskAssessment {
  id: string;
  assetId: string;
  score: number;
  level: RiskLevel;
  algorithmRiskScore: number;
  criticalityScore: number;
  exposureScore: number;
  dataSensitivityScore: number;
  complexityScore: number;
  explanation: string;
  recommendations: string;
  calculatedAt: Date | string;
}
