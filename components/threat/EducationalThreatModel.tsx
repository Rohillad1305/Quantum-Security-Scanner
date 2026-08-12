"use client";

import React, { useState } from "react";
import {
  Cpu,
  AlertOctagon,
  ShieldCheck,
  CheckCircle2,
  Clock,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Info,
  Database,
  Lock,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { ShorAlgorithmExplainer } from "@/components/threat/ShorAlgorithmExplainer";
import { GroverAlgorithmExplainer } from "@/components/threat/GroverAlgorithmExplainer";
import { InfrastructureImpactMatrix } from "@/components/threat/InfrastructureImpactMatrix";
import { getEducationalThreatScenario } from "@/lib/quantum/threat-model";
import { Asset } from "@/types/asset";

interface ThreatModelProps {
  assets: Asset[];
}

export function EducationalThreatModel({ assets }: ThreatModelProps) {
  const [activeTab, setActiveTab] = useState<"SCENARIO" | "SHOR" | "GROVER" | "IMPACT">("SCENARIO");
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationRan, setSimulationRan] = useState(false);

  const scenario = getEducationalThreatScenario();

  function handleRunSimulation() {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setSimulationRan(true);
    }, 1000);
  }

  return (
    <div className="space-y-6">
      {/* Prominent Educational Disclaimer Alert */}
      <Alert variant="info" className="border-cyan-500/40 bg-cyan-950/30">
        <Info className="h-4 w-4 text-cyan-400" />
        <AlertTitle className="text-cyan-300 font-semibold text-xs uppercase tracking-wider">
          Educational Threat-Model Simulation
        </AlertTitle>
        <AlertDescription className="text-slate-300 text-xs">
          {scenario.disclaimer}
        </AlertDescription>
      </Alert>

      {/* Main Interactive Control Card */}
      <Card className="border-slate-800 bg-slate-900/90 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Cpu className="h-5 w-5 text-cyan-400" />
                {scenario.name}
              </CardTitle>
              <CardDescription className="max-w-2xl mt-1">
                {scenario.description}
              </CardDescription>
            </div>

            <Button
              variant="quantum"
              onClick={handleRunSimulation}
              disabled={isSimulating}
              className="gap-2 text-xs self-start md:self-auto"
            >
              <Sparkles className="h-4 w-4" />
              {isSimulating ? "Simulating Threat Model..." : "SIMULATE QUANTUM THREAT"}
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {/* Sub-Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
            <button
              onClick={() => setActiveTab("SCENARIO")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "SCENARIO"
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              Threat Baseline Overview
            </button>
            <button
              onClick={() => setActiveTab("SHOR")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "SHOR"
                  ? "bg-red-500/20 text-red-300 border border-red-500/40"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              Shor&apos;s Algorithm (Public-Key)
            </button>
            <button
              onClick={() => setActiveTab("GROVER")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "GROVER"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              Grover&apos;s Algorithm (Symmetric)
            </button>
            <button
              onClick={() => setActiveTab("IMPACT")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "IMPACT"
                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              Infrastructure Vulnerability Matrix ({assets.length} Assets)
            </button>
          </div>

          {/* Tab 1: Scenario Overview & HNDL Concept */}
          {activeTab === "SCENARIO" && (
            <div className="space-y-4 text-xs">
              {/* Concept Flow */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="text-slate-300 font-semibold mb-3">
                  Theoretical Attack Vector Progression:
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center text-center">
                  <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
                    <div className="font-semibold text-slate-200">1. Current State</div>
                    <div className="text-[10px] text-slate-400 mt-1">RSA / ECC in Production</div>
                  </div>
                  <div className="text-cyan-400 font-bold text-lg hidden md:block">→</div>
                  <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-3">
                    <div className="font-semibold text-amber-400">2. HNDL Interception</div>
                    <div className="text-[10px] text-slate-400 mt-1">Ciphertext Recorded Today</div>
                  </div>
                  <div className="text-cyan-400 font-bold text-lg hidden md:block">→</div>
                  <div className="rounded-lg border border-red-500/30 bg-red-950/20 p-3">
                    <div className="font-semibold text-red-400">3. CRQC Arrival</div>
                    <div className="text-[10px] text-slate-400 mt-1">Shor&apos;s Discrete Log / Factoring</div>
                  </div>
                </div>
              </div>

              {/* Harvest Now Decrypt Later Card */}
              <div className="rounded-xl border border-amber-500/30 bg-amber-950/10 p-4 space-y-2">
                <div className="font-semibold text-amber-400 flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  {scenario.harvestNowDecryptLater.concept}
                </div>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {scenario.harvestNowDecryptLater.riskTimeline}
                </p>
                <div className="rounded bg-slate-950/80 p-2.5 border border-slate-800 text-[11px] text-slate-300">
                  <span className="font-semibold text-amber-400">Relevance to Your Infrastructure:</span>{" "}
                  {scenario.harvestNowDecryptLater.relevance}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Shor's Explainer */}
          {activeTab === "SHOR" && <ShorAlgorithmExplainer model={scenario.shorModel} />}

          {/* Tab 3: Grover's Explainer */}
          {activeTab === "GROVER" && <GroverAlgorithmExplainer model={scenario.groverModel} />}

          {/* Tab 4: Infrastructure Impact Matrix */}
          {activeTab === "IMPACT" && <InfrastructureImpactMatrix assets={assets} isSimulated={simulationRan} />}
        </CardContent>
      </Card>
    </div>
  );
}
