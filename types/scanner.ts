import { RiskLevel } from "./asset";

export interface ParsedCertificate {
  subject: string;
  issuer: string;
  validFrom: string;
  validUntil: string;
  algorithm: string;
  keySize: number;
  signatureAlgorithm: string;
  keyUsage?: string;
  serialNumber?: string;
  rawPem?: string;
  isPqcReady: boolean;
  isExpired: boolean;
  daysRemaining: number;
  quantumRiskScore: number;
  quantumRiskLevel: RiskLevel;
  quantumReason: string;
  recommendation: string;
}

export interface ScanResultItem {
  id: string;
  name: string;
  type: string;
  algorithm: string;
  keySize: number;
  criticality: string;
  quantumRiskScore: number;
  quantumRiskLevel: RiskLevel;
  isPqcReady: boolean;
  status: "SCANNED" | "WARNING" | "CRITICAL";
  recommendations: string;
}

export interface ScanSummary {
  id: string;
  organizationId: string;
  scanType: "MANUAL" | "FILE_IMPORT" | "CERTIFICATE";
  status: string;
  scannedAt: Date | string;
  totalAssetsScanned: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  pqcReadyCount: number;
  findings: ScanResultItem[];
}
