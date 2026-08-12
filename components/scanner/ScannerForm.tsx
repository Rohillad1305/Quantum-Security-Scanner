"use client";

import React, { useState } from "react";
import { Radio, Upload, FileText, CheckCircle2, AlertTriangle, Play, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { ScanProgress } from "@/components/scanner/ScanProgress";
import { ScanResult } from "@/components/scanner/ScanResult";
import { ScanSummary } from "@/types/scanner";
import { Asset } from "@/types/asset";

interface ScannerFormProps {
  organizationId: string;
  assets: Asset[];
  onScanCompleted?: () => void;
}

export function ScannerForm({ organizationId, assets, onScanCompleted }: ScannerFormProps) {
  const [scanType, setScanType] = useState<"ALL" | "SINGLE" | "IMPORT">("ALL");
  const [selectedAssetId, setSelectedAssetId] = useState<string>("");
  const [configFile, setConfigFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [scanResult, setScanResult] = useState<ScanSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleStartScan() {
    setError(null);
    setIsScanning(true);
    setScanProgress(10);
    setStatusMessage("Initializing cryptographic inventory scanner...");

    try {
      await new Promise((r) => setTimeout(r, 600));
      setScanProgress(35);
      setStatusMessage("Extracting public-key algorithms, key sizes, and protocols...");

      await new Promise((r) => setTimeout(r, 700));
      setScanProgress(70);
      setStatusMessage("Evaluating against Shor's & Grover's theoretical quantum threat models...");

      let res: Response;

      if (scanType === "IMPORT" && configFile) {
        const formData = new FormData();
        formData.append("file", configFile);
        formData.append("organizationId", organizationId);

        res = await fetch("/api/scans/import", {
          method: "POST",
          body: formData,
        });
      } else {
        res = await fetch("/api/scans", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            organizationId,
            assetId: scanType === "SINGLE" ? selectedAssetId : null,
            scanType: "MANUAL",
          }),
        });
      }

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Scan execution failed");
      }

      setScanProgress(100);
      setStatusMessage("Cryptographic risk evaluation completed.");
      const resultData = await res.json();
      setScanResult(resultData.summary);
      onScanCompleted?.();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred during scanning");
    } finally {
      setIsScanning(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-slate-800 bg-slate-900/90 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Radio className="h-5 w-5 text-cyan-400" />
            Cryptographic Inventory Scanner
          </CardTitle>
          <CardDescription>
            Audit organizational endpoints, algorithms, and configuration manifests for quantum vulnerability.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5 text-xs">
          {/* Mode Selector Tabs */}
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setScanType("ALL")}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                scanType === "ALL"
                  ? "border-cyan-500 bg-cyan-950/20 text-cyan-300 shadow-md shadow-cyan-500/10"
                  : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-cyan-400" /> Full Inventory Scan
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Scan all {assets.length} assets registered in database
              </div>
            </button>

            <button
              type="button"
              onClick={() => setScanType("SINGLE")}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                scanType === "SINGLE"
                  ? "border-cyan-500 bg-cyan-950/20 text-cyan-300 shadow-md shadow-cyan-500/10"
                  : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Radio className="h-4 w-4 text-blue-400" /> Single Endpoint Scan
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Evaluate a specific target server or gateway
              </div>
            </button>

            <button
              type="button"
              onClick={() => setScanType("IMPORT")}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                scanType === "IMPORT"
                  ? "border-cyan-500 bg-cyan-950/20 text-cyan-300 shadow-md shadow-cyan-500/10"
                  : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Upload className="h-4 w-4 text-purple-400" /> Configuration Import
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Ingest JSON / CSV cipher manifests
              </div>
            </button>
          </div>

          {/* Conditional Options */}
          {scanType === "SINGLE" && (
            <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 space-y-2">
              <label className="text-slate-300 font-medium">Select Target Asset:</label>
              <Select
                value={selectedAssetId}
                onChange={(e) => setSelectedAssetId(e.target.value)}
              >
                <option value="">-- Choose an asset from inventory --</option>
                {assets.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.algorithm} • {a.type})
                  </option>
                ))}
              </Select>
            </div>
          )}

          {scanType === "IMPORT" && (
            <div className="rounded-lg border border-dashed border-slate-700 bg-slate-950/60 p-6 text-center">
              <Upload className="h-8 w-8 text-cyan-400 mx-auto mb-2" />
              <div className="text-slate-200 font-semibold mb-1">
                Upload Asset Manifest File
              </div>
              <p className="text-slate-400 text-[11px] mb-3">
                Supports .json and .csv files with columns: name, type, algorithm, keySize, protocol, exposure, dataSensitivity
              </p>
              <input
                type="file"
                accept=".json,.csv"
                onChange={(e: any) => setConfigFile(e.target.files?.[0] || null)}
                className="text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-cyan-600 file:text-white hover:file:bg-cyan-500 cursor-pointer"
              />
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-3 text-red-400">
              {error}
            </div>
          )}

          {/* Progress / Animation */}
          {isScanning && (
            <ScanProgress
              progress={scanProgress}
              statusMessage={statusMessage}
            />
          )}

          {/* Action Trigger */}
          <div className="flex justify-end pt-2">
            <Button
              variant="quantum"
              onClick={handleStartScan}
              disabled={isScanning || (scanType === "SINGLE" && !selectedAssetId) || (scanType === "IMPORT" && !configFile)}
              className="gap-2 text-xs"
            >
              <Play className="h-4 w-4" />
              {isScanning ? "Scanning Infrastructure..." : "Execute Cryptographic Scan"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results View */}
      {scanResult && <ScanResult summary={scanResult} />}
    </div>
  );
}
