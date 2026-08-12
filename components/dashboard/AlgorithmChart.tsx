"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Asset } from "@/types/asset";

interface AlgorithmChartProps {
  assets: Asset[];
}

export function AlgorithmChart({ assets }: AlgorithmChartProps) {
  // Aggregate algorithm distribution
  const algoCounts: Record<string, { count: number; category: string }> = {};

  for (const asset of assets) {
    const algo = asset.algorithm || "Unknown";
    let category = "Classical Public Key";
    const u = algo.toUpperCase();

    if (u.includes("ML-KEM") || u.includes("ML-DSA") || u.includes("SLH-DSA") || u.includes("HYBRID")) {
      category = "Post-Quantum (PQC)";
    } else if (u.includes("AES") || u.includes("CHACHA")) {
      category = "Symmetric";
    } else if (u.includes("SHA")) {
      category = "Hash";
    }

    if (!algoCounts[algo]) {
      algoCounts[algo] = { count: 0, category };
    }
    algoCounts[algo].count++;
  }

  const chartData = Object.keys(algoCounts).map((algo) => ({
    name: algo,
    count: algoCounts[algo].count,
    category: algoCounts[algo].category,
  }));

  // Sort by count descending
  chartData.sort((a, b) => b.count - a.count);

  // Group by category for donut
  const categoryCounts: Record<string, number> = {
    "Public-Key (Vulnerable to Shor's)": 0,
    "Symmetric (Grover Evaluated)": 0,
    "Post-Quantum Candidates": 0,
    "Hash Functions": 0,
  };

  for (const asset of assets) {
    const u = (asset.algorithm || "").toUpperCase();
    if (u.includes("ML-") || u.includes("SLH-") || u.includes("HYBRID") || u.includes("KYBER") || u.includes("DILITHIUM")) {
      categoryCounts["Post-Quantum Candidates"]++;
    } else if (u.includes("AES") || u.includes("CHACHA")) {
      categoryCounts["Symmetric (Grover Evaluated)"]++;
    } else if (u.includes("SHA")) {
      categoryCounts["Hash Functions"]++;
    } else {
      categoryCounts["Public-Key (Vulnerable to Shor's)"]++;
    }
  }

  const categoryData = [
    { name: "Public-Key (Shor Vulnerable)", value: categoryCounts["Public-Key (Vulnerable to Shor's)"], color: "#ef4444" },
    { name: "Symmetric Ciphers", value: categoryCounts["Symmetric (Grover Evaluated)"], color: "#f59e0b" },
    { name: "PQC / Hybrid Candidates", value: categoryCounts["Post-Quantum Candidates"], color: "#06b6d4" },
    { name: "Hash Functions", value: categoryCounts["Hash Functions"], color: "#10b981" },
  ].filter((d) => d.value > 0);

  const BAR_COLORS = ["#06b6d4", "#3b82f6", "#8b5cf6", "#f97316", "#ef4444", "#10b981"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Category Breakdown Donut */}
      <Card className="lg:col-span-5 border-slate-800 bg-slate-900/80 shadow-xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Cryptographic Category Split</CardTitle>
          <CardDescription>Public-Key vs Symmetric vs Post-Quantum</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  itemStyle={{ color: "#f8fafc" }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  wrapperStyle={{ fontSize: "11px", color: "#94a3b8" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Algorithm Frequency Bar Chart */}
      <Card className="lg:col-span-7 border-slate-800 bg-slate-900/80 shadow-xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Algorithm Frequency Across Infrastructure</CardTitle>
          <CardDescription>Asset count per cryptographic algorithm</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData.slice(0, 8)}
                margin={{ top: 10, right: 10, left: -20, bottom: 25 }}
              >
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  fontSize={10}
                  tickLine={false}
                  angle={-25}
                  textAnchor="end"
                />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  itemStyle={{ color: "#f8fafc" }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {chartData.slice(0, 8).map((_, index) => (
                    <Cell
                      key={`bar-${index}`}
                      fill={BAR_COLORS[index % BAR_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
