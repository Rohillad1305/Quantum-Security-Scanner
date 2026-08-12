import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Asset } from "@/types/asset";
import { QuantumReadinessResult, RiskDistribution } from "@/types/risk";
import { Organization } from "@/types/organization";
import { formatDate } from "../utils/dates";

export interface ReportGenerationData {
  organization: Organization;
  readiness: QuantumReadinessResult;
  riskDistribution: RiskDistribution;
  assets: Asset[];
  cryptoAgility: {
    overallScore: number;
    weaknesses: string[];
    recommendations: string[];
  };
  generatedBy: string;
}

export function generateQuantumSecurityReport(data: ReportGenerationData): jsPDF {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const { organization, readiness, riskDistribution, assets, cryptoAgility, generatedBy } = data;
  const now = new Date();

  // Page 1: Cover & Executive Summary
  // Header background bar
  doc.setFillColor(15, 23, 42); // #0f172a (Obsidian Slate)
  doc.rect(0, 0, 210, 42, "F");

  doc.setTextColor(6, 182, 212); // #06b6d4 (Cyan)
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("QUANTUM SECURITY ASSESSMENT REPORT", 14, 20);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Post-Quantum Cryptography Readiness & Migration Strategy", 14, 28);
  doc.text(`Generated: ${formatDate(now)} | Prepared for: ${organization.name}`, 14, 35);

  // Section 1: Executive Summary
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("1. Executive Summary", 14, 52);

  doc.setFontSize(9.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(51, 65, 85);
  const summaryText =
    `This report presents the quantum risk exposure and cryptographic readiness evaluation for ${organization.name}. ` +
    `With the emergence of cryptographically relevant quantum computers (CRQC), classical public-key cryptography (RSA, ECC, ECDSA, Diffie-Hellman) ` +
    `faces existential vulnerabilities via Shor's algorithm. Organizations must prepare post-quantum cryptographic (PQC) transitions ` +
    `to protect against 'Harvest Now, Decrypt Later' (HNDL) data compromise.`;
  doc.text(doc.splitTextToSize(summaryText, 182), 14, 60);

  // Key Metrics Banner Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, 78, 182, 40, 3, 3, "FD");

  // Readiness Score Circle / Stat
  doc.setTextColor(6, 182, 212);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text(`${readiness.overallScore}/100`, 22, 95);

  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text("QUANTUM READINESS", 22, 102);

  // Divider
  doc.setDrawColor(203, 213, 225);
  doc.line(75, 82, 75, 114);

  // Sub-scores
  doc.setFontSize(9);
  doc.setTextColor(30, 41, 59);
  doc.text(`• PQC Adoption: ${readiness.pqcAdoptionScore}%`, 82, 88);
  doc.text(`• Risk Mitigation: ${readiness.riskMitigationScore}%`, 82, 95);
  doc.text(`• Crypto-Agility: ${cryptoAgility.overallScore}/100`, 82, 102);
  doc.text(`• Migration Progress: ${readiness.migrationProgressScore}%`, 82, 109);

  // Risk Distribution Table
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text("2. Cryptographic Inventory & Risk Distribution", 14, 130);

  autoTable(doc, {
    startY: 136,
    head: [["Risk Classification", "Asset Count", "Vulnerability Mechanism", "Target PQC Replacement"]],
    body: [
      ["Critical / High Risk", `${riskDistribution.critical + riskDistribution.high}`, "Shor's Algorithm (Integer Factorization / Discrete Log)", "ML-KEM-768 / ML-DSA-65 / Hybrid"],
      ["Medium Risk", `${riskDistribution.medium}`, "Grover's Key Halving / Weak Symmetric (128-bit)", "AES-256 / SHA-384"],
      ["Low Risk", `${riskDistribution.low}`, "Sufficient Grover Security Margin (256-bit Symmetric)", "Maintain AES-256"],
      ["Post-Quantum Ready", `${riskDistribution.pqcReady}`, "Lattice-based / Hash-based Standard (FIPS 203/204)", "Standardized PQC (FIPS 203/204)"],
    ],
    theme: "striped",
    headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: "bold" },
    styles: { fontSize: 8.5 },
  });

  // Section 3: High Risk Assets Spotlight
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lastTableY = (doc as any).lastAutoTable.finalY || 180;
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text("3. High-Priority Vulnerable Assets", 14, lastTableY + 12);

  const highRiskAssets = assets
    .filter((a) => a.profile?.quantumRiskLevel === "HIGH" || a.profile?.quantumRiskLevel === "CRITICAL")
    .slice(0, 5);

  autoTable(doc, {
    startY: lastTableY + 18,
    head: [["Asset Name", "Type", "Algorithm", "Exposure", "Quantum Risk", "Migration Recommendation"]],
    body: highRiskAssets.map((a) => [
      a.name,
      a.type,
      `${a.algorithm} (${a.keySize}-bit)`,
      a.exposure,
      `${a.profile?.quantumRiskScore || 80}/100 (${a.profile?.quantumRiskLevel || "HIGH"})`,
      a.type.includes("VPN") || a.type.includes("Web")
        ? "Deploy Hybrid X25519+ML-KEM-768"
        : a.type.includes("Sign") || a.type.includes("Auth")
        ? "Migrate to ML-DSA-65 / SLH-DSA"
        : "Evaluate FIPS 203 ML-KEM-768",
    ]),
    theme: "grid",
    headStyles: { fillColor: [239, 68, 68], textColor: [255, 255, 255] },
    styles: { fontSize: 8 },
  });

  // Page 2: Migration Roadmap & Crypto-Agility Recommendations
  doc.addPage();

  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 24, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Post-Quantum Migration Roadmap & Crypto-Agility Governance", 14, 16);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(13);
  doc.text("4. 6-Phase Post-Quantum Migration Strategy", 14, 34);

  autoTable(doc, {
    startY: 40,
    head: [["Phase", "Milestone Title", "Target Focus", "NIST / Industry Standard"]],
    body: [
      ["Phase 1", "Discovery & Inventory", "Comprehensive catalog of all public keys, symmetric keys, and certificates.", "NIST SP 800-227 / NSA Guidance"],
      ["Phase 2", "Vulnerability & Threat Modeling", "Harvest Now Decrypt Later audit; Mosca's Theorem (X+Y>Z) data mapping.", "NIST IR 8547 / CNSA 2.0"],
      ["Phase 3", "High-Priority Hybrid Pilots", "Deploy hybrid key exchange on perimeter reverse proxies and VPN gateways.", "FIPS 203 (ML-KEM) / IETF TLS 1.3"],
      ["Phase 4", "Enterprise-Wide Rollout", "Upgrade authentication servers, code signing, and internal microservices.", "FIPS 204 (ML-DSA) / FIPS 205"],
      ["Phase 5", "Legacy Retirement", "Decommission classical RSA-2048 and ECC certificate hierarchies.", "CNSA 2.0 Timeline (2030-2033)"],
      ["Phase 6", "Continuous Crypto-Agility", "Integrate automated CI/CD cipher-suite scanners and dynamic PKI rotation.", "NIST Post-Quantum Best Practices"],
    ],
    theme: "striped",
    headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255] },
    styles: { fontSize: 8.5 },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const page2TableY = (doc as any).lastAutoTable.finalY || 110;

  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(15, 23, 42);
  doc.text("5. Crypto-Agility Findings & Recommendations", 14, page2TableY + 12);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(51, 65, 85);

  let currentY = page2TableY + 20;
  doc.setFont("helvetica", "bold");
  doc.text("Identified Weaknesses:", 14, currentY);
  doc.setFont("helvetica", "normal");
  currentY += 6;

  for (const w of cryptoAgility.weaknesses) {
    doc.text(`• ${w}`, 18, currentY);
    currentY += 6;
  }

  currentY += 4;
  doc.setFont("helvetica", "bold");
  doc.text("Strategic Recommendations:", 14, currentY);
  doc.setFont("helvetica", "normal");
  currentY += 6;

  for (const r of cryptoAgility.recommendations) {
    doc.text(`• ${r}`, 18, currentY);
    currentY += 6;
  }

  // Footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Quantum Security Scanner & Migration Advisor | Page ${i} of ${totalPages} | Confidential`,
      14,
      288
    );
  }

  return doc;
}
