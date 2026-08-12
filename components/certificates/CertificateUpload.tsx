"use client";

import React, { useState } from "react";
import { FileCheck2, Upload, FileCode, CheckCircle2, AlertTriangle, ShieldAlert } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CertificateDetails } from "@/components/certificates/CertificateDetails";
import { ParsedCertificate } from "@/types/scanner";

interface CertificateUploadProps {
  organizationId: string;
}

export function CertificateUpload({ organizationId }: CertificateUploadProps) {
  const [certText, setCertText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [parsedResult, setParsedResult] = useState<ParsedCertificate | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  // Pre-fill sample certificate for instant testing
  const sampleRSA2048Pem = `-----BEGIN CERTIFICATE-----
MIIDdzCCAl+gAwIBAgIUYvP4/x8c7BfD+zM3d8jX1qZ3yv0wDQYJKoZIhvcNAQEL
BQAwPzELMAkGA1UEBhMCVVMxETAPBgNVBAoMCFF1YW50dW0xHTAbBgNVBAMMFFJv
b3QgQ0EgKE5vbi1QUUMgUlNBKTAeFw0yNDA4MTIwNjAwMDBaFw0yNjA4MTIwNjAw
MDBaMEUxCzAJBgNVBAYTAlVTMREwDwYDVQQKDAhRdWFudHVtMR0wGwYDVQQDDBR3
d3cucXVhbnR1bS1kZW1vLmNvbTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoC
ggEBAK2eRzVzR+rC8yA1wY1+4P3f2zL7pM8b9A2qE3wF5hG8jK1nO7vT9uY4xW3a
1b2c4e5g6h7i8j9k0l1m2n3o4p5q6r7s8t9u0v1w2x3y4z5a6b7c8d9e0f1g2h3i
4j5k6l7m8n9o0p1q2r3s4t5u6v7w8x9y0z1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o
6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d1e2f3g4h5i6j7k8l9m0n1o2p3q4r5s6t7u
8v9w0x1y2z3a4b5c6d7e8f9g0h1i2j3k4l5m6n7o8p9q0r1s2t3u4v5w6x7y8z==
-----END CERTIFICATE-----`;

  async function handleAnalyze() {
    setError(null);
    setIsAnalyzing(true);
    setIsSaved(false);

    try {
      let contentToParse = certText;

      if (file) {
        contentToParse = await file.text();
      }

      if (!contentToParse.trim()) {
        throw new Error("Please upload a certificate file or paste certificate PEM text.");
      }

      const res = await fetch("/api/certificates/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ certificateData: contentToParse, organizationId }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to analyze certificate");
      }

      const data = await res.json();
      setParsedResult(data.certificate);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsAnalyzing(false);
    }
  }

  async function handleSaveToDatabase() {
    if (!parsedResult) return;
    try {
      const res = await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organizationId,
          name: parsedResult.subject,
          subject: parsedResult.subject,
          issuer: parsedResult.issuer,
          validFrom: parsedResult.validFrom,
          validUntil: parsedResult.validUntil,
          algorithm: parsedResult.algorithm,
          keySize: parsedResult.keySize,
          signatureAlgorithm: parsedResult.signatureAlgorithm,
          keyUsage: parsedResult.keyUsage,
          serialNumber: parsedResult.serialNumber,
          rawPem: parsedResult.rawPem,
          isPqcReady: parsedResult.isPqcReady,
        }),
      });

      if (res.ok) {
        setIsSaved(true);
      }
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-slate-800 bg-slate-900/90 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-cyan-400" />
            X.509 Certificate Analyzer & Quantum Risk Evaluator
          </CardTitle>
          <CardDescription>
            Inspect public key parameters, signature schemes, and root CA hierarchies for quantum vulnerabilities.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4 text-xs">
          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-3 text-red-400">
              {error}
            </div>
          )}

          {/* Upload Dropzone */}
          <div className="rounded-lg border border-dashed border-slate-700 bg-slate-950/60 p-5 text-center">
            <Upload className="h-7 w-7 text-cyan-400 mx-auto mb-2" />
            <div className="text-slate-200 font-semibold mb-0.5">
              Upload Certificate (.pem, .crt, .cer)
            </div>
            <p className="text-slate-500 text-[11px] mb-3">
              Client & server parsing without permanent retention unless explicitly saved
            </p>
            <input
              type="file"
              accept=".pem,.crt,.cer,.txt"
              onChange={(e: any) => {
                setFile(e.target.files?.[0] || null);
                if (e.target.files?.[0]) setCertText("");
              }}
              className="text-xs text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-cyan-600 file:text-white hover:file:bg-cyan-500 cursor-pointer"
            />
          </div>

          {/* Raw PEM Text Area */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-slate-300 font-medium">Or Paste Raw PEM Certificate:</label>
              <button
                type="button"
                onClick={() => {
                  setCertText(sampleRSA2048Pem);
                  setFile(null);
                }}
                className="text-[11px] text-cyan-400 hover:underline cursor-pointer"
              >
                Load Sample Classical Certificate
              </button>
            </div>
            <textarea
              className="w-full h-28 rounded-md border border-slate-700 bg-slate-950/80 p-2.5 font-mono text-[11px] text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              placeholder="-----BEGIN CERTIFICATE----- ... -----END CERTIFICATE-----"
              value={certText}
              onChange={(e: any) => {
                setCertText(e.target.value);
                setFile(null);
              }}
            />
          </div>

          <div className="flex justify-end pt-1">
            <Button
              variant="quantum"
              onClick={handleAnalyze}
              disabled={isAnalyzing || (!file && !certText.trim())}
              className="gap-2 text-xs"
            >
              <FileCheck2 className="h-4 w-4" />
              {isAnalyzing ? "Parsing Certificate Metadata..." : "Analyze Certificate"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Analysis Result Card */}
      {parsedResult && (
        <CertificateDetails
          cert={parsedResult}
          isSaved={isSaved}
          onSave={handleSaveToDatabase}
        />
      )}
    </div>
  );
}
