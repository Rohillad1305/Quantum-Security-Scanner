"use client";

import React from "react";
import {
  FileKey,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  BookmarkPlus,
  BookmarkCheck,
  Shield,
  Layers,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ParsedCertificate } from "@/types/scanner";
import { formatDate } from "@/lib/utils/dates";

interface CertificateDetailsProps {
  cert: ParsedCertificate;
  isSaved?: boolean;
  onSave?: () => void;
}

export function CertificateDetails({ cert, isSaved, onSave }: CertificateDetailsProps) {
  const isPqc = cert.isPqcReady;

  return (
    <Card className="border-cyan-500/30 bg-slate-900/90 shadow-2xl animate-in fade-in-50 duration-500">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <FileKey className="h-5 w-5 text-cyan-400" />
              Certificate Inspection Analysis
            </CardTitle>
            <CardDescription>{cert.subject}</CardDescription>
          </div>
          <Badge
            variant={
              isPqc
                ? "pqc"
                : cert.quantumRiskLevel === "CRITICAL"
                ? "critical"
                : cert.quantumRiskLevel === "HIGH"
                ? "high"
                : cert.quantumRiskLevel === "MEDIUM"
                ? "medium"
                : "low"
            }
            className="text-xs uppercase"
          >
            {isPqc ? "PQC Ready" : `${cert.quantumRiskScore}/100 - ${cert.quantumRiskLevel}`}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 text-xs">
        {/* Certificate Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-2">
            <div className="text-[11px] font-semibold text-slate-300">Identity & Hierarchy</div>
            <div className="space-y-1">
              <div>
                <span className="text-slate-500">Subject:</span>{" "}
                <span className="font-mono text-slate-200">{cert.subject}</span>
              </div>
              <div>
                <span className="text-slate-500">Issuer CA:</span>{" "}
                <span className="font-mono text-slate-200">{cert.issuer}</span>
              </div>
              <div>
                <span className="text-slate-500">Serial Number:</span>{" "}
                <span className="font-mono text-slate-400">{cert.serialNumber}</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-2">
            <div className="text-[11px] font-semibold text-slate-300">Cryptographic Primitives</div>
            <div className="space-y-1">
              <div>
                <span className="text-slate-500">Public Key Algorithm:</span>{" "}
                <span className="font-mono font-semibold text-cyan-400">{cert.algorithm}</span>
              </div>
              <div>
                <span className="text-slate-500">Key Size:</span>{" "}
                <span className="font-mono text-slate-200">{cert.keySize} bits</span>
              </div>
              <div>
                <span className="text-slate-500">Signature Algorithm:</span>{" "}
                <span className="font-mono text-slate-200">{cert.signatureAlgorithm}</span>
              </div>
              <div>
                <span className="text-slate-500">Validity:</span>{" "}
                <span className="text-slate-300">{formatDate(cert.validFrom)} to {formatDate(cert.validUntil)}</span>{" "}
                <span className={cert.isExpired ? "text-red-400 font-bold" : "text-emerald-400"}>
                  ({cert.isExpired ? "Expired" : `${cert.daysRemaining} days left`})
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quantum Risk Explanation */}
        <div className="rounded-lg border border-red-500/20 bg-red-950/10 p-3.5 space-y-1.5">
          <div className="font-semibold text-red-400 flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4" />
            Quantum Vulnerability Impact Assessment
          </div>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            {cert.quantumReason}
          </p>
        </div>

        {/* Actionable Migration Path */}
        <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-3.5 space-y-1.5">
          <div className="font-semibold text-cyan-400 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" />
            PQC Certificate Migration Target
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            {cert.recommendation}
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <span className="text-[11px] text-slate-500">
          Evaluated via @peculiar/x509 standard engine
        </span>
        {onSave && (
          <Button
            variant={isSaved ? "outline" : "quantum"}
            size="sm"
            onClick={onSave}
            disabled={isSaved}
            className="gap-1.5 text-xs"
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-4 w-4 text-emerald-400" /> Saved to Inventory
              </>
            ) : (
              <>
                <BookmarkPlus className="h-4 w-4" /> Save Certificate to Asset Inventory
              </>
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
