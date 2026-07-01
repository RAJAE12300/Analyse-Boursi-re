import { BoxStats, HistogramBin } from "@/types";

export function computeDualHistogram(
  data1: number[],
  data2: number[],
  bins = 22
): HistogramBin[] {
  if (!data1.length || !data2.length) return [];
  const all = [...data1, ...data2];
  const min = Math.min(...all);
  const max = Math.max(...all);
  const w = (max - min) / bins;
  const b: HistogramBin[] = Array.from({ length: bins }, (_, i) => ({
    bin: +(min + i * w).toFixed(4),
    count1: 0,
    count2: 0,
  }));
  data1.forEach((v) => {
    const i = Math.min(Math.floor((v - min) / w), bins - 1);
    b[i].count1++;
  });
  data2.forEach((v) => {
    const i = Math.min(Math.floor((v - min) / w), bins - 1);
    b[i].count2++;
  });
  return b;
}

export function boxplotStats(data: number[]): BoxStats | null {
  if (!data.length) return null;
  const s = [...data].sort((a, b) => a - b);
  const n = s.length;
  const q1 = s[Math.floor(n * 0.25)];
  const median = s[Math.floor(n * 0.5)];
  const q3 = s[Math.floor(n * 0.75)];
  const iqr = q3 - q1;
  const lower = Math.max(s[0], q1 - 1.5 * iqr);
  const upper = Math.min(s[n - 1], q3 + 1.5 * iqr);
  return {
    q1,
    median,
    q3,
    lower,
    upper,
    outliers: s.filter((v) => v < lower || v > upper),
    mean: data.reduce((a, b) => a + b, 0) / n,
  };
}