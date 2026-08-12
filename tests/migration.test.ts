import { describe, it, expect } from "vitest";
import { getRecommendationForAsset, generatePqcRecommendations } from "../lib/quantum/pqc-recommendations";
import { generateRoadmapFromAssets } from "../lib/migration/roadmap-generator";
import { Asset } from "../types/asset";

describe("PQC Recommendations & Migration Roadmap", () => {
  const testAssetRSA: Asset = {
    id: "a1",
    organizationId: "org-1",
    name: "Edge Web Server",
    type: "Web Server",
    environment: "Production",
    owner: "Edge Team",
    criticality: "CRITICAL",
    algorithm: "RSA-2048",
    keySize: 2048,
    protocol: "TLS 1.3",
    exposure: "PUBLIC",
    dataSensitivity: "CONFIDENTIAL",
    migrationStatus: "NOT_STARTED",
    cryptoAgilityScore: 50,
    isSimulated: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const testAssetECDSA: Asset = {
    id: "a2",
    organizationId: "org-1",
    name: "API Token Issuer",
    type: "Authentication Server",
    environment: "Production",
    owner: "IAM",
    criticality: "CRITICAL",
    algorithm: "ECDSA P-256",
    keySize: 256,
    protocol: "OIDC",
    exposure: "PUBLIC",
    dataSensitivity: "RESTRICTED",
    migrationStatus: "NOT_STARTED",
    cryptoAgilityScore: 45,
    isSimulated: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it("should recommend Hybrid / ML-KEM key exchange for public web servers using classical RSA", () => {
    const rec = getRecommendationForAsset(testAssetRSA);

    expect(rec.priority).toBe("P1");
    expect(rec.recommendedAlgorithm).toContain("ML-KEM");
    expect(rec.nistStandard).toContain("FIPS 203");
    expect(rec.strategy).toBe("HYBRID_KEY_EXCHANGE");
  });

  it("should recommend ML-DSA lattice signatures for authentication/signing servers using ECDSA", () => {
    const rec = getRecommendationForAsset(testAssetECDSA);

    expect(rec.priority).toBe("P1");
    expect(rec.recommendedAlgorithm).toBe("ML-DSA-65");
    expect(rec.nistStandard).toBe("FIPS 204");
    expect(rec.strategy).toBe("LATTICE_SIGNATURE");
  });

  it("should generate a multi-phase roadmap from asset inventory", () => {
    const tasks = generateRoadmapFromAssets([testAssetRSA, testAssetECDSA]);

    expect(tasks.length).toBeGreaterThanOrEqual(6);
    expect(tasks.some((t) => t.phase.includes("Phase 1"))).toBe(true);
    expect(tasks.some((t) => t.phase.includes("Phase 2"))).toBe(true);
    expect(tasks.some((t) => t.phase.includes("Phase 3"))).toBe(true);
  });
});
