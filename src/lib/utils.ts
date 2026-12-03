import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function generateCandidateId(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `VSTEP-2026-${digits}`;
}

/**
 * Converts a raw 0-10 VSTEP score into its official CEFR band (B1, B2, C1, or Below B1).
 * Official VSTEP 3-5 scale:
 * - 4.0 - 5.5 -> B1 (Level 3)
 * - 6.0 - 8.0 -> B2 (Level 4)
 * - 8.5 - 10.0 -> C1 (Level 5)
 */
export function getVstepCefrBand(scoreOnTen: number): {
  band: "Below B1" | "B1 (Level 3)" | "B2 (Level 4)" | "C1 (Level 5)";
  shortBand: string;
  roundedScore: number;
} {
  const roundedScore = Math.round(scoreOnTen * 2) / 2;
  if (roundedScore >= 8.5) {
    return { band: "C1 (Level 5)", shortBand: "C1", roundedScore };
  }
  if (roundedScore >= 6.0) {
    return { band: "B2 (Level 4)", shortBand: "B2", roundedScore };
  }
  if (roundedScore >= 4.0) {
    return { band: "B1 (Level 3)", shortBand: "B1", roundedScore };
  }
  return { band: "Below B1", shortBand: "< B1", roundedScore };
}
