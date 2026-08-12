export interface ThreatSimulationStep {
  stepNumber: number;
  title: string;
  description: string;
  state: "CURRENT" | "EXPOSURE" | "TRANSITION" | "MITIGATED";
  affectedAlgorithms: string[];
  safeAlgorithms: string[];
}

export interface QuantumThreatScenario {
  scenarioId: string;
  name: string;
  description: string;
  disclaimer: string;
  shorModel: {
    title: string;
    mathematicalBasis: string;
    targetPrimitive: string;
    theoreticalImpact: string;
    vulnerableAlgorithms: string[];
    quantumResistantCandidates: string[];
  };
  groverModel: {
    title: string;
    mathematicalBasis: string;
    targetPrimitive: string;
    theoreticalImpact: string;
    impactedAlgorithms: string[];
    resilientAlgorithms: string[];
  };
  harvestNowDecryptLater: {
    concept: string;
    riskTimeline: string;
    relevance: string;
  };
}

export const EDUCATIONAL_DISCLAIMER =
  "This is an educational threat-model simulation. No real quantum attack is performed. All scenarios evaluate theoretical security margins based on published academic quantum computing algorithms and NIST guidelines.";

export function getEducationalThreatScenario(): QuantumThreatScenario {
  return {
    scenarioId: "crqc-threat-baseline",
    name: "Cryptographically Relevant Quantum Computer (CRQC) Educational Simulation",
    description:
      "A structured pedagogical evaluation demonstrating how theoretical quantum algorithms (Shor's and Grover's) affect classical public-key and symmetric cryptographic primitives across enterprise infrastructure.",
    disclaimer: EDUCATIONAL_DISCLAIMER,
    shorModel: {
      title: "Shor's Algorithm (1994) — Polynomial-Time Discrete Log & Factoring",
      mathematicalBasis:
        "Shor's algorithm leverages the Quantum Fourier Transform (QFT) to perform period finding in $O((\\log N)^3)$ quantum gate steps, reducing exponential classical problems (integer factorization and elliptic curve discrete logarithm) to polynomial complexity.",
      targetPrimitive: "Public-Key Cryptography (RSA, ECC, ECDSA, ECDH, Diffie-Hellman, DSA)",
      theoreticalImpact:
        "Once a sufficiently capable CRQC exists with physical and fault-tolerant logical qubits, all standard classical public-key cryptography will be completely compromised. Key sizes (e.g. RSA-2048 to RSA-4096) provide negligible additional quantum security.",
      vulnerableAlgorithms: ["RSA-1024", "RSA-2048", "RSA-3072", "RSA-4096", "ECC P-256", "ECC P-384", "ECDSA P-256", "Diffie-Hellman", "ECDH"],
      quantumResistantCandidates: ["ML-KEM-768 (FIPS 203)", "ML-DSA-65 (FIPS 204)", "SLH-DSA-128s (FIPS 205)", "Hybrid X25519+ML-KEM-768"],
    },
    groverModel: {
      title: "Grover's Algorithm (1996) — Quantum Database Search Quadratic Speedup",
      mathematicalBasis:
        "Grover's quantum search algorithm evaluates an unstructured search space of size $N = 2^k$ in $O(\\sqrt{N}) = O(2^{k/2})$ operations. It provides a quadratic speedup rather than an exponential breakthrough.",
      targetPrimitive: "Symmetric Ciphers (AES, ChaCha20) and Hash Functions (SHA-2, SHA-3)",
      theoreticalImpact:
        "Grover's algorithm effectively halves the bit-security margin of symmetric keys. AES-128 is reduced to approximately 64 bits of security (vulnerable to high-throughput brute force), whereas AES-256 retains 128 bits of quantum security margin, which remains computationally infeasible to break.",
      impactedAlgorithms: ["AES-128 (Effective ~64-bit quantum margin)", "3DES (Critically weakened)"],
      resilientAlgorithms: ["AES-256 (Effective 128-bit quantum margin - Secure)", "ChaCha20 (256-bit - Secure)", "SHA-256 / SHA-384 / SHA-3"],
    },
    harvestNowDecryptLater: {
      concept: "Harvest Now, Decrypt Later (HNDL) / Retrospective Decryption",
      riskTimeline:
        "Adversaries and nation-states actively record and store encrypted public-key communications traversing the internet today. When a CRQC becomes operational in the future, all archived classical ciphertext can be decrypted retrospectively.",
      relevance:
        "Data with a confidentiality requirement extending 5 to 15+ years (medical records, government communications, financial keys, long-term trade secrets) is already at risk today.",
    },
  };
}

export function evaluateMoscaTheorem(params: {
  shelfLifeYears: number; // X: How long data must remain confidential
  migrationTimeYears: number; // Y: Time needed to migrate organizational systems to PQC
  quantumHorizonYears: number; // Z: Estimated time until a CRQC is operational
}): {
  isVulnerableNow: boolean;
  moscaFormula: string;
  explanation: string;
  recommendation: string;
} {
  const { shelfLifeYears, migrationTimeYears, quantumHorizonYears } = params;
  const isVulnerableNow = shelfLifeYears + migrationTimeYears > quantumHorizonYears;

  const moscaFormula = `X (${shelfLifeYears} yrs shelf-life) + Y (${migrationTimeYears} yrs migration) ${
    isVulnerableNow ? ">" : "<="
  } Z (${quantumHorizonYears} yrs CRQC horizon)`;

  let explanation = "";
  let recommendation = "";

  if (isVulnerableNow) {
    explanation =
      `According to Mosca's Theorem (X + Y > Z), your organization's confidential data shelf life plus the time required to complete cryptographic migration exceeds the estimated horizon until quantum computing capabilities arrive. This means sensitive data harvested today will likely be decrypted before its confidentiality requirement expires.`;
    recommendation =
      "Initiate immediate hybrid PQC pilot deployments on high-exposure public endpoints to protect current data transit from retrospective decryption.";
  } else {
    explanation =
      `According to Mosca's Theorem (X + Y <= Z), your projected migration time frame currently fits within the estimated quantum computing horizon. However, proactive preparation and crypto-agility planning are essential to avoid unexpected migration delays.`;
    recommendation =
      "Establish centralized cryptographic inventory and begin testing FIPS 203 / 204 standardized PQC algorithms across staging environments.";
  }

  return {
    isVulnerableNow,
    moscaFormula,
    explanation,
    recommendation,
  };
}
