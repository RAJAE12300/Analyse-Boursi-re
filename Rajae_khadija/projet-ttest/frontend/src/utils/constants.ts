import { StockGroup } from "@/types";

export const API = "http://127.0.0.1:5000";

export const COLORS = {
  bg: "#4A2C73",
  bgSecondary: "#5B3687",
  card: "#7B4DA8",
  border: "#B05BC5",
  borderLight: "#A86BC8",
  yellow: "#FFD83D",
  yellowDark: "#F8B933",
  gold: "#E8A320",
  purple: "#D07BFF",
  text: "#F7E8FF",
  textSoft: "#D7B7F5",
};

export const STOCK_OPTIONS: StockGroup[] = [
  {
    group: "Technologie",
    stocks: [
      { t: "AAPL", n: "Apple" },
      { t: "MSFT", n: "Microsoft" },
      { t: "GOOGL", n: "Alphabet" },
      { t: "META", n: "Meta" },
      { t: "NVDA", n: "NVIDIA" },
      { t: "AMZN", n: "Amazon" },
      { t: "TSLA", n: "Tesla" },
    ],
  },
  {
    group: "Finance",
    stocks: [
      { t: "JPM", n: "JP Morgan" },
      { t: "BAC", n: "Bank of America" },
      { t: "GS", n: "Goldman Sachs" },
      { t: "MS", n: "Morgan Stanley" },
    ],
  },
  {
    group: "Santé",
    stocks: [
      { t: "JNJ", n: "Johnson & Johnson" },
      { t: "PFE", n: "Pfizer" },
      { t: "UNH", n: "UnitedHealth" },
    ],
  },
  {
    group: "Energie",
    stocks: [
      { t: "XOM", n: "ExxonMobil" },
      { t: "CVX", n: "Chevron" },
      { t: "BP", n: "BP" },
    ],
  },
  {
    group: "Consommation",
    stocks: [
      { t: "KO", n: "Coca-Cola" },
      { t: "MCD", n: "McDonald's" },
      { t: "NKE", n: "Nike" },
    ],
  },
];

export const ALL_STOCKS = STOCK_OPTIONS.flatMap((g) => g.stocks);

export const PERIOD_LABELS: Record<string, string> = {
  "1mo": "1 mois",
  "3mo": "3 mois",
  "6mo": "6 mois",
  "1y": "1 an",
  "2y": "2 ans",
};

export const TABS = [
  { id: "prices",  label: "Prix clôture" },
  { id: "returns", label: "Rendements" },
  { id: "histo",   label: "Histogramme" },
  { id: "boxplot", label: "Boxplot" },
  { id: "scatter", label: "Dispersion" },
];