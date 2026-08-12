"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Atom, Lock, Mail, ArrowRight, ShieldCheck, UserCheck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("Admin@123");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid credentials.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleFillDemo(demoEmail: string, demoPass: string) {
    setEmail(demoEmail);
    setPassword(demoPass);
  }

  return (
    <Card className="border-slate-800 bg-slate-900/90 shadow-2xl backdrop-blur-xl">
      <CardHeader className="text-center space-y-2 pb-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20">
          <Atom className="h-7 w-7 text-white animate-spin-slow" />
        </div>
        <CardTitle className="text-xl font-bold tracking-tight text-white">
          Quantum Security Platform
        </CardTitle>
        <CardDescription className="text-xs">
          Sign in to audit cryptographic assets and evaluate quantum readiness.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 text-xs">
        {error && (
          <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-3 text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-3.5">
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <Input
                type="email"
                placeholder="admin@demo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9 text-xs"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9 text-xs"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="quantum"
            disabled={isLoading}
            className="w-full text-xs font-semibold py-2 mt-2 gap-1.5"
          >
            {isLoading ? "Authenticating..." : "Sign In to Platform"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </form>

        {/* 1-Click Demo Credentials Box */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3 space-y-2 mt-4">
          <div className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
            <UserCheck className="h-3.5 w-3.5 text-cyan-400" /> 1-Click Demo Role Accounts:
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => handleFillDemo("admin@demo.com", "Admin@123")}
              className="px-2 py-1.5 rounded border border-cyan-500/30 bg-cyan-950/20 text-cyan-300 hover:bg-cyan-900/40 text-[10px] font-semibold text-center transition-all cursor-pointer"
            >
              Admin
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo("analyst@demo.com", "Analyst@123")}
              className="px-2 py-1.5 rounded border border-blue-500/30 bg-blue-950/20 text-blue-300 hover:bg-blue-900/40 text-[10px] font-semibold text-center transition-all cursor-pointer"
            >
              Analyst
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo("viewer@demo.com", "Viewer@123")}
              className="px-2 py-1.5 rounded border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 text-[10px] font-semibold text-center transition-all cursor-pointer"
            >
              Viewer
            </button>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-center border-t border-slate-800/60 pt-3">
        <Link href="/" className="text-xs text-slate-400 hover:text-cyan-400 transition-colors">
          ← Return to Landing Page
        </Link>
      </CardFooter>
    </Card>
  );
}
