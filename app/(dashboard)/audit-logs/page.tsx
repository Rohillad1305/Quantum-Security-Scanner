import React from "react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils/dates";
import { History, Shield, RefreshCw, GitCommit, FileText, User } from "lucide-react";

interface AuditLogItem {
  id: string;
  timestamp: Date;
  action: string;
  userEmail: string;
  entity: string;
  metadata?: any;
}

export const dynamic = "force-dynamic";

export default async function AuditLogsPage() {
  const org = await prisma.organization.findFirst({
    where: { name: "QuantumTech Solutions" },
  }) || await prisma.organization.findFirst();

  const organizationId = org?.id || "";

  const logs: AuditLogItem[] = await prisma.auditLog.findMany({
    where: organizationId ? { organizationId } : {},
    orderBy: { timestamp: "desc" },
    take: 100,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Security Audit & Compliance Logs"
        description="Immutable audit trail recording all cryptographic scans, risk evaluations, simulation runs, and user access events."
        badge={`${logs.length} Logged Events`}
      />

      <Card className="border-slate-800 bg-slate-900/90 shadow-2xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <History className="h-5 w-5 text-cyan-400" />
            Cryptographic Event Trail
          </CardTitle>
          <CardDescription>
            Timestamped record of all mutations and assessments across the platform
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>User / Operator</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Metadata Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-slate-500 text-xs">
                    No audit records recorded yet.
                  </TableCell>
                </TableRow>
              ) : (
                logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-xs text-slate-400">
                      {formatDateTime(log.timestamp)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] font-mono text-cyan-300 border-cyan-500/30">
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-slate-200">
                      {log.userEmail}
                    </TableCell>
                    <TableCell className="text-xs text-slate-400">
                      {log.entity}
                    </TableCell>
                    <TableCell className="font-mono text-[10px] text-slate-400 max-w-xs truncate">
                      {log.metadata ? JSON.stringify(log.metadata) : "N/A"}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
