export function formatScore(score: number): string {
  return Math.round(score).toString();
}

export function formatAlgorithmName(algo: string, keySize?: number): string {
  if (!algo) return "Unknown";
  if (keySize && !algo.includes(keySize.toString())) {
    return `${algo}-${keySize}`;
  }
  return algo;
}

export function getRiskLevelColor(level: string): {
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  textColor: string;
  bgGlow: string;
} {
  switch (level.toUpperCase()) {
    case "CRITICAL":
      return {
        badgeBg: "bg-red-500/10",
        badgeText: "text-red-400",
        badgeBorder: "border-red-500/30",
        textColor: "text-red-500",
        bgGlow: "shadow-red-500/20",
      };
    case "HIGH":
      return {
        badgeBg: "bg-orange-500/10",
        badgeText: "text-orange-400",
        badgeBorder: "border-orange-500/30",
        textColor: "text-orange-500",
        bgGlow: "shadow-orange-500/20",
      };
    case "MEDIUM":
      return {
        badgeBg: "bg-amber-500/10",
        badgeText: "text-amber-400",
        badgeBorder: "border-amber-500/30",
        textColor: "text-amber-500",
        bgGlow: "shadow-amber-500/20",
      };
    case "LOW":
    case "QUANTUM_RESISTANT":
    default:
      return {
        badgeBg: "bg-emerald-500/10",
        badgeText: "text-emerald-400",
        badgeBorder: "border-emerald-500/30",
        textColor: "text-emerald-500",
        bgGlow: "shadow-emerald-500/20",
      };
  }
}

export function truncateString(str: string, maxLength: number): string {
  if (!str) return "";
  return str.length > maxLength ? str.substring(0, maxLength) + "..." : str;
}
