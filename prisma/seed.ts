import { PrismaClient, Criticality, Exposure, DataSensitivity, MigrationStatus, Role, TaskPriority } from "@prisma/client";
import bcrypt from "bcryptjs";
import { calculateQuantumRisk } from "../lib/quantum/risk-engine";

const prisma = new PrismaClient();

export async function seedDemoData() {
  console.log("Seeding Quantum Security Scanner demo database...");

  // 1. Clean existing demo data if present
  const existingOrg = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  });

  if (existingOrg) {
    await prisma.organization.delete({ where: { id: existingOrg.id } });
  }

  // 2. Create Organization
  const org = await prisma.organization.create({
    data: {
      name: "QuantumTech Solutions",
      industry: "Financial & Cloud Infrastructure",
      description: "Global financial services enterprise operating multi-region cloud workloads and customer banking APIs.",
      complianceFramework: "NIST PQC / CNSA 2.0 / FIPS 203/204",
    },
  });

  // 3. Create Demo Users with Secure Password Hashes
  const salt = await bcrypt.genSalt(10);
  const adminPass = await bcrypt.hash("Admin@123", salt);
  const analystPass = await bcrypt.hash("Analyst@123", salt);
  const viewerPass = await bcrypt.hash("Viewer@123", salt);

  await prisma.user.createMany({
    data: [
      {
        email: "admin@demo.com",
        passwordHash: adminPass,
        name: "Enterprise Admin",
        role: Role.ADMIN,
        organizationId: org.id,
      },
      {
        email: "analyst@demo.com",
        passwordHash: analystPass,
        name: "Quantum Security Analyst",
        role: Role.SECURITY_ANALYST,
        organizationId: org.id,
      },
      {
        email: "viewer@demo.com",
        passwordHash: viewerPass,
        name: "Compliance Auditor",
        role: Role.VIEWER,
        organizationId: org.id,
      },
    ],
  });

  // 4. Create 24 Realistic Cryptographic Assets
  const assetDefinitions = [
    {
      name: "Primary Production Web Server (Edge 01)",
      type: "Web Server",
      environment: "Production",
      owner: "Edge Network Team",
      criticality: Criticality.CRITICAL,
      algorithm: "RSA-2048",
      keySize: 2048,
      protocol: "TLS 1.3",
      exposure: Exposure.PUBLIC,
      dataSensitivity: DataSensitivity.CONFIDENTIAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Public reverse proxy handling customer web portal traffic.",
      cryptoAgilityScore: 45,
    },
    {
      name: "Secondary Web Server (Edge 02)",
      type: "Web Server",
      environment: "Production",
      owner: "Edge Network Team",
      criticality: Criticality.HIGH,
      algorithm: "RSA-3072",
      keySize: 3072,
      protocol: "TLS 1.3",
      exposure: Exposure.PUBLIC,
      dataSensitivity: DataSensitivity.CONFIDENTIAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Failover reverse proxy cluster for web frontends.",
      cryptoAgilityScore: 50,
    },
    {
      name: "Corporate Enterprise VPN Gateway",
      type: "VPN Gateway",
      environment: "Production",
      owner: "SecOps Infrastructure",
      criticality: Criticality.CRITICAL,
      algorithm: "ECC P-256",
      keySize: 256,
      protocol: "IPsec / IKEv2",
      exposure: Exposure.PUBLIC,
      dataSensitivity: DataSensitivity.RESTRICTED,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Global employee remote access gateway. Key exchange vulnerable to Shor's discrete log attack.",
      cryptoAgilityScore: 40,
    },
    {
      name: "Core Banking API Gateway",
      type: "API Gateway",
      environment: "Production",
      owner: "Platform Architecture",
      criticality: Criticality.CRITICAL,
      algorithm: "ECDSA P-256",
      keySize: 256,
      protocol: "mTLS / REST",
      exposure: Exposure.PUBLIC,
      dataSensitivity: DataSensitivity.RESTRICTED,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "High-throughput API gateway routing financial transactions.",
      cryptoAgilityScore: 55,
    },
    {
      name: "Single Sign-On (SSO) Auth Server",
      type: "Authentication Server",
      environment: "Production",
      owner: "Identity & Access Management",
      criticality: Criticality.CRITICAL,
      algorithm: "RSA-2048",
      keySize: 2048,
      protocol: "OIDC / SAML",
      exposure: Exposure.PUBLIC,
      dataSensitivity: DataSensitivity.RESTRICTED,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "OAuth 2.0 and JWT token issuer signing access tokens with classical RSA.",
      cryptoAgilityScore: 45,
    },
    {
      name: "Customer Relational Database (PostgreSQL)",
      type: "Database",
      environment: "Production",
      owner: "Data Engineering",
      criticality: Criticality.CRITICAL,
      algorithm: "AES-256",
      keySize: 256,
      protocol: "TLS 1.3 / AES-GCM",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.RESTRICTED,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Encrypted at rest with AES-256; retains strong 128-bit quantum security margin under Grover's algorithm.",
      cryptoAgilityScore: 65,
    },
    {
      name: "Cloud Object Storage (Encrypted Buckets)",
      type: "Cloud Storage",
      environment: "Production",
      owner: "Cloud Platform",
      criticality: Criticality.HIGH,
      algorithm: "AES-256",
      keySize: 256,
      protocol: "KMS SSE-KMS",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.CONFIDENTIAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Secure object archive for audit records and reports.",
      cryptoAgilityScore: 70,
    },
    {
      name: "Branch Office IoT Gateway Cluster",
      type: "IoT Gateway",
      environment: "Production",
      owner: "IoT Operations",
      criticality: Criticality.MEDIUM,
      algorithm: "ECC P-256",
      keySize: 256,
      protocol: "MQTT / TLS",
      exposure: Exposure.DMZ,
      dataSensitivity: DataSensitivity.INTERNAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Edge telemetry broker embedded on hardware with constrained crypto update mechanism.",
      cryptoAgilityScore: 30,
    },
    {
      name: "Internal PKI Root Certificate Authority",
      type: "Certificate Store",
      environment: "Production",
      owner: "PKI Administrator",
      criticality: Criticality.CRITICAL,
      algorithm: "RSA-4096",
      keySize: 4096,
      protocol: "X.509 PKI",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.RESTRICTED,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Signs all organizational internal TLS certificates with 4096-bit RSA.",
      cryptoAgilityScore: 50,
    },
    {
      name: "CI/CD Code Signing Service",
      type: "Code Signing Service",
      environment: "Production",
      owner: "DevSecOps Team",
      criticality: Criticality.HIGH,
      algorithm: "ECDSA P-384",
      keySize: 384,
      protocol: "Sigstore / Cosign",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.CONFIDENTIAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Signs container images and binary release artifacts.",
      cryptoAgilityScore: 60,
    },
    {
      name: "Legacy Internal Microservice (Billing V1)",
      type: "Application Server",
      environment: "Internal",
      owner: "Legacy Apps Team",
      criticality: Criticality.MEDIUM,
      algorithm: "AES-128",
      keySize: 128,
      protocol: "gRPC",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.INTERNAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Uses 128-bit symmetric encryption; Grover's algorithm reduces effective security to ~64 bits.",
      cryptoAgilityScore: 35,
    },
    {
      name: "Payment Processing Terminal Gateway",
      type: "Payment Terminal",
      environment: "Production",
      owner: "Payment Operations",
      criticality: Criticality.CRITICAL,
      algorithm: "RSA-2048",
      keySize: 2048,
      protocol: "EMV / TLS 1.2",
      exposure: Exposure.PARTNER,
      dataSensitivity: DataSensitivity.RESTRICTED,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Point-of-sale transaction ingress with embedded key exchange.",
      cryptoAgilityScore: 35,
    },
    {
      name: "Staging Post-Quantum KEM Test Server",
      type: "Web Server",
      environment: "Staging",
      owner: "R&D Architecture",
      criticality: Criticality.LOW,
      algorithm: "ML-KEM-768",
      keySize: 768,
      protocol: "TLS 1.3 / FIPS 203",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.INTERNAL,
      migrationStatus: MigrationStatus.COMPLETED,
      description: "Experimental testbed running standardized lattice-based Key Encapsulation (FIPS 203).",
      cryptoAgilityScore: 90,
    },
    {
      name: "Post-Quantum Digital Signature Validator",
      type: "Authentication Server",
      environment: "Staging",
      owner: "R&D Architecture",
      criticality: Criticality.LOW,
      algorithm: "ML-DSA-65",
      keySize: 65,
      protocol: "FIPS 204",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.INTERNAL,
      migrationStatus: MigrationStatus.COMPLETED,
      description: "Digital signature verification pilot for post-quantum PKI.",
      cryptoAgilityScore: 90,
    },
    {
      name: "Hybrid TLS 1.3 Ingress Proxy",
      type: "API Gateway",
      environment: "Staging",
      owner: "Edge Network Team",
      criticality: Criticality.MEDIUM,
      algorithm: "Hybrid X25519+ML-KEM-768",
      keySize: 768,
      protocol: "IETF Hybrid TLS",
      exposure: Exposure.DMZ,
      dataSensitivity: DataSensitivity.INTERNAL,
      migrationStatus: MigrationStatus.COMPLETED,
      description: "Transitional dual-layer key exchange combining classical X25519 and post-quantum ML-KEM-768.",
      cryptoAgilityScore: 95,
    },
    {
      name: "Internal Audit Log Digest Engine",
      type: "Application Server",
      environment: "Internal",
      owner: "SecOps Compliance",
      criticality: Criticality.MEDIUM,
      algorithm: "SHA-256",
      keySize: 256,
      protocol: "Internal Daemon",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.INTERNAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Cryptographic hash verification for immutable tamper-evident logs.",
      cryptoAgilityScore: 75,
    },
    {
      name: "Enterprise File Sync Daemon",
      type: "Application Server",
      environment: "Production",
      owner: "IT Operations",
      criticality: Criticality.HIGH,
      algorithm: "RSA-2048",
      keySize: 2048,
      protocol: "SFTP / SSH",
      exposure: Exposure.PARTNER,
      dataSensitivity: DataSensitivity.CONFIDENTIAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Automated partner batch document exchange over SSH.",
      cryptoAgilityScore: 50,
    },
    {
      name: "Partner B2B Integration Service",
      type: "API Gateway",
      environment: "Production",
      owner: "B2B Engineering",
      criticality: Criticality.HIGH,
      algorithm: "ECDH",
      keySize: 256,
      protocol: "REST / TLS 1.3",
      exposure: Exposure.PARTNER,
      dataSensitivity: DataSensitivity.CONFIDENTIAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Direct partner data feed using ephemeral Diffie-Hellman.",
      cryptoAgilityScore: 55,
    },
    {
      name: "Container Registry Image Store",
      type: "Container Registry",
      environment: "Internal",
      owner: "DevOps Infrastructure",
      criticality: Criticality.HIGH,
      algorithm: "AES-256",
      keySize: 256,
      protocol: "HTTPS / OCI",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.CONFIDENTIAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "Self-hosted Docker and Kubernetes container image repository.",
      cryptoAgilityScore: 65,
    },
    {
      name: "Customer Support Portal Backend",
      type: "Application Server",
      environment: "Production",
      owner: "Customer Engineering",
      criticality: Criticality.MEDIUM,
      algorithm: "RSA-2048",
      keySize: 2048,
      protocol: "HTTPS / TLS 1.3",
      exposure: Exposure.PUBLIC,
      dataSensitivity: DataSensitivity.CONFIDENTIAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "CRM ticketing system with customer inquiry records.",
      cryptoAgilityScore: 55,
    },
    {
      name: "Stateless Hash Signature Testbed",
      type: "Code Signing Service",
      environment: "Development",
      owner: "R&D Architecture",
      criticality: Criticality.LOW,
      algorithm: "SLH-DSA-128s",
      keySize: 128,
      protocol: "FIPS 205",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.PUBLIC,
      migrationStatus: MigrationStatus.COMPLETED,
      description: "Evaluation of stateless hash-based signatures for firmware verification.",
      cryptoAgilityScore: 90,
    },
    {
      name: "Internal DNS Resolver & DNSSEC Validator",
      type: "Application Server",
      environment: "Internal",
      owner: "Network Infrastructure",
      criticality: Criticality.HIGH,
      algorithm: "ECDSA P-256",
      keySize: 256,
      protocol: "DNSSEC",
      exposure: Exposure.INTERNAL,
      dataSensitivity: DataSensitivity.INTERNAL,
      migrationStatus: MigrationStatus.NOT_STARTED,
      description: "DNSSEC zone signing and validation.",
      cryptoAgilityScore: 50,
    },
  ];

  // 5. Insert Assets, compute Risk Profiles & Risk Assessments
  for (const item of assetDefinitions) {
    const asset = await prisma.asset.create({
      data: {
        organizationId: org.id,
        ...item,
      },
    });

    const riskResult = calculateQuantumRisk({
      algorithm: asset.algorithm,
      keySize: asset.keySize,
      criticality: asset.criticality,
      exposure: asset.exposure,
      dataSensitivity: asset.dataSensitivity,
    });

    const isPqc = riskResult.quantumCategory === "PQC_CANDIDATE";

    await prisma.cryptographicProfile.create({
      data: {
        assetId: asset.id,
        isPqcReady: isPqc,
        quantumRiskScore: riskResult.totalScore,
        quantumRiskLevel: riskResult.level,
        reason: riskResult.explanation,
        recommendations: riskResult.recommendations,
      },
    });

    await prisma.riskAssessment.create({
      data: {
        assetId: asset.id,
        score: riskResult.totalScore,
        level: riskResult.level,
        algorithmRiskScore: riskResult.algorithmRiskScore,
        criticalityScore: riskResult.criticalityScore,
        exposureScore: riskResult.exposureScore,
        dataSensitivityScore: riskResult.dataSensitivityScore,
        complexityScore: riskResult.complexityScore,
        explanation: riskResult.explanation,
        recommendations: riskResult.recommendations,
      },
    });
  }

  // 6. Create Migration Plan & Tasks
  const plan = await prisma.migrationPlan.create({
    data: {
      organizationId: org.id,
      name: "QuantumTech Post-Quantum Migration Strategy 2026-2029",
      description: "Enterprise cryptographic transition roadmap aligned with NIST FIPS 203/204 and NSA CNSA 2.0 guidance.",
      targetReadinessScore: 85.0,
      status: MigrationStatus.IN_PROGRESS,
      startedAt: new Date(),
    },
  });

  await prisma.migrationTask.createMany({
    data: [
      {
        migrationPlanId: plan.id,
        phase: "Phase 1 - Discovery & Inventory",
        title: "Complete Enterprise Cryptographic Discovery & Asset Inventory",
        description: "Catalog all public-key endpoints, cipher suites, and key management systems across production and staging.",
        priority: TaskPriority.P1,
        owner: "SecOps Lead",
        status: MigrationStatus.COMPLETED,
        estimatedHours: 40,
        actualHours: 36,
      },
      {
        migrationPlanId: plan.id,
        phase: "Phase 1 - Discovery & Inventory",
        title: "Catalog X.509 Certificate Expiration & Algorithm Hierarchies",
        description: "Audit internal and external PKI certificate chains to evaluate root CA quantum vulnerability.",
        priority: TaskPriority.P2,
        owner: "PKI Administrator",
        status: MigrationStatus.COMPLETED,
        estimatedHours: 30,
        actualHours: 28,
      },
      {
        migrationPlanId: plan.id,
        phase: "Phase 2 - Risk Assessment",
        title: "Harvest Now Decrypt Later (HNDL) Exposure Audit",
        description: "Identify all data flows with confidentiality lifespan > 5 years encrypted with RSA or ECC.",
        priority: TaskPriority.P1,
        owner: "Chief Information Security Officer",
        status: MigrationStatus.COMPLETED,
        estimatedHours: 35,
        actualHours: 35,
      },
      {
        migrationPlanId: plan.id,
        phase: "Phase 3 - High-Priority Pilots",
        title: "Deploy Hybrid PQC Pilot on Edge Reverse Proxy (Edge 01)",
        description: "Transition Edge 01 from RSA-2048 to Hybrid X25519+ML-KEM-768 in accordance with FIPS 203.",
        priority: TaskPriority.P1,
        owner: "Edge Network Team",
        status: MigrationStatus.NOT_STARTED,
        estimatedHours: 60,
      },
      {
        migrationPlanId: plan.id,
        phase: "Phase 3 - High-Priority Pilots",
        title: "Upgrade Corporate VPN Gateway to Hybrid Post-Quantum Key Exchange",
        description: "Transition IPsec/IKEv2 gateway from ECC P-256 to ML-KEM-768 hybrid key exchange.",
        priority: TaskPriority.P1,
        owner: "SecOps Infrastructure",
        status: MigrationStatus.NOT_STARTED,
        estimatedHours: 50,
      },
      {
        migrationPlanId: plan.id,
        phase: "Phase 4 - Enterprise Rollout",
        title: "Migrate Banking API Gateway to Post-Quantum Signature Verification",
        description: "Update mTLS and API signing certificates from ECDSA to ML-DSA-65 (FIPS 204).",
        priority: TaskPriority.P2,
        owner: "Platform Architecture",
        status: MigrationStatus.NOT_STARTED,
        estimatedHours: 45,
      },
      {
        migrationPlanId: plan.id,
        phase: "Phase 4 - Enterprise Rollout",
        title: "Upgrade SSO Token Signing to ML-DSA-65",
        description: "Transition OAuth JWT signing keys from RSA-2048 to lattice-based ML-DSA signatures.",
        priority: TaskPriority.P2,
        owner: "IAM Team",
        status: MigrationStatus.NOT_STARTED,
        estimatedHours: 40,
      },
      {
        migrationPlanId: plan.id,
        phase: "Phase 5 - Legacy Retirement",
        title: "Deprecate Non-Agile Classical TLS 1.2 Cipher Suites",
        description: "Disable RSA-1024, RSA-2048, and legacy ECC across perimeter load balancers.",
        priority: TaskPriority.P2,
        owner: "Network Operations",
        status: MigrationStatus.NOT_STARTED,
        estimatedHours: 25,
      },
      {
        migrationPlanId: plan.id,
        phase: "Phase 6 - Continuous Agility",
        title: "Embed Automated Crypto-Agility Scanners in CI/CD Pipelines",
        description: "Enforce automated static cipher-suite scanning to prevent regression into legacy classical algorithms.",
        priority: TaskPriority.P3,
        owner: "DevSecOps Lead",
        status: MigrationStatus.NOT_STARTED,
        estimatedHours: 30,
      },
    ],
  });

  // 7. Seed Sample Audit Logs
  await prisma.auditLog.createMany({
    data: [
      {
        organizationId: org.id,
        userEmail: "admin@demo.com",
        action: "ORGANIZATION_INITIALIZED",
        entity: "Organization",
        entityId: org.id,
        metadata: { name: org.name, totalAssets: assetDefinitions.length },
      },
      {
        organizationId: org.id,
        userEmail: "analyst@demo.com",
        action: "INVENTORY_SCAN_COMPLETED",
        entity: "Scan",
        metadata: { scannedAssets: assetDefinitions.length, baselineCalculated: true },
      },
    ],
  });

  console.log(`Demo organization "${org.name}" seeded successfully with ${assetDefinitions.length} assets.`);
  return { organizationId: org.id };
}

declare const require: any;
declare const module: any;
declare const process: any;

if (typeof require !== "undefined" && require.main === module) {
  seedDemoData()
    .catch((e: unknown) => {
      console.error(e);
      if (typeof process !== "undefined") {
        process.exit(1);
      }
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
