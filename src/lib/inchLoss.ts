// Inch loss, calculated the same way as PMS (PMS/src/hooks/useBodyMeasurements.ts,
// calcInchLoss / INCH_LOSS_FIELDS). If you change the rule there, change it here too.
import type { BodyMeasurement } from "./types";

// Tape measurements summed for inch loss.
export const INCH_LOSS_FIELDS = ["neck", "chest", "shoulder", "tummy", "waist", "hip", "thigh", "arm"] as const;

// Sum of (earlier - later) over fields recorded in both entries, so a field
// missing from either entry doesn't count as a loss or gain.
// Positive = inches lost, negative = gained, null = nothing to compare.
export function calcInchLoss(
  earlier: Partial<BodyMeasurement> | undefined,
  later: Partial<BodyMeasurement> | undefined,
): number | null {
  if (!earlier || !later) return null;
  let total = 0;
  let compared = 0;
  for (const field of INCH_LOSS_FIELDS) {
    const a = earlier[field];
    const b = later[field];
    if (a === null || a === undefined || b === null || b === undefined) continue;
    total += Number(a) - Number(b);
    compared++;
  }
  return compared ? Math.round(total * 10) / 10 : null;
}

export function formatInchLoss(value: number | null | undefined): string {
  if (value === null || value === undefined) return "—";
  if (value === 0) return "No change";
  return value > 0 ? `${value} in lost` : `${Math.abs(value)} in gained`;
}
