import { describe, it, expect } from "vitest";
import { calculateQuantumRisk } from "../lib/quantum/risk-engine";

describe("Deterministic Quantum Risk Engine", () => {
  it("should calculate HIGH/CRITICAL risk for public-facing RSA-2048 assets", () => {
    const result = calculateQuantumRisk({
      algorithm: "RSA-2048",
      keySize: 2048,
      criticality: "CRITICAL",
      exposure: "PUBLIC",
      dataSensitivity: "RESTRICTED",
      migrationComplexity: "HIGH",
    });

    expect(result.totalScore).toBeGreaterThanOrEqual(75);
    expect(result.level).toBe("CRITICAL");
    expect(result.algorithmRiskScore).toBe(38);
    expect(result.criticalityScore).toBe(20);
    expect(result.exposureScore).toBe(15);
    expect(result.dataSensitivityScore).toBe(15);
    expect(result.explanation).toContain("Shor's algorithm");
    expect(result.quantumCategory).toBe("PUBLIC_KEY");
  });

  it("should calculate elevated risk for ECC P-256 due to Shor discrete logarithm vulnerability", () => {
    const result = calculateQuantumRisk({
      algorithm: "ECC P-256",
      keySize: 256,
      criticality: "HIGH",
      exposure: "PUBLIC",
      dataSensitivity: "CONFIDENTIAL",
    });

    expect(result.totalScore).toBeGreaterThanOrEqual(50);
    expect(["HIGH", "CRITICAL"]).toContain(result.level);
    expect(result.algorithmRiskScore).toBe(38);
    expect(result.explanation).toContain("discrete logarithms");
  });

  it("should evaluate AES-256 as LOW quantum risk due to 128-bit Grover security margin", () => {
    const result = calculateQuantumRisk({
      algorithm: "AES-256",
      keySize: 256,
      criticality: "HIGH",
      exposure: "INTERNAL",
      dataSensitivity: "CONFIDENTIAL",
    });

    expect(result.algorithmRiskScore).toBe(5);
    expect(result.level).toBe("LOW");
    expect(result.explanation).toContain("Grover's quantum search algorithm");
    expect(result.explanation).toContain("128-bit quantum security margin");
    expect(result.quantumCategory).toBe("SYMMETRIC");
  });

  it("should evaluate AES-128 as higher risk than AES-256 due to key halving (64-bit margin)", () => {
    const aes128Result = calculateQuantumRisk({
      algorithm: "AES-128",
      keySize: 128,
      criticality: "HIGH",
      exposure: "INTERNAL",
      dataSensitivity: "CONFIDENTIAL",
    });

    const aes256Result = calculateQuantumRisk({
      algorithm: "AES-256",
      keySize: 256,
      criticality: "HIGH",
      exposure: "INTERNAL",
      dataSensitivity: "CONFIDENTIAL",
    });

    expect(aes128Result.algorithmRiskScore).toBeGreaterThan(aes256Result.algorithmRiskScore);
    expect(aes128Result.totalScore).toBeGreaterThan(aes256Result.totalScore);
  });

  it("should classify standardized PQC candidate ML-KEM-768 with lowest algorithm risk", () => {
    const result = calculateQuantumRisk({
      algorithm: "ML-KEM-768",
      keySize: 768,
      criticality: "LOW",
      exposure: "INTERNAL",
      dataSensitivity: "INTERNAL",
    });

    expect(result.algorithmRiskScore).toBeLessThanOrEqual(2);
    expect(result.level).toBe("LOW");
    expect(result.quantumCategory).toBe("PQC_CANDIDATE");
    expect(result.explanation).toContain("post-quantum cryptographic algorithm");
  });

  it("should apply configurable custom weights properly", () => {
    const standard = calculateQuantumRisk({
      algorithm: "RSA-2048",
      keySize: 2048,
      criticality: "HIGH",
      exposure: "PUBLIC",
      dataSensitivity: "CONFIDENTIAL",
    });

    const weighted = calculateQuantumRisk({
      algorithm: "RSA-2048",
      keySize: 2048,
      criticality: "HIGH",
      exposure: "PUBLIC",
      dataSensitivity: "CONFIDENTIAL",
      customWeights: {
        algorithmWeight: 0.5,
        criticalityWeight: 0.5,
      },
    });

    expect(weighted.algorithmRiskScore).toBeLessThan(standard.algorithmRiskScore);
    expect(weighted.criticalityScore).toBeLessThan(standard.criticalityScore);
  });
});
