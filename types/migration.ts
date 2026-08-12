import { MigrationStatus } from "./asset";

export type TaskPriority = "P1" | "P2" | "P3" | "P4";

export interface MigrationTask {
  id: string;
  migrationPlanId: string;
  assetId?: string | null;
  phase: string;
  title: string;
  description?: string | null;
  priority: TaskPriority;
  owner: string;
  status: MigrationStatus;
  deadline?: Date | string | null;
  estimatedHours: number;
  actualHours?: number | null;
  createdAt: Date | string;
  updatedAt: Date | string;
  assetName?: string;
  currentAlgorithm?: string;
}

export interface MigrationPlan {
  id: string;
  organizationId: string;
  name: string;
  description?: string | null;
  targetReadinessScore: number;
  status: MigrationStatus;
  startedAt?: Date | string | null;
  completedAt?: Date | string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
  tasks?: MigrationTask[];
}

export interface PQCRecommendation {
  assetId: string;
  assetName: string;
  currentAlgorithm: string;
  keySize: number;
  riskLevel: string;
  priority: TaskPriority;
  recommendedAlgorithm: string;
  nistStandard: string;
  strategy: "HYBRID_KEY_EXCHANGE" | "STATELESS_SIGNATURE" | "LATTICE_SIGNATURE" | "SYMMETRIC_UPGRADE" | "PQC_KEM";
  reason: string;
  migrationComplexity: "LOW" | "MEDIUM" | "HIGH";
  suggestedPhase: string;
}
