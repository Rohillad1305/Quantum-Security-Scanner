import React from "react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { CertificateUpload } from "@/components/certificates/CertificateUpload";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils/dates";
import { FileKey, Shield } from "lucide-react";

interface CertificateItem {
  id: string;
  name: string;
  subject: string;
  issuer: string;
  validUntil: Date;
  algorithm: string;
  keySize: number;
  isPqcReady: boolean;
}

export const dynamic = "force-dynamic";

export default async function CertificatesPage() {
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  const savedCertificates: CertificateItem[] = await prisma.certificate.findMany({
    where: organizationId ? { organizationId } : {},
    orderBy: { validUntil: "asc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="X.509 Certificate Analyzer"
        description="Inspect public-key certificates (.pem, .crt, .cer), parse ASN.1 metadata, and evaluate quantum vulnerability margins."
        badge={`${savedCertificates.length} Certificates Tracked`}
      />

      {/* Upload and Parse Section */}
      <CertificateUpload organizationId={organizationId} />

      {/* Saved Certificates Ledger */}
      {savedCertificates.length > 0 && (
        <Card className="border-slate-800 bg-slate-900/90 shadow-xl mt-8">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <FileKey className="h-4 w-4 text-cyan-400" />
              Saved Organization Certificate Ledger
            </CardTitle>
            <CardDescription>
              Certificates registered into inventory for continuous lifecycle tracking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-slate-800/80 text-xs">
              {savedCertificates.map((cert) => (
                <div key={cert.id} className="py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div>
                    <div className="font-semibold text-slate-100">{cert.subject}</div>
                    <div className="text-[11px] text-slate-400">Issuer: {cert.issuer}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-cyan-400">{cert.algorithm} ({cert.keySize}-bit)</span>
                    <span className="text-slate-400">Expires: {formatDate(cert.validUntil)}</span>
                    <Badge variant={cert.isPqcReady ? "pqc" : "critical"} className="text-[10px]">
                      {cert.isPqcReady ? "PQC Ready" : "Shor Vulnerable"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
