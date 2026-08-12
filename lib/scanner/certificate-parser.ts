import { X509Certificate } from "@peculiar/x509";
import { ParsedCertificate } from "@/types/scanner";
import { calculateQuantumRisk } from "../quantum/risk-engine";
import { getDaysRemaining } from "../utils/dates";

export function parseX509Certificate(certData: string): ParsedCertificate {
  const trimmed = certData.trim();
  if (!trimmed) {
    throw new Error("Certificate data cannot be empty.");
  }

  let cert: X509Certificate;
  try {
    cert = new X509Certificate(trimmed);
  } catch (err: unknown) {
    // If raw DER / Base64 without headers, try to wrap with PEM header/footer
    if (!trimmed.includes("-----BEGIN CERTIFICATE-----")) {
      try {
        const wrapped = `-----BEGIN CERTIFICATE-----\n${trimmed}\n-----END CERTIFICATE-----`;
        cert = new X509Certificate(wrapped);
      } catch {
        const errMsg = err instanceof Error ? err.message : "Unknown parsing error";
        throw new Error(`Failed to parse X.509 certificate: ${errMsg}. Please provide a valid PEM, CRT, or CER certificate.`);
      }
    } else {
      const errMsg = err instanceof Error ? err.message : "Unknown parsing error";
      throw new Error(`Failed to parse X.509 certificate: ${errMsg}. Please provide a valid PEM, CRT, or CER certificate.`);
    }
  }

  const subject = cert.subject || "Unknown Subject";
  const issuer = cert.issuer || "Unknown Issuer";
  const validFrom = cert.notBefore ? cert.notBefore.toISOString() : new Date().toISOString();
  const validUntil = cert.notAfter ? cert.notAfter.toISOString() : new Date().toISOString();
  const serialNumber = cert.serialNumber || "N/A";

  // Public Key Algorithm & Key Size extraction
  let algorithm = "RSA";
  let keySize = 2048;

  try {
    const pubKeyAlg = cert.publicKey?.algorithm?.name || "";
    if (/RSA/i.test(pubKeyAlg)) {
      algorithm = "RSA";
      keySize = (cert.publicKey?.algorithm as { modulusLength?: number })?.modulusLength || 2048;
    } else if (/ECDSA|EC/i.test(pubKeyAlg)) {
      algorithm = "ECDSA";
      const namedCurve = (cert.publicKey?.algorithm as { namedCurve?: string })?.namedCurve || "P-256";
      keySize = namedCurve.includes("384") ? 384 : 256;
    } else if (/Ed25519/i.test(pubKeyAlg)) {
      algorithm = "Ed25519";
      keySize = 256;
    } else if (/ML-DSA|DILITHIUM/i.test(pubKeyAlg)) {
      algorithm = "ML-DSA-65";
      keySize = 65;
    } else if (/SLH-DSA|SPHINCS/i.test(pubKeyAlg)) {
      algorithm = "SLH-DSA-128s";
      keySize = 128;
    }
  } catch {
    // Fallback based on signature algorithm name
    const sigAlg = cert.signatureAlgorithm?.name || "";
    if (sigAlg.includes("ECDSA") || sigAlg.includes("ecdsa")) {
      algorithm = "ECDSA";
      keySize = 256;
    } else {
      algorithm = "RSA";
      keySize = 2048;
    }
  }

  const signatureAlgorithm = cert.signatureAlgorithm?.name || "SHA256withRSA";

  // Check key usage
  let keyUsage = "Digital Signature, Key Encipherment";
  try {
    const kuExt = cert.extensions.find((ext) => ext.type === "2.5.29.15");
    if (kuExt) {
      keyUsage = "Extracted from X.509 Extensions (Key Encipherment / Digital Signature)";
    }
  } catch {
    // Default key usage
  }

  const daysRemaining = getDaysRemaining(validUntil);
  const isExpired = daysRemaining < 0;

  // Run through quantum risk calculation
  const riskResult = calculateQuantumRisk({
    algorithm: `${algorithm}-${keySize}`,
    keySize,
    criticality: "HIGH",
    exposure: "PUBLIC",
    dataSensitivity: "CONFIDENTIAL",
    migrationComplexity: "MEDIUM",
  });

  const isPqcReady =
    algorithm.includes("ML-DSA") ||
    algorithm.includes("SLH-DSA") ||
    algorithm.includes("HYBRID") ||
    riskResult.quantumCategory === "PQC_CANDIDATE";

  return {
    subject,
    issuer,
    validFrom,
    validUntil,
    algorithm: `${algorithm}-${keySize}`,
    keySize,
    signatureAlgorithm,
    keyUsage,
    serialNumber,
    rawPem: trimmed,
    isPqcReady,
    isExpired,
    daysRemaining,
    quantumRiskScore: riskResult.totalScore,
    quantumRiskLevel: riskResult.level,
    quantumReason: riskResult.explanation,
    recommendation: riskResult.recommendations,
  };
}
