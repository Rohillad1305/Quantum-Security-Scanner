"use client";

import React from "react";
import {
  Server,
  AlertOctagon,
  AlertTriangle,
  ShieldCheck,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { RiskDistribution } from "@/types/risk";

interface RiskOverviewProps {
  distribution: RiskDistribution;
  migrationProgressPercentage: number;
}

export function RiskOverview({
  distribution,
  migrationProgressPercentage,
}: RiskOverviewProps) {
  const cards = [
    {
      title: "Total Assets",
      value: distribution.total,
      subtitle: "Cataloged endpoints",
      icon: Server,
      color: "text-slate-200",
      border: "border-slate-800",
      bgIcon: "bg-slate-800/40",
    },
    {
      title: "Critical / High Risk",
      value: distribution.critical + distribution.high,
      subtitle: "Vulnerable to Shor's (RSA/ECC)",
      icon: AlertOctagon,
      color: "text-red-400",
      border: "border-red-500/30",
      bgIcon: "bg-red-500/10",
    },
    {
      title: "Medium Risk",
      value: distribution.medium,
      subtitle: "Weak Symmetric / Grover impact",
      icon: AlertTriangle,
      color: "text-amber-400",
      border: "border-amber-500/30",
      bgIcon: "bg-amber-500/10",
    },
    {
      title: "Low Risk",
      value: distribution.low,
      subtitle: "Sufficient Grover Margin (AES-256)",
      icon: ShieldCheck,
      color: "text-emerald-400",
      border: "border-emerald-500/30",
      bgIcon: "bg-emerald-500/10",
    },
    {
      title: "PQC / Hybrid Ready",
      value: distribution.pqcReady,
      subtitle: "FIPS 203/204 Standards",
      icon: CheckCircle,
      color: "text-cyan-400",
      border: "border-cyan-500/30",
      bgIcon: "bg-cyan-500/10",
    },
    {
      title: "Migration Progress",
      value: `${migrationProgressPercentage}%`,
      subtitle: "Phase tasks completed",
      icon: TrendingUp,
      color: "text-purple-400",
      border: "border-purple-500/30",
      bgIcon: "bg-purple-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card
            key={idx}
            className={`border ${card.border} bg-slate-900/80 p-4 transition-all hover:scale-[1.02] shadow-lg`}
          >
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400 truncate">
                  {card.title}
                </span>
                <div className={`p-1.5 rounded-md ${card.bgIcon}`}>
                  <Icon className={`h-3.5 w-3.5 ${card.color}`} />
                </div>
              </div>
              <div className={`text-2xl font-bold mt-2 ${card.color}`}>
                {card.value}
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5 truncate">
                {card.subtitle}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
