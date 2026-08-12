import { Asset, Criticality, Exposure } from "@/types/asset";
import { PQCRecommendation, TaskPriority } from "@/types/migration";

export function generatePqcRecommendations(assets: Asset[]): PQCRecommendation[] {
  return assets.map((asset) => {
    return getRecommendationForAsset(asset);
  });
}

export function getRecommendationForAsset(asset: Asset): PQCRecommendation {
  const algo = (asset.algorithm || "").toUpperCase();
  const keySize = asset.keySize || 0;
  const isPublicKey = /RSA|ECC|ECDSA|ECDH|DH|DSA/i.test(algo);
  const isSymmetric = /AES|DES|CHACHA/i.test(algo);
  const isPqc = /ML-|KEM|DSA|SLH-|HYBRID|KYBER|DILITHIUM/i.test(algo);
  const isSigning = /SIGN|ECDSA|CERT|TOKEN|AUTH/i.test(asset.type) || /ECDSA|DSA/i.test(algo);

  let priority: TaskPriority = "P3";
  let recommendedAlgorithm = "ML-KEM-768";
  let nistStandard = "FIPS 203";
  let strategy: PQCRecommendation["strategy"] = "PQC_KEM";
  let reason = "";
  let migrationComplexity: "LOW" | "MEDIUM" | "HIGH" = "MEDIUM";
  let suggestedPhase = "Phase 3 - High-Priority Pilots";

  // Determine Priority based on Exposure and Criticality
  const isHighExposure = asset.exposure === "PUBLIC" || asset.exposure === "PARTNER";
  const isHighCrit = asset.criticality === "CRITICAL" || asset.criticality === "HIGH";

  if (isPqc) {
    priority = "P4";
    recommendedAlgorithm = asset.algorithm;
    nistStandard = algo.includes("DSA") ? "FIPS 204" : "FIPS 203";
    strategy = "PQC_KEM";
    reason = "Asset is already configured with post-quantum cryptographic algorithm or hybrid standard.";
    migrationComplexity = "LOW";
    suggestedPhase = "Phase 6 - Continuous Agility";
  } else if (isSigning) {
    recommendedAlgorithm = "ML-DSA-65";
    nistStandard = "FIPS 204";
    strategy = "LATTICE_SIGNATURE";
    reason =
      "Digital signatures protect authentication and non-repudiation. ML-DSA provides lattice-based quantum resistance for certificates, tokens, and code signing.";
    if (isHighCrit && isHighExposure) {
      priority = "P1";
      suggestedPhase = "Phase 3 - High-Priority Pilots";
      migrationComplexity = "HIGH";
    } else if (isHighCrit || isHighExposure) {
      priority = "P2";
      suggestedPhase = "Phase 4 - Enterprise Rollout";
      migrationComplexity = "MEDIUM";
    } else {
      priority = "P3";
      suggestedPhase = "Phase 5 - Legacy Migration";
      migrationComplexity = "MEDIUM";
    }
  } else if (isPublicKey) {
    if (asset.type === "VPN Gateway" || asset.type === "Web Server" || asset.type === "API Gateway") {
      recommendedAlgorithm = "Hybrid X25519+ML-KEM-768";
      nistStandard = "FIPS 203 / IETF TLS 1.3";
      strategy = "HYBRID_KEY_EXCHANGE";
      reason =
        "Public endpoints with TLS/VPN traffic should deploy hybrid classical + post-quantum key encapsulation to protect ongoing communications from 'Harvest Now, Decrypt Later'.";
    } else {
      recommendedAlgorithm = "ML-KEM-768";
      nistStandard = "FIPS 203";
      strategy = "PQC_KEM";
      reason =
        "Lattice-based Key Encapsulation Mechanism (ML-KEM) replaces vulnerable classical Diffie-Hellman / RSA key exchange.";
    }

    if (isHighCrit && isHighExposure) {
      priority = "P1";
      suggestedPhase = "Phase 3 - High-Priority Pilots";
      migrationComplexity = "HIGH";
    } else if (isHighCrit || isHighExposure) {
      priority = "P2";
      suggestedPhase = "Phase 4 - Enterprise Rollout";
      migrationComplexity = "MEDIUM";
    } else {
      priority = "P3";
      suggestedPhase = "Phase 5 - Legacy Migration";
      migrationComplexity = "MEDIUM";
    }
  } else if (isSymmetric) {
    if (keySize < 256 || algo.includes("128")) {
      priority = "P2";
      recommendedAlgorithm = "AES-256-GCM";
      nistStandard = "FIPS 197 / SP 800-38D";
      strategy = "SYMMETRIC_UPGRADE";
      reason =
        "Grover's algorithm halves 128-bit keys to 64-bit effective quantum security. Upgrading to AES-256 retains 128 bits of security margin against quantum search.";
      migrationComplexity = "LOW";
      suggestedPhase = "Phase 4 - Enterprise Rollout";
    } else {
      priority = "P4";
      recommendedAlgorithm = "AES-256-GCM";
      nistStandard = "FIPS 197";
      strategy = "SYMMETRIC_UPGRADE";
      reason =
        "AES-256 provides 128 bits of quantum security margin under Grover's algorithm, which provides robust quantum resistance.";
      migrationComplexity = "LOW";
      suggestedPhase = "Phase 6 - Continuous Agility";
    }
  } else {
    // Hash functions
    priority = "P4";
    recommendedAlgorithm = "SHA-384 / SHA-3";
    nistStandard = "FIPS 180-4 / FIPS 202";
    strategy = "SYMMETRIC_UPGRADE";
    reason = "Evaluate hash digest lengths for CNSA 2.0 compliance.";
    migrationComplexity = "LOW";
    suggestedPhase = "Phase 6 - Continuous Agility";
  }

  return {
    assetId: asset.id,
    assetName: asset.name,
    currentAlgorithm: asset.algorithm,
    keySize: asset.keySize,
    riskLevel: asset.profile?.quantumRiskLevel || "HIGH",
    priority,
    recommendedAlgorithm,
    nistStandard,
    strategy,
    reason,
    migrationComplexity,
    suggestedPhase,
  };
}
