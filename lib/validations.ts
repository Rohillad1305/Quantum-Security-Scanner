import { z } from "zod";

export const assetSchema = z.object({
  name: z.string().min(2, "Asset name must be at least 2 characters").max(100),
  type: z.string().min(2, "Asset type is required"),
  environment: z.enum(["Production", "Staging", "DMZ", "Internal", "Development"]),
  owner: z.string().min(2, "Owner name or team is required"),
  criticality: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  algorithm: z.string().min(2, "Cryptographic algorithm is required"),
  keySize: z.coerce.number().int().min(1, "Key size must be a positive integer"),
  protocol: z.string().min(2, "Protocol is required"),
  exposure: z.enum(["INTERNAL", "DMZ", "PARTNER", "PUBLIC"]),
  dataSensitivity: z.enum(["PUBLIC", "INTERNAL", "CONFIDENTIAL", "RESTRICTED"]),
  migrationStatus: z.enum(["NOT_STARTED", "IN_PROGRESS", "COMPLETED", "BLOCKED"]).default("NOT_STARTED"),
  description: z.string().optional().nullable(),
  cryptoAgilityScore: z.coerce.number().min(0).max(100).default(50),
});

export const organizationSchema = z.object({
  name: z.string().min(2, "Organization name is required"),
  industry: z.string().default("Financial & Cloud Services"),
  description: z.string().optional().nullable(),
  complianceFramework: z.string().default("NIST PQC / CNSA 2.0"),
});

export const userLoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const userCreateSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["ADMIN", "SECURITY_ANALYST", "VIEWER"]),
  organizationId: z.string().optional().nullable(),
});

export const migrationTaskUpdateSchema = z.object({
  status: z.enum(["NOT_STARTED", "IN_PROGRESS", "COMPLETED", "BLOCKED"]),
  actualHours: z.coerce.number().optional().nullable(),
  owner: z.string().optional(),
  deadline: z.string().optional().nullable(),
});

export const scanRequestSchema = z.object({
  assetId: z.string().optional().nullable(),
  scanType: z.enum(["MANUAL", "FILE_IMPORT", "CERTIFICATE"]),
  rawInput: z.string().optional().nullable(),
});

export const systemSettingSchema = z.object({
  key: z.string(),
  value: z.string(),
  description: z.string().optional().nullable(),
});
