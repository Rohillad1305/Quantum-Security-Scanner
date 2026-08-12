import { describe, it, expect } from "vitest";
import { calculateQuantumReadiness, calculateCryptoAgilityBreakdown } from "../lib/quantum/readiness-score";
import { Asset } from "../types/asset";

describe("Dynamic Quantum Readiness & Crypto-Agility Calculator", () => {
  const sampleBaselineAssets: Asset[] = [
    {
      id: "1",
      organizationId: "org-1",
      name: "Web Server",
      type: "Web Server",
      environment: "Production",
      owner: "SecOps",
      criticality: "CRITICAL",
      algorithm: "RSA-2048",
      keySize: 2048,
      protocol: "TLS 1.3",
      exposure: "PUBLIC",
      dataSensitivity: "CONFIDENTIAL",
      migrationStatus: "NOT_STARTED",
      cryptoAgilityScore: 40,
      isSimulated: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      profile: {
        id: "p1",
        assetId: "1",
        isPqcReady: false,
        quantumRiskScore: 82,
        quantumRiskLevel: "CRITICAL",
        reason: "RSA vulnerable to Shor's",
        recommendations: "Upgrade to ML-KEM-768",
        lastScannedAt: new Date(),
      },
    },
    {
      id: "2",
      organizationId: "org-1",
      name: "VPN Gateway",
      type: "VPN Gateway",
      environment: "Production",
      owner: "SecOps",
      criticality: "CRITICAL",
      algorithm: "ECC P-256",
      keySize: 256,
      protocol: "IPsec",
      exposure: "PUBLIC",
      dataSensitivity: "RESTRICTED",
      migrationStatus: "NOT_STARTED",
      cryptoAgilityScore: 45,
      isSimulated: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      profile: {
        id: "p2",
        assetId: "2",
        isPqcReady: false,
        quantumRiskScore: 85,
        quantumRiskLevel: "CRITICAL",
        reason: "ECC vulnerable to Shor's",
        recommendations: "Upgrade to Hybrid TLS",
        lastScannedAt: new Date(),
      },
    },
    {
      id: "3",
      organizationId: "org-1",
      name: "Database",
      type: "Database",
      environment: "Production",
      owner: "Data Team",
      criticality: "HIGH",
      algorithm: "AES-256",
      keySize: 256,
      protocol: "TLS 1.3",
      exposure: "INTERNAL",
      dataSensitivity: "RESTRICTED",
      migrationStatus: "NOT_STARTED",
      cryptoAgilityScore: 65,
      isSimulated: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      profile: {
        id: "p3",
        assetId: "3",
        isPqcReady: false,
        quantumRiskScore: 28,
        quantumRiskLevel: "MEDIUM",
        reason: "AES-256 Grover safe",
        recommendations: "Maintain AES-256",
        lastScannedAt: new Date(),
      },
    },
    {
      id: "4",
      organizationId: "org-1",
      name: "PQC Staging Testbed",
      type: "Web Server",
      environment: "Staging",
      owner: "R&D",
      criticality: "LOW",
      algorithm: "ML-KEM-768",
      keySize: 768,
      protocol: "TLS 1.3",
      exposure: "INTERNAL",
      dataSensitivity: "INTERNAL",
      migrationStatus: "COMPLETED",
      cryptoAgilityScore: 90,
      isSimulated: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      profile: {
        id: "p4",
        assetId: "4",
        isPqcReady: true,
        quantumRiskScore: 10,
        quantumRiskLevel: "LOW",
        reason: "Standardized PQC",
        recommendations: "Maintain configuration",
        lastScannedAt: new Date(),
      },
    },
  ];

  it("should calculate realistic baseline quantum readiness dynamically", () => {
    const result = calculateQuantumReadiness({
      assets: sampleBaselineAssets,
      totalTasks: 8,
      completedTasks: 2,
    });

    expect(result.totalAssets).toBe(4);
    expect(result.highRiskCount).toBe(2);
    expect(result.pqcReadyCount).toBe(1);
    expect(result.pqcAdoptionScore).toBe(25); // 1 out of 4
    expect(result.overallScore).toBeGreaterThanOrEqual(30);
    expect(result.overallScore).toBeLessThan(70);
  });

  it("should increase readiness score when vulnerable assets are upgraded to PQC", () => {
    const baseline = calculateQuantumReadiness({
      assets: sampleBaselineAssets,
      totalTasks: 8,
      completedTasks: 2,
    });

    const modernizedAssets: Asset[] = sampleBaselineAssets.map((a) => {
      if (a.id === "1" || a.id === "2") {
        return {
          ...a,
          algorithm: "ML-KEM-768",
          migrationStatus: "COMPLETED",
          cryptoAgilityScore: 85,
          profile: {
            ...a.profile!,
            isPqcReady: true,
            quantumRiskScore: 12,
            quantumRiskLevel: "LOW",
          },
        };
      }
      return a;
    });

    const upgraded = calculateQuantumReadiness({
      assets: modernizedAssets,
      totalTasks: 8,
      completedTasks: 6,
    });

    expect(upgraded.overallScore).toBeGreaterThan(baseline.overallScore);
    expect(upgraded.pqcAdoptionScore).toBe(75); // 3 out of 4
    expect(upgraded.highRiskCount).toBe(0);
  });

  it("should calculate crypto-agility metrics and identify weaknesses", () => {
    const agility = calculateCryptoAgilityBreakdown(sampleBaselineAssets);

    expect(agility.overallScore).toBeGreaterThan(0);
    expect(agility.weaknesses.length).toBeGreaterThan(0);
    expect(agility.recommendations.length).toBeGreaterThan(0);
  });
});
