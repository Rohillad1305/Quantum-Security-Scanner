"use client";

import React from "react";
import { History, Shield, RefreshCw, GitCommit, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils/dates";

interface AuditItem {
  id: string;
  userEmail: string;
  action: string;
  entity: string;
  timestamp: string | Date;
}

interface RecentActivityProps {
  logs: AuditItem[];
}

export function RecentActivity({ logs }: RecentActivityProps) {
  const getIcon = (action: string) => {
    if (action.includes("SCAN")) return <RefreshCw className="h-3.5 w-3.5 text-cyan-400" />;
    if (action.includes("MIGRATION")) return <GitCommit className="h-3.5 w-3.5 text-purple-400" />;
    if (action.includes("REPORT")) return <FileText className="h-3.5 w-3.5 text-emerald-400" />;
    return <Shield className="h-3.5 w-3.5 text-blue-400" />;
  };

  return (
    <Card className="border-slate-800 bg-slate-900/80 shadow-xl">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <History className="h-4 w-4 text-cyan-400" />
          Recent Security Activity & Audit Feed
        </CardTitle>
        <CardDescription>Live cryptographic events and state transitions</CardDescription>
      </CardHeader>
      <CardContent>
        {logs.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-500">
            No recent activity recorded yet. Run a scan or trigger a migration simulation.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/60">
            {logs.slice(0, 5).map((log) => (
              <div key={log.id} className="flex items-center justify-between py-2.5 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-md bg-slate-800/80 border border-slate-700/60">
                    {getIcon(log.action)}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-200">
                      {log.action.replace(/_/g, " ")}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      by <span className="text-slate-400">{log.userEmail}</span> ({log.entity})
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-slate-500">
                  {formatDateTime(log.timestamp)}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
