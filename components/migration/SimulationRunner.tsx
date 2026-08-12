"use client";

import React, { useState } from "react";
import { Play, RotateCcw, CheckCircle2, TrendingUp, Sparkles, RefreshCw } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface SimulationRunnerProps {
  organizationId: string;
  onSimulationCompleted?: () => void;
}

export function SimulationRunner({ organizationId, onSimulationCompleted }: SimulationRunnerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("");
  const [simResult, setSimResult] = useState<{
    migratedCount: number;
    previousReadinessScore: number;
    newReadinessScore: number;
    migratedAssetNames: string[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleStartSimulation() {
    setError(null);
    setIsRunning(true);
    setProgress(15);
    setStatusText("Analyzing vulnerable public-key assets in database...");

    try {
      await new Promise((r) => setTimeout(r, 600));
      setProgress(40);
      setStatusText("Generating prioritized PQC hybrid replacement plan...");

      await new Promise((r) => setTimeout(r, 700));
      setProgress(75);
      setStatusText("Migrating high-priority assets to FIPS 203 ML-KEM & FIPS 204 ML-DSA in PostgreSQL...");

      const res = await fetch("/api/migrations/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organizationId }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Simulation failed");
      }

      const data = await res.json();
      setProgress(100);
      setStatusText("Migration simulation complete! Database and readiness score updated.");
      setSimResult(data.result);
      onSimulationCompleted?.();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsRunning(false);
    }
  }

  async function handleResetSimulation() {
    if (!confirm("Are you sure you want to reset the migration simulation back to seeded baseline?")) {
      return;
    }

    setIsResetting(true);
    setError(null);
    try {
      const res = await fetch("/api/migrations/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organizationId }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Reset failed");
      }

      setSimResult(null);
      setProgress(0);
      setStatusText("");
      onSimulationCompleted?.();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Reset failed");
    } finally {
      setIsResetting(false);
    }
  }

  return (
    <Card className="border-purple-500/30 bg-slate-900/90 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-purple-400" />
              Interactive Post-Quantum Migration Simulator
            </CardTitle>
            <CardDescription>
              Executes real state transitions across database assets to simulate deployment of FIPS 203 / 204 PQC standards.
            </CardDescription>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetSimulation}
              disabled={isResetting || isRunning}
              className="gap-1.5 text-xs border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              <RotateCcw className={`h-3.5 w-3.5 ${isResetting ? "animate-spin" : ""}`} />
              RESET DEMO MIGRATION
            </Button>

            <Button
              variant="quantum"
              size="sm"
              onClick={handleStartSimulation}
              disabled={isRunning || isResetting}
              className="gap-1.5 text-xs bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 shadow-lg shadow-purple-500/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {isRunning ? "Simulating Migration..." : "START MIGRATION SIMULATION"}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 text-xs">
        {error && (
          <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-3 text-red-400">
            {error}
          </div>
        )}

        {/* Dynamic Live Progress */}
        {isRunning && (
          <div className="rounded-xl border border-purple-500/30 bg-slate-950 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-mono text-purple-300 font-semibold">{statusText}</span>
              <span className="font-mono font-bold text-purple-400">{progress}%</span>
            </div>
            <Progress value={progress} indicatorClassName="bg-gradient-to-r from-purple-500 to-cyan-500" />
          </div>
        )}

        {/* Results Banner After Dynamic Simulation */}
        {simResult && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-3 animate-in fade-in-50">
            <div className="flex items-center justify-between">
              <div className="font-bold text-emerald-400 flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-5 w-5" />
                Post-Quantum Migration Simulation Succeeded!
              </div>
              <Badge variant="pqc" className="text-xs">
                {simResult.migratedCount} Assets Modernized
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-300 pt-1">
              <div className="rounded-lg bg-slate-950/80 p-3 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Quantum Readiness Score</div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-xl font-bold text-slate-400 line-through">
                    {simResult.previousReadinessScore}
                  </span>
                  <span className="text-cyan-400 font-bold">→</span>
                  <span className="text-2xl font-extrabold text-emerald-400">
                    {simResult.newReadinessScore} / 100
                  </span>
                </div>
                <div className="text-[10px] text-emerald-400 mt-1">
                  +{simResult.newReadinessScore - simResult.previousReadinessScore} points dynamically calculated from PostgreSQL
                </div>
              </div>

              <div className="rounded-lg bg-slate-950/80 p-3 border border-slate-800">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Upgraded PQC Endpoints</div>
                <div className="flex flex-wrap gap-1 mt-1.5 max-h-16 overflow-y-auto">
                  {simResult.migratedAssetNames.map((name, i) => (
                    <span key={i} className="text-[10px] bg-cyan-500/10 text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-500/30">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
