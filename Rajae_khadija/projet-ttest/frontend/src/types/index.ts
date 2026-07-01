export interface StockOption {
  t: string;
  n: string;
}

export interface StockGroup {
  group: string;
  stocks: StockOption[];
}

export interface HistoryPoint {
  date: string;
  [ticker: string]: string | number;
}

export interface ReturnPoint {
  idx: number;
  [ticker: string]: number | null;
}

export interface HistogramBin {
  bin: number;
  count1: number;
  count2: number;
}

export interface BoxStats {
  q1: number;
  median: number;
  q3: number;
  lower: number;
  upper: number;
  outliers: number[];
  mean: number;
}

export interface GroupStats {
  label: string;
  mean: string;
  std: string;
  median: string;
  variance: string;
  min: string;
  max: string;
  size: number;
}

export interface TTestResult {
  t_statistic: string;
  p_value: string;
  degrees_of_freedom: string;
  alpha: number;
  significant: boolean;
  interpretation: string;
  group1_stats: GroupStats;
  group2_stats: GroupStats;
}