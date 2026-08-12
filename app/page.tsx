import React from "react";
import Link from "next/link";
import {
  Atom,
  Shield,
  Radio,
  FileCheck2,
  Cpu,
  TrendingUp,
  FileText,
  Lock,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertOctagon,
  KeyRound,
  Layers,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 selection:bg-cyan-500 selection:text-black">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-slate-800/80 bg-slate-950/80 px-6 lg:px-16 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md shadow-cyan-500/20">
            <Atom className="h-5 w-5 text-white animate-spin-slow" />
          </div>
          <span className="text-base font-bold tracking-tight text-white flex items-center gap-2">
            QuantumSec <span className="text-cyan-400 text-xs px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/30">PQC Advisor</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="text-xs text-slate-300 hover:text-white">
              Log In
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="quantum" size="sm" className="gap-1.5 text-xs">
              Explore Demo <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 px-6 lg:px-16 text-center">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <Badge variant="pqc" className="px-3 py-1 text-xs uppercase tracking-wider font-semibold">
            Quantum Computing + Cybersecurity Semester Project
          </Badge>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Quantum Security Scanner &amp; <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Post-Quantum Migration Advisor
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Assess cryptographic exposure, measure explainable quantum readiness, and build a prioritized, database-backed migration path toward post-quantum cryptography (FIPS 203 / 204).
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/login">
              <Button size="lg" variant="quantum" className="gap-2 text-sm shadow-xl shadow-cyan-500/20">
                <Sparkles className="h-4 w-4" /> Start Assessment
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="gap-2 text-sm border-slate-700 hover:bg-slate-800">
                Explore Demo Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Quantum Security Matters */}
      <section className="py-16 px-6 lg:px-16 border-t border-slate-800/80 bg-slate-950/40">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Why Quantum Security Matters</h2>
            <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto">
              Future cryptographically relevant quantum computers (CRQC) will disrupt the mathematical foundations of classical public-key cryptography.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-red-500/30 bg-slate-900/80 p-5 space-y-3">
              <div className="p-2.5 rounded-lg bg-red-500/10 text-red-400 w-fit">
                <AlertOctagon className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white">Shor&apos;s Algorithm (Public-Key)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Polynomial-time quantum period-finding breaks prime factorization (RSA) and discrete logarithms (ECC, ECDSA, DH), making classical public-key cryptography obsolete on a CRQC.
              </p>
            </Card>

            <Card className="border-amber-500/30 bg-slate-900/80 p-5 space-y-3">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 w-fit">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white">Grover&apos;s Algorithm (Symmetric)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Provides a quadratic speedup for search spaces (O(sqrt(N))), halving effective bit security. AES-128 is weakened to ~64 bits; AES-256 retains a robust 128-bit quantum security margin.
              </p>
            </Card>

            <Card className="border-cyan-500/30 bg-slate-900/80 p-5 space-y-3">
              <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 w-fit">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-white">Harvest Now, Decrypt Later</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Adversaries intercept and record encrypted sensitive traffic today. Confidential data with shelf life &gt; 5 years is already vulnerable to retrospective decryption.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6 lg:px-16 border-t border-slate-800/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white">How the Platform Works</h2>
            <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto">
              A structured 5-stage lifecycle from cryptographic discovery to post-quantum migration verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center">
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-2">
              <div className="h-8 w-8 rounded-full bg-cyan-500/20 text-cyan-400 font-bold text-xs flex items-center justify-center mx-auto">1</div>
              <div className="font-bold text-white text-sm">Inventory &amp; Scan</div>
              <p className="text-[11px] text-slate-400">Discover endpoints, ciphers, and X.509 certificate chains.</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-2">
              <div className="h-8 w-8 rounded-full bg-blue-500/20 text-blue-400 font-bold text-xs flex items-center justify-center mx-auto">2</div>
              <div className="font-bold text-white text-sm">Risk Assessment</div>
              <p className="text-[11px] text-slate-400">Deterministic 5-factor scoring engine with plain-language explanations.</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-2">
              <div className="h-8 w-8 rounded-full bg-purple-500/20 text-purple-400 font-bold text-xs flex items-center justify-center mx-auto">3</div>
              <div className="font-bold text-white text-sm">Readiness Scoring</div>
              <p className="text-[11px] text-slate-400">Dynamic database-derived Quantum Readiness &amp; Crypto-Agility indices.</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-2">
              <div className="h-8 w-8 rounded-full bg-orange-500/20 text-orange-400 font-bold text-xs flex items-center justify-center mx-auto">4</div>
              <div className="font-bold text-white text-sm">Prioritize &amp; Plan</div>
              <p className="text-[11px] text-slate-400">P1-P4 PQC recommendations (ML-KEM, ML-DSA, Hybrid TLS).</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-2">
              <div className="h-8 w-8 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center mx-auto">5</div>
              <div className="font-bold text-white text-sm">Simulate &amp; Verify</div>
              <p className="text-[11px] text-slate-400">Live PostgreSQL state transition and executive PDF reporting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-16 px-6 lg:px-16 border-t border-slate-800/80 bg-slate-950/40">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Platform Core Features</h2>
            <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto">
              Engineered with strict separation of concerns, PostgreSQL persistence, and NIST PQC standard alignment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                <FileCheck2 className="h-4 w-4" /> Certificate Analyzer
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Native X.509 PEM/CRT parsing via @peculiar/x509 extracting public keys, RSA modulus, EC curves, and signatures directly into the risk engine.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-2">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <Cpu className="h-4 w-4" /> Educational Threat Simulator
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Interactive visualization of Shor&apos;s discrete logarithm speedup, Grover search margins, and Mosca&apos;s Theorem ($X+Y&gt;Z$).
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-2">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
                <TrendingUp className="h-4 w-4" /> Migration Simulation Engine
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Live database state updates transitioning classical assets to FIPS 203 ML-KEM and FIPS 204 ML-DSA with dynamic readiness recalculation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 lg:px-16 border-t border-slate-800/80">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="text-xs md:text-sm text-slate-400">Technical insights for semester project presentations &amp; viva evaluation.</p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-1.5">
              <div className="font-semibold text-cyan-400 text-sm">What is the difference between Post-Quantum Cryptography and Quantum Cryptography?</div>
              <p className="text-slate-300 leading-relaxed">
                <strong>Post-Quantum Cryptography (PQC)</strong> refers to classical mathematical algorithms (e.g. lattice-based ML-KEM/ML-DSA) that run on standard computers today but are computationally resistant to attacks by quantum computers. <strong>Quantum Cryptography</strong> (such as QKD/BB84) relies on physical quantum mechanics properties (photons, superposition) and requires dedicated optical hardware.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-1.5">
              <div className="font-semibold text-cyan-400 text-sm">Why is AES-256 considered quantum-resistant while RSA-2048 is not?</div>
              <p className="text-slate-300 leading-relaxed">
                RSA relies on integer factorization, which Shor&apos;s algorithm solves in polynomial time (O((log N)^3)). AES relies on substitution-permutation networks; Grover&apos;s algorithm only provides a quadratic search speedup (O(sqrt(N))), effectively reducing AES-256 to 128 bits of security—which remains completely computationally secure.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-1.5">
              <div className="font-semibold text-cyan-400 text-sm">What are the finalized NIST Post-Quantum Standards?</div>
              <p className="text-slate-300 leading-relaxed">
                In August 2024, NIST released: <strong>FIPS 203 (ML-KEM)</strong> for key encapsulation (formerly CRYSTALS-Kyber), <strong>FIPS 204 (ML-DSA)</strong> for digital signatures (formerly CRYSTALS-Dilithium), and <strong>FIPS 205 (SLH-DSA)</strong> for stateless hash-based signatures (formerly SPHINCS+).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 px-6 lg:px-16 text-center text-xs text-slate-500">
        <div className="flex items-center justify-center gap-2 font-semibold text-slate-400 mb-1">
          <Atom className="h-4 w-4 text-cyan-400" /> Quantum Security Scanner &amp; Migration Advisor
        </div>
        <p>Quantum Computing + Cybersecurity Semester Project • Built with Next.js 15, Prisma &amp; PostgreSQL</p>
      </footer>
    </div>
  );
}
