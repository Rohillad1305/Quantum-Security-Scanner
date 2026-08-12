import { Asset } from "@/types/asset";
import { getRecommendationForAsset } from "../quantum/pqc-recommendations";
import { TaskPriority } from "@/types/migration";

export interface GeneratedRoadmapTask {
  phase: string;
  title: string;
  description: string;
  priority: TaskPriority;
  owner: string;
  estimatedHours: number;
  assetId?: string;
}

export function generateRoadmapFromAssets(assets: Asset[]): GeneratedRoadmapTask[] {
  const tasks: GeneratedRoadmapTask[] = [];

  // Phase 1: Cryptographic Inventory & Discovery
  tasks.push({
    phase: "Phase 1 - Discovery & Inventory",
    title: "Complete Cryptographic Asset Discovery & Classification",
    description: "Audit all organizational endpoints, certificates, databases, and APIs for public-key dependencies and key lengths.",
    priority: "P1",
    owner: "SecOps Lead",
    estimatedHours: 40,
  });

  tasks.push({
    phase: "Phase 1 - Discovery & Inventory",
    title: "Catalog X.509 Certificate Expiration & Algorithm Hierarchies",
    description: "Map internal and external PKI certificate chains to evaluate root CA quantum readiness and migration bottlenecks.",
    priority: "P2",
    owner: "PKI Administrator",
    estimatedHours: 30,
  });

  // Phase 2: Quantum Risk Assessment & Threat Modeling
  tasks.push({
    phase: "Phase 2 - Risk Assessment",
    title: "Execute Harvest Now Decrypt Later (HNDL) Data Exposure Audit",
    description: "Identify all confidential data streams with shelf life > 5 years currently encrypted with classical RSA or ECC.",
    priority: "P1",
    owner: "Chief Information Security Officer",
    estimatedHours: 35,
  });

  tasks.push({
    phase: "Phase 2 - Risk Assessment",
    title: "Evaluate Cryptographic Agility & Hardcoded Algorithm Dependencies",
    description: "Analyze code repositories and deployment manifests for hardcoded cipher suites and non-agile key management routines.",
    priority: "P2",
    owner: "AppSec Team",
    estimatedHours: 45,
  });

  // Phase 3: Critical Asset Prioritization & PQC Hybrid Pilots (Derived directly from assets)
  for (const asset of assets) {
    const rec = getRecommendationForAsset(asset);

    if (rec.priority === "P1") {
      tasks.push({
        phase: "Phase 3 - High-Priority Pilots",
        title: `Deploy Hybrid PQC Pilot on ${asset.name} (${asset.type})`,
        description: `Upgrade ${asset.algorithm} (${asset.protocol}) to ${rec.recommendedAlgorithm} (${rec.nistStandard}). ${rec.reason}`,
        priority: "P1",
        owner: asset.owner || "Infrastructure Team",
        estimatedHours: 60,
        assetId: asset.id,
      });
    } else if (rec.priority === "P2") {
      tasks.push({
        phase: "Phase 4 - Enterprise Rollout",
        title: `Migrate ${asset.name} to Quantum-Resistant Standard`,
        description: `Transition from ${asset.algorithm} to ${rec.recommendedAlgorithm}. ${rec.reason}`,
        priority: "P2",
        owner: asset.owner || "Platform Engineering",
        estimatedHours: 50,
        assetId: asset.id,
      });
    }
  }

  // Phase 5: Legacy Decommissioning & Retirement
  tasks.push({
    phase: "Phase 5 - Legacy Retirement",
    title: "Deprecate Non-Agile Classical TLS 1.2 Cipher Suites",
    description: "Decommission RSA-1024, RSA-2048, and legacy ECC ciphers across load balancers and perimeter reverse proxies.",
    priority: "P2",
    owner: "Network Operations",
    estimatedHours: 25,
  });

  // Phase 6: Continuous Agility & PQC Governance
  tasks.push({
    phase: "Phase 6 - Continuous Agility",
    title: "Implement CI/CD Automated Crypto-Agility Scanners",
    description: "Embed automated cryptographic linting in deployment pipelines to prevent regression into non-quantum-safe algorithms.",
    priority: "P3",
    owner: "DevSecOps Lead",
    estimatedHours: 30,
  });

  return tasks;
}
