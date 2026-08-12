"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Server, Save, ArrowLeft } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ASSET_TYPES, ENVIRONMENTS } from "@/lib/constants";
import { Asset } from "@/types/asset";

interface AssetFormProps {
  initialData?: Asset;
  organizationId: string;
}

export function AssetForm({ initialData, organizationId }: AssetFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    type: initialData?.type || "Web Server",
    environment: initialData?.environment || "Production",
    owner: initialData?.owner || "SecOps Team",
    criticality: initialData?.criticality || "HIGH",
    algorithm: initialData?.algorithm || "RSA-2048",
    keySize: initialData?.keySize || 2048,
    protocol: initialData?.protocol || "TLS 1.3",
    exposure: initialData?.exposure || "PUBLIC",
    dataSensitivity: initialData?.dataSensitivity || "CONFIDENTIAL",
    migrationStatus: initialData?.migrationStatus || "NOT_STARTED",
    cryptoAgilityScore: initialData?.cryptoAgilityScore || 50,
    description: initialData?.description || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const url = initialData ? `/api/assets/${initialData.id}` : "/api/assets";
      const method = initialData ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          organizationId,
          keySize: Number(formData.keySize),
          cryptoAgilityScore: Number(formData.cryptoAgilityScore),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save asset");
      }

      router.push("/assets");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="border-slate-800 bg-slate-900/90 shadow-2xl max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Server className="h-5 w-5 text-cyan-400" />
              {initialData ? "Edit Cryptographic Asset" : "Register New Cryptographic Asset"}
            </CardTitle>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => router.push("/assets")}
              className="gap-1 text-xs text-slate-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Inventory
            </Button>
          </div>
          <CardDescription>
            Document cryptographic parameters, network exposure, and data sensitivity for quantum risk assessment.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4 text-xs">
          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-3 text-red-400">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Asset Name */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Asset Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Production Web Reverse Proxy"
                required
              />
            </div>

            {/* Asset Type */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Asset Type *</label>
              <Select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                {ASSET_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </Select>
            </div>

            {/* Environment */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Environment *</label>
              <Select
                value={formData.environment}
                onChange={(e) => setFormData({ ...formData, environment: e.target.value })}
              >
                {ENVIRONMENTS.map((env) => (
                  <option key={env} value={env}>{env}</option>
                ))}
              </Select>
            </div>

            {/* Owner Team */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Owner Team / Lead *</label>
              <Input
                value={formData.owner}
                onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                placeholder="e.g. Edge Infrastructure Team"
                required
              />
            </div>

            {/* Cryptographic Algorithm */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Cryptographic Algorithm *</label>
              <Select
                value={formData.algorithm}
                onChange={(e) => setFormData({ ...formData, algorithm: e.target.value })}
              >
                <option value="RSA-2048">RSA-2048 (Classical Public Key)</option>
                <option value="RSA-3072">RSA-3072 (Classical Public Key)</option>
                <option value="RSA-4096">RSA-4096 (Classical Public Key)</option>
                <option value="ECC P-256">ECC P-256 (Elliptic Curve)</option>
                <option value="ECDSA P-256">ECDSA P-256 (Digital Signatures)</option>
                <option value="ECDH">ECDH (Diffie-Hellman Key Exchange)</option>
                <option value="AES-128">AES-128 (Symmetric Cipher)</option>
                <option value="AES-256">AES-256 (Symmetric Cipher - Grover Margin)</option>
                <option value="SHA-256">SHA-256 (Cryptographic Hash)</option>
                <option value="ML-KEM-768">ML-KEM-768 (Standardized PQC KEM - FIPS 203)</option>
                <option value="ML-DSA-65">ML-DSA-65 (Standardized PQC Signature - FIPS 204)</option>
                <option value="SLH-DSA-128s">SLH-DSA-128s (Stateless Hash Signature - FIPS 205)</option>
                <option value="Hybrid X25519+ML-KEM-768">Hybrid X25519 + ML-KEM-768 (Hybrid TLS)</option>
              </Select>
            </div>

            {/* Key Size */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Key Size (bits) *</label>
              <Input
                type="number"
                value={formData.keySize}
                onChange={(e) => setFormData({ ...formData, keySize: Number(e.target.value) })}
                required
              />
            </div>

            {/* Protocol */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Transport / Protocol *</label>
              <Input
                value={formData.protocol}
                onChange={(e) => setFormData({ ...formData, protocol: e.target.value })}
                placeholder="e.g. TLS 1.3, IPsec, SSH, mTLS"
                required
              />
            </div>

            {/* Network Exposure */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Network Exposure *</label>
              <Select
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                value={formData.exposure as any}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(e) => setFormData({ ...formData, exposure: e.target.value as any })}
              >
                <option value="PUBLIC">Public Internet (Highest Risk of HNDL)</option>
                <option value="PARTNER">Partner / B2B DMZ</option>
                <option value="DMZ">DMZ / Edge Subnet</option>
                <option value="INTERNAL">Internal Network Only</option>
              </Select>
            </div>

            {/* Criticality */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Asset Criticality *</label>
              <Select
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                value={formData.criticality as any}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(e) => setFormData({ ...formData, criticality: e.target.value as any })}
              >
                <option value="CRITICAL">Critical (Tier 1 Core Service)</option>
                <option value="HIGH">High (Important Production)</option>
                <option value="MEDIUM">Medium (Internal Operational)</option>
                <option value="LOW">Low (Development / Testing)</option>
              </Select>
            </div>

            {/* Data Sensitivity */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Data Sensitivity *</label>
              <Select
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                value={formData.dataSensitivity as any}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(e) => setFormData({ ...formData, dataSensitivity: e.target.value as any })}
              >
                <option value="RESTRICTED">Restricted (Financial / PII / &gt;10 yr lifespan)</option>
                <option value="CONFIDENTIAL">Confidential (Internal Business Data)</option>
                <option value="INTERNAL">Internal (Standard Logs / Telemetry)</option>
                <option value="PUBLIC">Public (Non-sensitive)</option>
              </Select>
            </div>

            {/* Crypto-Agility Score */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Crypto-Agility Index (0-100)</label>
              <Input
                type="number"
                min={0}
                max={100}
                value={formData.cryptoAgilityScore}
                onChange={(e: any) => setFormData({ ...formData, cryptoAgilityScore: Number(e.target.value) })}
              />
            </div>

            {/* Migration Status */}
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Migration Status</label>
              <Select
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                value={formData.migrationStatus as any}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(e: any) => setFormData({ ...formData, migrationStatus: e.target.value as any })}
              >
                <option value="NOT_STARTED">Not Started</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed (PQC Upgraded)</option>
                <option value="BLOCKED">Blocked</option>
              </Select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5 pt-2">
            <label className="text-slate-300 font-medium">Asset Description</label>
            <textarea
              className="w-full h-20 rounded-md border border-slate-700 bg-slate-950/60 p-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              placeholder="Describe cryptographic function and data sensitivity context..."
              value={formData.description}
              onChange={(e: any) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </CardContent>

        <CardFooter className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => router.push("/assets")}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="sm"
            variant="quantum"
            disabled={isSubmitting}
            className="gap-1.5"
          >
            <Save className="h-4 w-4" />
            {isSubmitting ? "Saving..." : initialData ? "Update Asset" : "Register Asset"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
