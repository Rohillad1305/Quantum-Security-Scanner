import {
  ALGORITHM_TAXONOMY,
  CRITICALITY_SCORES,
  EXPOSURE_SCORES,
  DATA_SENSITIVITY_SCORES,
  MIGRATION_COMPLEXITY_SCORES,
} from "../constants";
import { RiskScoreBreakdown } from "@/types/risk";
import { Criticality, Exposure, DataSensitivity, RiskLevel } from "@/types/asset";

export interface RiskEngineInput {
  algorithm: string;
  keySize: number;
  criticality: Criticality;
  exposure: Exposure;
  dataSensitivity: DataSensitivity;
  migrationComplexity?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  customWeights?: {
    algorithmWeight?: number;
    criticalityWeight?: number;
    exposureWeight?: number;
    sensitivityWeight?: number;
    complexityWeight?: number;
  };
}

export function calculateQuantumRisk(input: RiskEngineInput): RiskScoreBreakdown {
  const {
    algorithm,
    keySize,
    criticality,
    exposure,
    dataSensitivity,
    migrationComplexity = "MEDIUM",
    customWeights = {},
  } = input;

  const wAlgo = customWeights.algorithmWeight ?? 1.0;
  const wCrit = customWeights.criticalityWeight ?? 1.0;
  const wExpo = customWeights.exposureWeight ?? 1.0;
  const wSens = customWeights.sensitivityWeight ?? 1.0;
  const wComp = customWeights.complexityWeight ?? 1.0;

  // 1. Identify Algorithm Metadata & Base Score (0 - 40)
  const normalizedAlgo = normalizeAlgorithmName(algorithm, keySize);
  const algoMeta = ALGORITHM_TAXONOMY[normalizedAlgo] || resolveFallbackAlgorithm(algorithm, keySize);

  const rawAlgorithmRisk = algoMeta.defaultAlgorithmRiskScore;
  const algorithmRiskScore = Math.min(40, Math.round(rawAlgorithmRisk * wAlgo));

  // 2. Asset Criticality Score (0 - 20)
  const rawCriticality = CRITICALITY_SCORES[criticality] ?? 10;
  const criticalityScore = Math.min(20, Math.round(rawCriticality * wCrit));

  // 3. Exposure Score (0 - 15)
  const rawExposure = EXPOSURE_SCORES[exposure] ?? 8;
  const exposureScore = Math.min(15, Math.round(rawExposure * wExpo));

  // 4. Data Sensitivity Score (0 - 15)
  const rawSensitivity = DATA_SENSITIVITY_SCORES[dataSensitivity] ?? 6;
  const dataSensitivityScore = Math.min(15, Math.round(rawSensitivity * wSens));

  // 5. Migration Complexity Score (0 - 10)
  const rawComplexity = MIGRATION_COMPLEXITY_SCORES[migrationComplexity] ?? 5;
  const complexityScore = Math.min(10, Math.round(rawComplexity * wComp));

  // Total Score (0 - 100)
  const totalScore = Math.min(
    100,
    Math.max(0, algorithmRiskScore + criticalityScore + exposureScore + dataSensitivityScore + complexityScore)
  );

  // Map to Risk Level
  let level: RiskLevel = "LOW";
  if (totalScore >= 75) {
    level = "CRITICAL";
  } else if (totalScore >= 50) {
    level = "HIGH";
  } else if (totalScore >= 25) {
    level = "MEDIUM";
  } else {
    level = "LOW";
  }

  // Generate Technical Explanation & Context-Aware Recommendation
  const { explanation, recommendations } = generateRiskExplanation({
    algorithm: normalizedAlgo,
    algoMeta,
    keySize,
    criticality,
    exposure,
    dataSensitivity,
    level,
    totalScore,
  });

  return {
    algorithmRiskScore,
    criticalityScore,
    exposureScore,
    dataSensitivityScore,
    complexityScore,
    totalScore,
    level,
    explanation,
    recommendations,
    quantumCategory: algoMeta.type,
  };
}

function normalizeAlgorithmName(algorithm: string, keySize: number): string {
  const algo = algorithm.trim().toUpperCase();

  if (algo.includes("RSA")) {
    if (keySize <= 1024) return "RSA-1024";
    if (keySize <= 2048) return "RSA-2048";
    if (keySize <= 3072) return "RSA-3072";
    return "RSA-4096";
  }

  if (algo.includes("ECDSA")) {
    if (keySize >= 384 || algo.includes("384") || algo.includes("P-384")) return "ECDSA P-384";
    return "ECDSA P-256";
  }

  if (algo.includes("ECDH")) return "ECDH";

  if (algo.includes("ECC") || algo.includes("SECP") || algo.includes("PRIME256")) {
    if (keySize >= 384 || algo.includes("384")) return "ECC P-384";
    return "ECC P-256";
  }

  if (algo.includes("DIFFIE") || algo.includes("DH")) return "Diffie-Hellman";

  if (algo.includes("AES")) {
    if (keySize === 128 || algo.includes("128")) return "AES-128";
    return "AES-256";
  }

  if (algo.includes("CHACHA")) return "ChaCha20-Poly1305";

  if (algo.includes("SHA-1") || algo.includes("SHA1")) return "SHA-1";
  if (algo.includes("SHA-384") || algo.includes("SHA384")) return "SHA-384";
  if (algo.includes("SHA-3") || algo.includes("SHA3")) return "SHA-3";
  if (algo.includes("SHA-256") || algo.includes("SHA256") || algo.includes("SHA2")) return "SHA-256";

  if (algo.includes("ML-KEM-1024") || algo.includes("KYBER-1024")) return "ML-KEM-1024";
  if (algo.includes("ML-KEM-768") || algo.includes("KYBER-768") || algo.includes("ML-KEM") || algo.includes("KYBER")) return "ML-KEM-768";
  if (algo.includes("ML-KEM-512") || algo.includes("KYBER-512")) return "ML-KEM-512";
  if (algo.includes("ML-DSA") || algo.includes("DILITHIUM")) return "ML-DSA-65";
  if (algo.includes("SLH-DSA") || algo.includes("SPHINCS")) return "SLH-DSA-128s";
  if (algo.includes("HYBRID")) return "Hybrid X25519+ML-KEM-768";

  return algorithm;
}

function resolveFallbackAlgorithm(algorithm: string, keySize: number) {
  const isPublicKey = /RSA|ECC|ECDSA|ECDH|DH|DSA|ELGAMAL/i.test(algorithm);
  const isSymmetric = /AES|DES|CHACHA|3DES|BLOWFISH/i.test(algorithm);
  const isPQC = /KEM|ML-|SLH-|FALCON|HQC|BIKE/i.test(algorithm);

  if (isPQC) {
    return {
      type: "PQC_CANDIDATE" as const,
      quantumVulnerabilityLevel: "QUANTUM_RESISTANT" as const,
      threatMechanism: "Post-quantum candidate designed to resist polynomial-time quantum attacks.",
      recommendedPqcReplacement: "Maintain post-quantum algorithm configuration",
      defaultAlgorithmRiskScore: 1,
    };
  }

  if (isPublicKey) {
    return {
      type: "PUBLIC_KEY" as const,
      quantumVulnerabilityLevel: "HIGH" as const,
      threatMechanism: "Public-key algorithm vulnerable to Shor's algorithm on cryptographically relevant quantum computers.",
      recommendedPqcReplacement: "ML-KEM-768 (Key Exchange) or ML-DSA-65 (Signatures)",
      defaultAlgorithmRiskScore: 35,
    };
  }

  if (isSymmetric) {
    return {
      type: "SYMMETRIC" as const,
      quantumVulnerabilityLevel: keySize >= 256 ? "LOW" as const : "MEDIUM" as const,
      threatMechanism: "Symmetric cipher subject to Grover's quadratic speedup. Key length determines remaining security margin.",
      recommendedPqcReplacement: keySize < 256 ? "Upgrade to AES-256" : "Maintain 256-bit symmetric cipher",
      defaultAlgorithmRiskScore: keySize < 256 ? 15 : 5,
    };
  }

  return {
    type: "HASH" as const,
    quantumVulnerabilityLevel: "LOW" as const,
    threatMechanism: "Cryptographic hash function; evaluated for quantum preimage and collision resistance.",
    recommendedPqcReplacement: "SHA-256, SHA-384, or SHA-3",
    defaultAlgorithmRiskScore: 6,
  };
}

function generateRiskExplanation(params: {
  algorithm: string;
  algoMeta: {
    type: string;
    threatMechanism: string;
    recommendedPqcReplacement: string;
    nistStandard?: string;
  };
  keySize: number;
  criticality: Criticality;
  exposure: Exposure;
  dataSensitivity: DataSensitivity;
  level: RiskLevel;
  totalScore: number;
}): { explanation: string; recommendations: string } {
  const { algorithm, algoMeta, criticality, exposure, dataSensitivity, level, totalScore } = params;

  let explanation = "";
  let recommendations = "";

  if (algoMeta.type === "PUBLIC_KEY") {
    explanation =
      `This asset relies on ${algorithm} public-key cryptography. In the future, a cryptographically relevant quantum computer (CRQC) running Shor's algorithm could solve the underlying mathematical problem (integer factorization or discrete logarithms) in polynomial time, compromising encrypted traffic or forged digital signatures. ` +
      `Given its ${criticality.toLowerCase()} criticality, ${exposure.toLowerCase()} exposure, and ${dataSensitivity.toLowerCase()} data sensitivity, this asset requires proactive migration planning to prevent retrospective decryption ('Harvest Now, Decrypt Later').`;

    if (algorithm.includes("ECDSA") || algorithm.includes("SIGN")) {
      recommendations =
        `Prioritize migration planning for post-quantum digital signatures such as ML-DSA (FIPS 204) or SLH-DSA (FIPS 205). ` +
        `Audit certificate hierarchies and update public key infrastructure (PKI) to support quantum-resistant signature algorithms.`;
    } else {
      recommendations =
        `Prioritize assessment of PQC-capable / hybrid key-establishment mechanisms such as Hybrid X25519 + ML-KEM-768 (FIPS 203). ` +
        `Introduce cryptographic abstraction and crypto-agile configuration to enable rapid cipher suite replacement.`;
    }
  } else if (algoMeta.type === "SYMMETRIC") {
    if (params.keySize >= 256) {
      explanation =
        `This asset uses ${algorithm} symmetric encryption. Grover's quantum search algorithm provides a quadratic speedup for exhaustive key searches, effectively reducing 256-bit keys to a 128-bit quantum security margin. ` +
        `A 128-bit quantum security level is considered robust and sufficient against feasible future quantum attacks.`;
      recommendations =
        `Maintain AES-256 with standard authenticated modes (GCM/CCM). Ensure underlying key-derivation functions (KDFs) and automated key rotation practices are crypto-agile.`;
    } else {
      explanation =
        `This asset uses ${algorithm} symmetric encryption. Grover's quantum algorithm reduces the effective key length to approximately 64 bits of security margin, which significantly lowers the brute-force barrier in a post-quantum computing era.`;
      recommendations =
        `Upgrade symmetric key lengths from 128-bit to AES-256. Verify that symmetric cipher configurations are centrally managed.`;
    }
  } else if (algoMeta.type === "PQC_CANDIDATE") {
    explanation =
      `This asset is configured with ${algorithm}, a standardized post-quantum cryptographic algorithm / hybrid deployment designed to resist known quantum algorithmic attacks (both Shor's and Grover's algorithms).`;
    recommendations =
      `Maintain current post-quantum configuration. Continuously monitor NIST and IETF guidelines for updated implementation guidance and hybrid protocol recommendations.`;
  } else {
    explanation =
      `This asset utilizes ${algorithm} hash/digest mechanisms. Grover's and quantum collision algorithms have limited impact on 256-bit and 384-bit hash security margins.`;
    recommendations =
      `Maintain SHA-256 or SHA-384 in accordance with CNSA 2.0 guidelines.`;
  }

  return { explanation, recommendations };
}
