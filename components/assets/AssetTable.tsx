"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Eye,
  Edit2,
  Trash2,
  Radio,
  ArrowUpDown,
  CheckCircle2,
  AlertOctagon,
  Shield,
  Layers,
} from "lucide-react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Asset } from "@/types/asset";
import { AssetDetails } from "./AssetDetails";

interface AssetTableProps {
  assets: Asset[];
  onRefresh?: () => void;
}

export function AssetTable({ assets, onRefresh }: AssetTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [riskFilter, setRiskFilter] = useState("ALL");
  const [envFilter, setEnvFilter] = useState("ALL");
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [isScanningId, setIsScanningId] = useState<string | null>(null);

  // Filter logic
  const filtered = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.algorithm.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.type.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === "ALL" || asset.type === typeFilter;
    const matchesEnv = envFilter === "ALL" || asset.environment === envFilter;

    const riskLevel = asset.profile?.quantumRiskLevel || "HIGH";
    const matchesRisk = riskFilter === "ALL" || riskLevel === riskFilter;

    return matchesSearch && matchesType && matchesEnv && matchesRisk;
  });

  async function handleQuickScan(assetId: string) {
    setIsScanningId(assetId);
    try {
      const res = await fetch("/api/scans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assetId, scanType: "MANUAL" }),
      });
      if (res.ok) {
        onRefresh?.();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsScanningId(null);
    }
  }

  async function handleDelete(assetId: string) {
    if (!confirm("Are you sure you want to delete this asset?")) return;
    try {
      const res = await fetch(`/api/assets/${assetId}`, { method: "DELETE" });
      if (res.ok) {
        onRefresh?.();
      }
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <Input
            placeholder="Search assets, algorithms, owners..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-9 text-xs"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {/* Type Filter */}
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-36 h-9 text-xs"
          >
            <option value="ALL">All Asset Types</option>
            <option value="Web Server">Web Server</option>
            <option value="API Gateway">API Gateway</option>
            <option value="Database">Database</option>
            <option value="VPN Gateway">VPN Gateway</option>
            <option value="Authentication Server">Auth Server</option>
            <option value="IoT Gateway">IoT Gateway</option>
            <option value="Certificate Store">Certificate Store</option>
          </Select>

          {/* Risk Filter */}
          <Select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="w-36 h-9 text-xs"
          >
            <option value="ALL">All Risk Levels</option>
            <option value="CRITICAL">Critical Risk</option>
            <option value="HIGH">High Risk</option>
            <option value="MEDIUM">Medium Risk</option>
            <option value="LOW">Low Risk</option>
          </Select>

          {/* Environment Filter */}
          <Select
            value={envFilter}
            onChange={(e) => setEnvFilter(e.target.value)}
            className="w-36 h-9 text-xs"
          >
            <option value="ALL">All Environments</option>
            <option value="Production">Production</option>
            <option value="Staging">Staging</option>
            <option value="DMZ">DMZ</option>
            <option value="Internal">Internal</option>
          </Select>
        </div>
      </div>

      {/* Asset Table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Asset Name</TableHead>
            <TableHead>Type / Env</TableHead>
            <TableHead>Current Algorithm</TableHead>
            <TableHead>Exposure</TableHead>
            <TableHead>Quantum Risk</TableHead>
            <TableHead>Agility Score</TableHead>
            <TableHead>Migration</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-10 text-slate-500 text-xs">
                No matching cryptographic assets found.
              </TableCell>
            </TableRow>
          ) : (
            filtered.map((asset) => {
              const riskLevel = asset.profile?.quantumRiskLevel || "HIGH";
              const riskScore = asset.profile?.quantumRiskScore ?? 75;
              const isPqc =
                asset.profile?.isPqcReady ||
                asset.algorithm.includes("ML-") ||
                asset.algorithm.includes("SLH-") ||
                asset.algorithm.includes("Hybrid");

              const riskBadgeVariant = isPqc
                ? "pqc"
                : riskLevel === "CRITICAL"
                ? "critical"
                : riskLevel === "HIGH"
                ? "high"
                : riskLevel === "MEDIUM"
                ? "medium"
                : "low";

              return (
                <TableRow key={asset.id} className="hover:bg-slate-900/60">
                  {/* Name & Owner */}
                  <TableCell className="font-semibold text-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-slate-900 border border-slate-800 text-cyan-400">
                        <Shield className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold">{asset.name}</div>
                        <div className="text-[10px] text-slate-500">{asset.owner}</div>
                      </div>
                    </div>
                  </TableCell>

                  {/* Type / Environment */}
                  <TableCell>
                    <div className="text-xs text-slate-300">{asset.type}</div>
                    <div className="text-[10px] text-slate-500">{asset.environment}</div>
                  </TableCell>

                  {/* Algorithm & Key Size */}
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono font-medium text-slate-200">
                        {asset.algorithm}
                      </span>
                      {asset.keySize > 0 && (
                        <span className="text-[10px] text-slate-500">
                          ({asset.keySize}-bit)
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500">{asset.protocol}</div>
                  </TableCell>

                  {/* Exposure */}
                  <TableCell>
                    <span className="text-xs text-slate-300 font-medium">
                      {asset.exposure}
                    </span>
                  </TableCell>

                  {/* Quantum Risk */}
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge variant={riskBadgeVariant} className="text-[10px] uppercase">
                        {isPqc ? "PQC Ready" : `${riskScore} - ${riskLevel}`}
                      </Badge>
                    </div>
                  </TableCell>

                  {/* Agility */}
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs text-slate-300">
                      <span className="font-semibold text-blue-400">
                        {asset.cryptoAgilityScore}
                      </span>
                      <span className="text-[10px] text-slate-500">/100</span>
                    </div>
                  </TableCell>

                  {/* Migration Status */}
                  <TableCell>
                    <Badge
                      variant={
                        asset.migrationStatus === "COMPLETED"
                          ? "low"
                          : asset.migrationStatus === "IN_PROGRESS"
                          ? "medium"
                          : "outline"
                      }
                      className="text-[10px]"
                    >
                      {asset.migrationStatus.replace("_", " ")}
                    </Badge>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-cyan-400 hover:bg-cyan-500/10"
                      onClick={() => setSelectedAsset(asset)}
                      title="View Quantum Profile & Explanation"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-purple-400 hover:bg-purple-500/10"
                      onClick={() => handleQuickScan(asset.id)}
                      disabled={isScanningId === asset.id}
                      title="Run Scan"
                    >
                      <Radio className={`h-3.5 w-3.5 ${isScanningId === asset.id ? "animate-spin" : ""}`} />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-red-400 hover:bg-red-500/10"
                      onClick={() => handleDelete(asset.id)}
                      title="Delete Asset"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      {/* Asset Details Drawer / Modal */}
      {selectedAsset && (
        <AssetDetails
          asset={selectedAsset}
          open={!!selectedAsset}
          onClose={() => setSelectedAsset(null)}
        />
      )}
    </div>
  );
}
