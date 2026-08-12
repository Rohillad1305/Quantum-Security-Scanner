import Papa from "papaparse";
import { Criticality, Exposure, DataSensitivity, MigrationStatus } from "@/types/asset";

export interface ParsedAssetConfig {
  name: string;
  type: string;
  environment: string;
  owner: string;
  criticality: Criticality;
  algorithm: string;
  keySize: number;
  protocol: string;
  exposure: Exposure;
  dataSensitivity: DataSensitivity;
  migrationStatus: MigrationStatus;
  description?: string;
  cryptoAgilityScore: number;
}

export function parseAssetConfiguration(fileContent: string, fileName: string): ParsedAssetConfig[] {
  const isJson = fileName.toLowerCase().endsWith(".json") || fileContent.trim().startsWith("[");

  if (isJson) {
    try {
      const parsed = JSON.parse(fileContent);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      return items.map((item, index) => validateAndNormalizeAssetConfig(item, index + 1));
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "JSON syntax error";
      throw new Error(`Failed to parse JSON configuration file: ${errMsg}`);
    }
  }

  // Parse CSV
  const parseResult = Papa.parse<Record<string, string>>(fileContent, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true,
  });

  if (parseResult.errors && parseResult.errors.length > 0) {
    throw new Error(`CSV parsing error on line ${parseResult.errors[0].row}: ${parseResult.errors[0].message}`);
  }

  if (!parseResult.data || parseResult.data.length === 0) {
    throw new Error("CSV file contains no valid asset rows.");
  }

  return parseResult.data.map((row, index) => validateAndNormalizeAssetConfig(row, index + 1));
}

function validateAndNormalizeAssetConfig(raw: Record<string, unknown>, rowNum: number): ParsedAssetConfig {
  const name = String(raw.name || raw.assetName || raw.Asset || `Asset-${rowNum}`).trim();
  const type = String(raw.type || raw.assetType || raw.Type || "Web Server").trim();
  const environment = normalizeEnvironment(String(raw.environment || raw.Environment || "Production"));
  const owner = String(raw.owner || raw.Owner || raw.team || "SecOps Team").trim();
  const criticality = normalizeCriticality(String(raw.criticality || raw.Criticality || "HIGH"));
  const algorithm = String(raw.algorithm || raw.Algorithm || raw.cipher || "RSA-2048").trim();
  const keySize = Number(raw.keySize || raw.KeySize || raw.bits || extractKeySizeFromAlgorithm(algorithm) || 2048);
  const protocol = String(raw.protocol || raw.Protocol || "TLS 1.3").trim();
  const exposure = normalizeExposure(String(raw.exposure || raw.Exposure || "PUBLIC"));
  const dataSensitivity = normalizeSensitivity(String(raw.dataSensitivity || raw.Sensitivity || "CONFIDENTIAL"));
  const migrationStatus = normalizeMigrationStatus(String(raw.migrationStatus || raw.Status || "NOT_STARTED"));
  const description = raw.description ? String(raw.description).trim() : undefined;
  const cryptoAgilityScore = Math.min(100, Math.max(0, Number(raw.cryptoAgilityScore || 50)));

  return {
    name,
    type,
    environment,
    owner,
    criticality,
    algorithm,
    keySize,
    protocol,
    exposure,
    dataSensitivity,
    migrationStatus,
    description,
    cryptoAgilityScore,
  };
}

function extractKeySizeFromAlgorithm(algo: string): number {
  const match = algo.match(/\d+/);
  return match ? parseInt(match[0], 10) : 2048;
}

function normalizeCriticality(val: string): Criticality {
  const u = val.toUpperCase();
  if (u.includes("CRIT")) return "CRITICAL";
  if (u.includes("MED")) return "MEDIUM";
  if (u.includes("LOW")) return "LOW";
  return "HIGH";
}

function normalizeExposure(val: string): Exposure {
  const u = val.toUpperCase();
  if (u.includes("INT")) return "INTERNAL";
  if (u.includes("DMZ")) return "DMZ";
  if (u.includes("PART")) return "PARTNER";
  return "PUBLIC";
}

function normalizeSensitivity(val: string): DataSensitivity {
  const u = val.toUpperCase();
  if (u.includes("REST")) return "RESTRICTED";
  if (u.includes("INT")) return "INTERNAL";
  if (u.includes("PUB")) return "PUBLIC";
  return "CONFIDENTIAL";
}

function normalizeMigrationStatus(val: string): MigrationStatus {
  const u = val.toUpperCase();
  if (u.includes("COMP")) return "COMPLETED";
  if (u.includes("PROG") || u.includes("IN_")) return "IN_PROGRESS";
  if (u.includes("BLOCK")) return "BLOCKED";
  return "NOT_STARTED";
}

function normalizeEnvironment(val: string): string {
  const u = val.toLowerCase();
  if (u.includes("stag")) return "Staging";
  if (u.includes("dmz")) return "DMZ";
  if (u.includes("int")) return "Internal";
  if (u.includes("dev")) return "Development";
  return "Production";
}
