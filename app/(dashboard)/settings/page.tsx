"use client";

import React, { useState } from "react";
import { Settings, Sliders, Shield, RotateCcw, Save, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/layout/PageHeader";

export default function SettingsPage() {
  const [algoWeight, setAlgoWeight] = useState(1.0);
  const [critWeight, setCritWeight] = useState(1.0);
  const [expoWeight, setExpoWeight] = useState(1.0);
  const [sensWeight, setSensWeight] = useState(1.0);
  const [compWeight, setCompWeight] = useState(1.0);
  const [complianceFramework, setComplianceFramework] = useState("NIST PQC / CNSA 2.0 / FIPS 203/204");
  const [isSaved, setIsSaved] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  }

  async function handleResetDemoEnvironment() {
    if (
      !confirm(
        "WARNING: This will completely reset the database to baseline seeded data (24 original assets, baseline migration tasks, baseline readiness score). Continue?"
      )
    ) {
      return;
    }

    setIsResetting(true);
    try {
      const res = await fetch("/api/demo/reset", { method: "POST" });
      if (res.ok) {
        window.location.reload();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsResetting(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform &amp; Risk Engine Settings"
        description="Configure deterministic scoring weights, organization compliance frameworks, and demo environment resets."
        badge="Admin Privileges"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Risk Scoring Weight Configuration */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSaveSettings}>
            <Card className="border-slate-800 bg-slate-900/90 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Sliders className="h-5 w-5 text-cyan-400" />
                  Deterministic Risk Scoring Model Weights
                </CardTitle>
                <CardDescription>
                  Tune relative weighting multipliers for algorithm exposure, asset criticality, and data sensitivity.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 text-xs">
                {isSaved && (
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Risk scoring weights updated successfully.
                  </div>
                )}

                <div className="space-y-3">
                  <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">Algorithm Vulnerability Weight</div>
                      <div className="text-[10px] text-slate-500">Base weight for Shor/Grover vulnerability (Max 40 pts)</div>
                    </div>
                    <Input
                      type="number"
                      step="0.1"
                      min="0.5"
                      max="2.0"
                      value={algoWeight}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAlgoWeight(Number(e.target.value))}
                      className="w-24 text-right font-mono"
                    />
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">Asset Criticality Weight</div>
                      <div className="text-[10px] text-slate-500">Multiplier for Mission-Critical / High assets (Max 20 pts)</div>
                    </div>
                    <Input
                      type="number"
                      step="0.1"
                      min="0.5"
                      max="2.0"
                      value={critWeight}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCritWeight(Number(e.target.value))}
                      className="w-24 text-right font-mono"
                    />
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">Network Exposure Weight</div>
                      <div className="text-[10px] text-slate-500">Public Internet vs DMZ vs Internal (Max 15 pts)</div>
                    </div>
                    <Input
                      type="number"
                      step="0.1"
                      min="0.5"
                      max="2.0"
                      value={expoWeight}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setExpoWeight(Number(e.target.value))}
                      className="w-24 text-right font-mono"
                    />
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">Data Sensitivity Weight</div>
                      <div className="text-[10px] text-slate-500">Confidential / Restricted HNDL factor (Max 15 pts)</div>
                    </div>
                    <Input
                      type="number"
                      step="0.1"
                      min="0.5"
                      max="2.0"
                      value={sensWeight}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSensWeight(Number(e.target.value))}
                      className="w-24 text-right font-mono"
                    />
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex justify-end">
                <Button type="submit" variant="quantum" size="sm" className="gap-1.5 text-xs">
                  <Save className="h-4 w-4" /> Save Weight Configuration
                </Button>
              </CardFooter>
            </Card>
          </form>
        </div>

        {/* Demo Environment Reset & Compliance Profiles */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="border-red-500/30 bg-slate-900/90 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-base text-red-400 flex items-center gap-2">
                <RotateCcw className="h-5 w-5" />
                Reset Demo Environment
              </CardTitle>
              <CardDescription>
                Restore the initial baseline database state (re-creates QuantumTech Solutions, 24 assets, and initial tasks).
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3 text-xs">
              <p className="text-slate-300 leading-relaxed">
                Use this between evaluation demonstrations to restore the initial ~40-50% readiness score and reset all simulated migrations.
              </p>

              <Button
                variant="destructive"
                size="sm"
                onClick={handleResetDemoEnvironment}
                disabled={isResetting}
                className="w-full gap-2 text-xs"
              >
                <RotateCcw className={`h-4 w-4 ${isResetting ? "animate-spin" : ""}`} />
                {isResetting ? "Resetting Environment..." : "RESET DEMO ENVIRONMENT"}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/90 shadow-xl">
            <CardHeader>
              <CardTitle className="text-sm">Compliance &amp; Policy Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-300 font-medium">Compliance Framework</label>
                <Input
                  value={complianceFramework}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setComplianceFramework(e.target.value)}
                />
              </div>
              <div className="text-[11px] text-slate-500">
                Aligns risk scoring thresholds with NIST SP 800-227 and NSA CNSA 2.0 mandates.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
