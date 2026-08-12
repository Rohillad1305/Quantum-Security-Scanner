import React from "react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, UserPlus, ShieldCheck } from "lucide-react";
import { formatDate } from "@/lib/utils/dates";

interface UserItem {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: Date;
  organization?: { name: string } | null;
}

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const users: UserItem[] = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      organization: { select: { name: true } },
    },
    orderBy: { role: "asc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Role-Based User Management"
        description="Enforce granular role-based access control (ADMIN, SECURITY_ANALYST, VIEWER) for cryptographic operations."
        badge={`${users.length} Active Accounts`}
      />

      <Card className="border-slate-800 bg-slate-900/90 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Users className="h-5 w-5 text-cyan-400" />
            Registered Security Operators &amp; Auditors
          </CardTitle>
          <CardDescription>
            Admin, Analyst, and Viewer roles with server-side authorization enforcement
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User Name</TableHead>
                <TableHead>Email Address</TableHead>
                <TableHead>Assigned Role</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Permissions</TableHead>
                <TableHead>Member Since</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const roleBadgeVariant =
                  user.role === "ADMIN"
                    ? "critical"
                    : user.role === "SECURITY_ANALYST"
                    ? "high"
                    : "low";

                return (
                  <TableRow key={user.id}>
                    <TableCell className="font-semibold text-slate-100 text-xs">
                      {user.name}
                    </TableCell>
                    <TableCell className="text-xs text-slate-300 font-mono">
                      {user.email}
                    </TableCell>
                    <TableCell>
                      <Badge variant={roleBadgeVariant} className="text-[10px] uppercase">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-slate-400">
                      {user.organization?.name || "QuantumTech Solutions"}
                    </TableCell>
                    <TableCell className="text-[11px] text-slate-400">
                      {user.role === "ADMIN"
                        ? "Full Access (Manage Users, Risk Rules, Migrations, Scans)"
                        : user.role === "SECURITY_ANALYST"
                        ? "Analyst (Assets, Scans, Threat Models, Migration Roadmaps)"
                        : "Read-Only (View Dashboard, Reports, Assessments)"}
                    </TableCell>
                    <TableCell className="text-xs text-slate-500">
                      {formatDate(user.createdAt)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
