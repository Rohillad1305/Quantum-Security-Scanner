// Cryptographic Taxonomy & Quantum Security Standards Reference

export const NIST_PQC_STANDARDS = {
  ML_KEM: {
    name: "ML-KEM (Module-Lattice Key Encapsulation Mechanism)",
    standard: "FIPS 203",
    previousName: "CRYSTALS-Kyber",
    primaryUse: "General Encryption & Key Establishment (TLS, VPN, IPsec)",
    securityCategories: ["ML-KEM-512 (Cat 1)", "ML-KEM-768 (Cat 3)", "ML-KEM-1024 (Cat 5)"],
    status: "Finalized Standard (August 2024)",
  },
  ML_DSA: {
    name: "ML-DSA (Module-Lattice Digital Signature Algorithm)",
    standard: "FIPS 204",
    previousName: "CRYSTALS-Dilithium",
    primaryUse: "Primary Digital Signatures (Certificates, Code Signing, Identity)",
    securityCategories: ["ML-DSA-44 (Cat 2)", "ML-DSA-65 (Cat 3)", "ML-DSA-87 (Cat 5)"],
    status: "Finalized Standard (August 2024)",
  },
  SLH_DSA: {
    name: "SLH-DSA (Stateless Hash-Based Digital Signature Algorithm)",
    standard: "FIPS 205",
    previousName: "SPHINCS+",
    primaryUse: "Backup Digital Signatures (State-less, Hash-only security assumption)",
    securityCategories: ["SLH-DSA-SHA2-128s", "SLH-DSA-SHAKE-256f"],
    status: "Finalized Standard (August 2024)",
  },
};

export const ALGORITHM_TAXONOMY: Record<string, {
  type: "PUBLIC_KEY" | "SYMMETRIC" | "HASH" | "PQC_CANDIDATE";
  quantumVulnerabilityLevel: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "QUANTUM_RESISTANT";
  threatMechanism: string;
  recommendedPqcReplacement: string;
  nistStandard?: string;
  defaultAlgorithmRiskScore: number; // 0 - 40
}> = {
  // Public Key - Integer Factorization & Discrete Logarithms (Vulnerable to Shor's Algorithm)
  "RSA-1024": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "CRITICAL",
    threatMechanism: "Shor's polynomial-time integer factorization algorithm completely breaks RSA.",
    recommendedPqcReplacement: "ML-KEM-768 (Key Exchange) / ML-DSA-65 (Digital Signatures)",
    nistStandard: "FIPS 203 / FIPS 204",
    defaultAlgorithmRiskScore: 40,
  },
  "RSA-2048": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Shor's algorithm solves the prime factorization problem in polynomial time on a cryptographically relevant quantum computer (CRQC).",
    recommendedPqcReplacement: "ML-KEM-768 (Key Exchange) or Hybrid X25519+ML-KEM-768",
    nistStandard: "FIPS 203 / FIPS 204",
    defaultAlgorithmRiskScore: 38,
  },
  "RSA-3072": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Shor's algorithm breaks 3072-bit modulus with roughly 6,000 logical qubits; classical key enlargement does not protect against polynomial scaling.",
    recommendedPqcReplacement: "ML-KEM-768 / ML-DSA-65",
    nistStandard: "FIPS 203 / FIPS 204",
    defaultAlgorithmRiskScore: 35,
  },
  "RSA-4096": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Shor's algorithm breaks 4096-bit RSA in polynomial time despite high classical key size.",
    recommendedPqcReplacement: "ML-KEM-1024 / ML-DSA-87",
    nistStandard: "FIPS 203 / FIPS 204",
    defaultAlgorithmRiskScore: 32,
  },
  "ECC P-256": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Shor's discrete logarithm algorithm breaks elliptic curves even faster than RSA due to smaller group sizes (~2,000 logical qubits).",
    recommendedPqcReplacement: "ML-KEM-768 (Key Exchange) / ML-DSA-65 (Signatures)",
    nistStandard: "FIPS 203 / FIPS 204",
    defaultAlgorithmRiskScore: 38,
  },
  "ECC P-384": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Shor's algorithm breaks 384-bit elliptic curves efficiently; cannot withstand cryptographically relevant quantum computers.",
    recommendedPqcReplacement: "ML-KEM-1024 / ML-DSA-87",
    nistStandard: "FIPS 203 / FIPS 204",
    defaultAlgorithmRiskScore: 35,
  },
  "ECDSA P-256": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Shor's algorithm allows private key derivation from ECDSA public keys and signatures in polynomial time.",
    recommendedPqcReplacement: "ML-DSA-65 or SLH-DSA-128s",
    nistStandard: "FIPS 204 / FIPS 205",
    defaultAlgorithmRiskScore: 38,
  },
  "ECDSA P-384": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Shor's discrete log attack on Weierstrass curve signatures.",
    recommendedPqcReplacement: "ML-DSA-87",
    nistStandard: "FIPS 204",
    defaultAlgorithmRiskScore: 35,
  },
  "ECDH": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Diffie-Hellman key exchange shared secret is vulnerable to Shor's discrete logarithm solver.",
    recommendedPqcReplacement: "ML-KEM-768 or Hybrid X25519+ML-KEM-768",
    nistStandard: "FIPS 203",
    defaultAlgorithmRiskScore: 38,
  },
  "Diffie-Hellman": {
    type: "PUBLIC_KEY",
    quantumVulnerabilityLevel: "HIGH",
    threatMechanism: "Finite field Diffie-Hellman is vulnerable to Shor's discrete logarithm algorithm.",
    recommendedPqcReplacement: "ML-KEM-768",
    nistStandard: "FIPS 203",
    defaultAlgorithmRiskScore: 38,
  },

  // Symmetric Ciphers - Evaluated via Grover's Search Algorithm (Quadratic speedup / Key halving)
  "AES-128": {
    type: "SYMMETRIC",
    quantumVulnerabilityLevel: "MEDIUM",
    threatMechanism: "Grover's algorithm reduces effective key security from 128 bits to 64 bits of quantum security margin, which is near brute-force limits.",
    recommendedPqcReplacement: "Upgrade cipher suite configuration to AES-256-GCM",
    nistStandard: "NIST SP 800-38D",
    defaultAlgorithmRiskScore: 16,
  },
  "AES-256": {
    type: "SYMMETRIC",
    quantumVulnerabilityLevel: "LOW",
    threatMechanism: "Grover's algorithm reduces effective security from 256 bits to 128 bits, leaving a massive 128-bit quantum security margin that remains practically secure.",
    recommendedPqcReplacement: "Maintain AES-256; ensure crypto-agile key management",
    nistStandard: "FIPS 197",
    defaultAlgorithmRiskScore: 5,
  },
  "ChaCha20-Poly1305": {
    type: "SYMMETRIC",
    quantumVulnerabilityLevel: "LOW",
    threatMechanism: "256-bit symmetric stream cipher provides ~128 bits of quantum security margin against Grover search.",
    recommendedPqcReplacement: "Maintain ChaCha20 with 256-bit keys",
    nistStandard: "RFC 8439",
    defaultAlgorithmRiskScore: 5,
  },

  // Hash Functions - Preimage and Collision Resistance
  "SHA-1": {
    type: "HASH",
    quantumVulnerabilityLevel: "CRITICAL",
    threatMechanism: "Classically broken for collision resistance; quantum attacks accelerate preimage and collision finding.",
    recommendedPqcReplacement: "SHA-256 or SHA-384 / SHA-3",
    nistStandard: "FIPS 180-4",
    defaultAlgorithmRiskScore: 35,
  },
  "SHA-256": {
    type: "HASH",
    quantumVulnerabilityLevel: "LOW",
    threatMechanism: "Grover and Brassard-Høyer-Tapp (BHT) collision algorithms reduce effective collision margin to 128 bits, which remains secure.",
    recommendedPqcReplacement: "Maintain SHA-256; use SHA-384 for CNSA 2.0 compliance",
    nistStandard: "FIPS 180-4",
    defaultAlgorithmRiskScore: 6,
  },
  "SHA-384": {
    type: "HASH",
    quantumVulnerabilityLevel: "LOW",
    threatMechanism: "High quantum security margin (192 bits against Grover). Approved in NSA CNSA 2.0 Suite.",
    recommendedPqcReplacement: "Approved standard for quantum-resistant hash applications",
    nistStandard: "FIPS 180-4 / CNSA 2.0",
    defaultAlgorithmRiskScore: 3,
  },
  "SHA-3": {
    type: "HASH",
    quantumVulnerabilityLevel: "LOW",
    threatMechanism: "Keccak permutation provides robust quantum preimage resistance.",
    recommendedPqcReplacement: "Approved modern quantum-resistant hash algorithm",
    nistStandard: "FIPS 202",
    defaultAlgorithmRiskScore: 3,
  },

  // Post-Quantum Candidates & Hybrid Schemes (Quantum-Resistant)
  "ML-KEM-512": {
    type: "PQC_CANDIDATE",
    quantumVulnerabilityLevel: "QUANTUM_RESISTANT",
    threatMechanism: "Based on Module Learning With Errors (M-LWE). Resists both classical and quantum polynomial-time attacks.",
    recommendedPqcReplacement: "Standardized PQC Algorithm (FIPS 203)",
    nistStandard: "FIPS 203 (Cat 1)",
    defaultAlgorithmRiskScore: 2,
  },
  "ML-KEM-768": {
    type: "PQC_CANDIDATE",
    quantumVulnerabilityLevel: "QUANTUM_RESISTANT",
    threatMechanism: "Standardized lattice-based key encapsulation mechanism providing NIST Security Category 3 quantum resistance.",
    recommendedPqcReplacement: "Standardized PQC Algorithm (FIPS 203)",
    nistStandard: "FIPS 203 (Cat 3)",
    defaultAlgorithmRiskScore: 1,
  },
  "ML-KEM-1024": {
    type: "PQC_CANDIDATE",
    quantumVulnerabilityLevel: "QUANTUM_RESISTANT",
    threatMechanism: "Highest security level lattice-based KEM (NIST Category 5).",
    recommendedPqcReplacement: "Standardized PQC Algorithm (FIPS 203)",
    nistStandard: "FIPS 203 (Cat 5)",
    defaultAlgorithmRiskScore: 1,
  },
  "ML-DSA-65": {
    type: "PQC_CANDIDATE",
    quantumVulnerabilityLevel: "QUANTUM_RESISTANT",
    threatMechanism: "Module-Lattice digital signature standard resisting quantum discrete log/factorization attacks.",
    recommendedPqcReplacement: "Standardized PQC Signature (FIPS 204)",
    nistStandard: "FIPS 204 (Cat 3)",
    defaultAlgorithmRiskScore: 1,
  },
  "SLH-DSA-128s": {
    type: "PQC_CANDIDATE",
    quantumVulnerabilityLevel: "QUANTUM_RESISTANT",
    threatMechanism: "Stateless hash-based signature based exclusively on security properties of cryptographic hash functions.",
    recommendedPqcReplacement: "Standardized PQC Signature (FIPS 205)",
    nistStandard: "FIPS 205",
    defaultAlgorithmRiskScore: 1,
  },
  "Hybrid X25519+ML-KEM-768": {
    type: "PQC_CANDIDATE",
    quantumVulnerabilityLevel: "QUANTUM_RESISTANT",
    threatMechanism: "Dual-layer hybrid key exchange: secure as long as either classical ECC or post-quantum ML-KEM remains uncompromised.",
    recommendedPqcReplacement: "Recommended Transitional Architecture (IETF Draft / TLS 1.3)",
    nistStandard: "IETF Hybrid TLS",
    defaultAlgorithmRiskScore: 1,
  },
};

export const ASSET_TYPES = [
  "Web Server",
  "API Gateway",
  "Database",
  "VPN Gateway",
  "Certificate Store",
  "Application Server",
  "IoT Gateway",
  "Cloud Storage",
  "Authentication Server",
  "Code Signing Service",
  "Payment Terminal",
  "Container Registry",
];

export const ENVIRONMENTS = ["Production", "Staging", "DMZ", "Internal", "Development"];

export const CRITICALITY_SCORES: Record<string, number> = {
  CRITICAL: 20,
  HIGH: 15,
  MEDIUM: 10,
  LOW: 5,
};

export const EXPOSURE_SCORES: Record<string, number> = {
  PUBLIC: 15,
  PARTNER: 10,
  DMZ: 8,
  INTERNAL: 4,
};

export const DATA_SENSITIVITY_SCORES: Record<string, number> = {
  RESTRICTED: 15,
  CONFIDENTIAL: 12,
  INTERNAL: 6,
  PUBLIC: 0,
};

export const MIGRATION_COMPLEXITY_SCORES: Record<string, number> = {
  CRITICAL: 10,
  HIGH: 8,
  MEDIUM: 5,
  LOW: 2,
};
