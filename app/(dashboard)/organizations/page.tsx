import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Server, Users, FileCheck2, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils/dates";

interface OrganizationItem {
  id: string;
  name: string;
  industry: string;
  description?: string | null;
  complianceFramework: string;
  _count: {
    assets: number;
    certificates: number;
    scans: number;
    users: number;
  };
}

export const dynamic = "force-dynamic";

export default async function OrganizationsPage() {
  const organizations: OrganizationItem[] = await prisma.organization.findMany({
    include: {
      _count: {
        select: {
          assets: true,
          certificates: true,
          scans: true,
          users: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Tenant Organizations"
        description="Manage organizational entities, compliance baselines, and departmental cryptographic inventories."
        badge={`${organizations.length} Organizations`}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {organizations.map((org) => (
          <Card key={org.id} className="border-slate-800 bg-slate-900/90 shadow-xl hover:border-slate-700 transition-all">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-base text-slate-100">{org.name}</CardTitle>
                </div>
                <Badge variant="outline" className="text-[10px]">
                  {org.industry}
                </Badge>
              </div>
              <CardDescription className="text-xs text-slate-400 mt-2">
                {org.description || "Enterprise cloud and infrastructure."}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-950/60 p-2.5 text-center border border-slate-800">
                <div>
                  <div className="text-[10px] text-slate-500">Assets</div>
                  <div className="text-sm font-bold text-slate-200 mt-0.5">{org._count.assets}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500">Certs</div>
                  <div className="text-sm font-bold text-slate-200 mt-0.5">{org._count.certificates}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500">Users</div>
                  <div className="text-sm font-bold text-slate-200 mt-0.5">{org._count.users}</div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <span className="text-[10px] text-slate-500">
                  {org.complianceFramework}
                </span>
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="h-7 text-xs text-cyan-400 hover:bg-cyan-950/40 gap-1">
                    Open Workspace <ArrowRight className="h-3 w-3" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
