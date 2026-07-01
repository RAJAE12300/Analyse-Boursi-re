"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StockPicker from "@/components/dashboard/StockPicker";
import ChartCard from "@/components/dashboard/ChartCard";
import BoxPlotSVG from "@/components/dashboard/BoxPlotSVG";
import KPI from "@/components/dashboard/KPI";
import ResultCard from "@/components/dashboard/ResultCard";
import Tabs from "@/components/ui/Tabs";
import PricesChart from "@/components/charts/PricesChart";
import ReturnsChart from "@/components/charts/ReturnsChart";
import HistogramChart from "@/components/charts/HistogramChart";
import ScatterPlot from "@/components/charts/ScatterPlot";
import { computeDualHistogram, boxplotStats } from "@/utils/statistics";
import { API, ALL_STOCKS, PERIOD_LABELS } from "@/utils/constants";
import { TTestResult } from "@/types";

export default function Dashboard() {
  const [ticker1, setTicker1] = useState("AAPL");
  const [ticker2, setTicker2] = useState("MSFT");
  const [period, setPeriod] = useState("1y");
  const [activeTab, setActiveTab] = useState("prices");

  const [historyData,  setHistoryData]  = useState<any[]>([]);
  const [history2Data, setHistory2Data] = useState<any[]>([]);
  const [returns1, setReturns1] = useState<number[]>([]);
  const [returns2, setReturns2] = useState<number[]>([]);
  const [ttestResult, setTtestResult] = useState<TTestResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [analyzed, setAnalyzed] = useState(false);

  const info1 = ALL_STOCKS.find(s => s.t === ticker1);
  const info2 = ALL_STOCKS.find(s => s.t === ticker2);

  const analyze = async () => {
    setLoading(true); setError(""); setTtestResult(null);
    setHistoryData([]); setHistory2Data([]); setReturns1([]); setReturns2([]); setAnalyzed(false);
    try {
      const [r1, r2, rt] = await Promise.all([
        fetch(`${API}/api/stock/history`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ticker: ticker1, period }) }),
        fetch(`${API}/api/stock/history`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ticker: ticker2, period }) }),
        fetch(`${API}/api/ttest/tickers`,  { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ticker1, ticker2, period }) }),
      ]);
      const d1 = await r1.json(), d2 = await r2.json(), dt = await rt.json();
      const c1: number[] = d1.closes, c2: number[] = d2.closes;
      const ret1 = c1.slice(1).map((v, i) => (v - c1[i]) / c1[i]);
      const ret2 = c2.slice(1).map((v, i) => (v - c2[i]) / c2[i]);
      setHistoryData(d1.dates.map((d: string, i: number) => ({ date: d, [ticker1]: d1.closes[i] })));
      setHistory2Data(d2.dates.map((d: string, i: number) => ({ date: d, [ticker2]: d2.closes[i] })));
      setReturns1(ret1); setReturns2(ret2); setTtestResult(dt);
      setAnalyzed(true); setActiveTab("prices");
    } catch {
      setError("Impossible de contacter l'API. Vérifiez que le backend Flask est lancé sur le port 5000.");
    }
    setLoading(false);
  };

  const mergedData       = historyData.map((item, i) => ({ date: item.date, [ticker1]: item[ticker1], [ticker2]: history2Data[i]?.[ticker2] ?? null }));
  const returnsChartData = returns1.map((v, i) => ({ idx: i, [ticker1]: +(v * 100).toFixed(4), [ticker2]: returns2[i] != null ? +(returns2[i] * 100).toFixed(4) : null }));
  const histogramData    = computeDualHistogram(returns1.map(v => +(v * 100).toFixed(4)), returns2.map(v => +(v * 100).toFixed(4)));
  const scatterData1     = returns1.slice(0, -1).map((v, i) => ({ x: +(v * 100).toFixed(4), y: +(returns1[i + 1] * 100).toFixed(4) }));
  const scatterData2     = returns2.slice(0, -1).map((v, i) => ({ x: +(v * 100).toFixed(4), y: +(returns2[i + 1] * 100).toFixed(4) }));
  const box1 = boxplotStats(returns1.map(v => +(v * 100).toFixed(4)));
  const box2 = boxplotStats(returns2.map(v => +(v * 100).toFixed(4)));

  return (
    <main style={{
      fontFamily: "'IBM Plex Sans', sans-serif",
      background: "#f2ede6",
      minHeight: "100vh",
      color: "#1a1612",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        input, select { color: #1a1612 !important; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #e8e0d4; }
        ::-webkit-scrollbar-thumb { background: #b5a898; border-radius: 2px; }
        button { transition: all 0.15s ease; }
      `}</style>

      <Header />

      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "32px 40px", display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Formulaire */}
        <div style={{
          background: "#fff",
          border: "1px solid #d4c9bb",
          borderRadius: 12,
          padding: "24px 28px",
        }}>
          <p style={{ fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "#9c8873", marginBottom: 20, fontWeight: 600 }}>
            Paramètres de l&apos;analyse
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 22 }}>
            <StockPicker label="Action 1" value={ticker1} onChange={setTicker1} exclude={ticker2} />

            <div style={{ display: "flex", alignItems: "center", paddingBottom: 10 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <span style={{ fontSize: 18, color: "#d4c9bb" }}>⇄</span>
                <span style={{ fontSize: 10, color: "#b5a898", fontStyle: "italic", letterSpacing: "0.1em" }}>vs</span>
              </div>
            </div>

            <StockPicker label="Action 2" value={ticker2} onChange={setTicker2} exclude={ticker1} />

            {/* Période */}
            <div>
              <label style={{ display: "block", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "#9c8873", marginBottom: 8, fontWeight: 500 }}>
                Période
              </label>
              <div style={{ display: "flex", gap: 5 }}>
                {["1mo", "3mo", "6mo", "1y", "2y"].map(p => (
                  <button key={p} onClick={() => setPeriod(p)} style={{
                    background: period === p ? "#1a1612" : "#f7f3ee",
                    color: period === p ? "#f2ede6" : "#6b5e52",
                    border: `1px solid ${period === p ? "#1a1612" : "#d4c9bb"}`,
                    borderRadius: 6,
                    padding: "8px 13px",
                    fontSize: 11,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontWeight: period === p ? 600 : 400,
                    letterSpacing: "0.02em",
                  }}>
                    {PERIOD_LABELS[p]}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={analyze} disabled={loading} style={{
              background: "#1a1612",
              color: "#f2ede6",
              border: "none",
              borderRadius: 8,
              padding: "11px 30px",
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "inherit",
              opacity: loading ? 0.6 : 1,
              alignSelf: "flex-end",
              height: 44,
            }}>
              {loading ? "Analyse en cours…" : "Lancer l'analyse"}
            </button>
          </div>

          {analyzed && (
            <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid #e8e0d4", display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#c8a96e", display: "inline-block" }} />
                <span style={{ fontSize: 13, color: "#1a1612", fontWeight: 600 }}>{ticker1}</span>
                <span style={{ fontSize: 11, color: "#9c8873" }}>{info1?.n ?? ""}</span>
              </div>
              <span style={{ fontSize: 11, color: "#d4c9bb" }}>comparé à</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4a7c6f", display: "inline-block" }} />
                <span style={{ fontSize: 13, color: "#1a1612", fontWeight: 600 }}>{ticker2}</span>
                <span style={{ fontSize: 11, color: "#9c8873" }}>{info2?.n ?? ""}</span>
              </div>
              <span style={{ fontSize: 11, color: "#d4c9bb" }}>·</span>
              <span style={{ fontSize: 11, color: "#9c8873" }}>{PERIOD_LABELS[period]}</span>
            </div>
          )}
        </div>

        {error && (
          <div style={{
            border: "1px solid #e8c4bc",
            background: "#fdf5f3",
            color: "#c0614a",
            padding: "14px 20px",
            borderRadius: 10,
            fontSize: 13,
          }}>
            ⚠ {error}
          </div>
        )}

        {/* Graphiques */}
        {analyzed && (
          <div style={{
            background: "#fff",
            border: "1px solid #d4c9bb",
            borderRadius: 12,
            overflow: "hidden",
          }}>
            <Tabs active={activeTab} onChange={setActiveTab} />

            {/* Légende */}
            <div style={{ display: "flex", gap: 20, alignItems: "center", padding: "18px 28px 0", flexWrap: "wrap" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#6b5e52" }}>
                <span style={{ width: 22, height: 2, background: "#c8a96e", display: "inline-block", borderRadius: 2 }} />
                {ticker1} {info1 ? `— ${info1.n}` : ""}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#6b5e52" }}>
                <span style={{ width: 22, display: "inline-block", borderTop: "2px dashed #4a7c6f" }} />
                {ticker2} {info2 ? `— ${info2.n}` : ""}
              </span>
              <span style={{ marginLeft: "auto", fontSize: 10, color: "#9c8873", fontStyle: "italic" }}>
                Période : {PERIOD_LABELS[period]}
              </span>
            </div>

            <div style={{ padding: "14px 28px 28px" }}>

              {activeTab === "prices" && (
                <ChartCard
                  title={`${ticker1} vs ${ticker2} — Prix de clôture`}
                  subtitle="Évolution des prix · USD"
                  whatIsIt="Montre l'évolution du prix brut en dollars au fil du temps. Chaque point = prix de clôture d'une séance boursière."
                  howToRead={`Courbe bronze = ${ticker1}, courbe verte pointillée = ${ticker2}. Une montée régulière = tendance haussière.`}
                  tip="Si les deux courbes montent et descendent ensemble, les actions sont corrélées."
                >
                  <PricesChart data={mergedData} ticker1={ticker1} ticker2={ticker2} />
                </ChartCard>
              )}

              {activeTab === "returns" && (
                <ChartCard
                  title="Rendements journaliers (%)"
                  subtitle="Données brutes utilisées pour le test t de Welch"
                  whatIsIt="Montre la variation % du prix jour après jour. Formule : (Prix_aujourd'hui − Prix_hier) / Prix_hier × 100."
                  howToRead={`La ligne zéro = référence. Au-dessus = journée positive. Le test t compare si la moyenne de ${ticker1} est différente de ${ticker2}.`}
                  tip="Des oscillations plus grandes = action plus volatile = plus risquée."
                >
                  <ReturnsChart data={returnsChartData} ticker1={ticker1} ticker2={ticker2} />
                </ChartCard>
              )}

              {activeTab === "histo" && (
                <ChartCard
                  title="Distribution des rendements — Histogramme"
                  subtitle="Vérification de la normalité · Hypothèse du test t"
                  whatIsIt="Regroupe tous les rendements en intervalles et compte combien de jours tombent dans chaque intervalle."
                  howToRead={`Axe X = niveaux de rendement (%). Axe Y = nombre de séances. Barres bronze = ${ticker1}, barres vertes = ${ticker2}.`}
                  tip="Une cloche centrée sur 0% valide l'hypothèse de normalité."
                >
                  <HistogramChart data={histogramData} ticker1={ticker1} ticker2={ticker2} />
                </ChartCard>
              )}

              {activeTab === "boxplot" && box1 && box2 && (
                <ChartCard
                  title="Boîte à moustaches — Comparaison des dispersions"
                  subtitle="Médiane · IQR · Outliers · Symétrie"
                  whatIsIt="Résumé graphique de la distribution : où se situe le rendement typique, quelle est la dispersion normale, et quels jours étaient exceptionnels."
                  howToRead="Ligne pleine = médiane, ligne pointillée = moyenne. Largeur de boîte = IQR (50% des données). Cercles = outliers."
                  tip="Si les boîtes ne se chevauchent pas, les distributions sont très différentes — renforce le rejet de H₀."
                >
                  <div style={{ background: "#f7f3ee", borderRadius: 10, padding: "22px 14px 12px", border: "1px solid #e8e0d4" }}>
                    <BoxPlotSVG stats1={box1} stats2={box2} label1={ticker1} label2={ticker2} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 16 }}>
                    {([{ st: box1, label: ticker1, color: "#c8a96e" }, { st: box2, label: ticker2, color: "#4a7c6f" }]).map(({ st, label, color }) => (
                      <div key={label} style={{ background: "#f7f3ee", borderRadius: 10, padding: "16px 18px", border: "1px solid #e8e0d4" }}>
                        <p style={{ fontSize: 11, color, fontWeight: 700, marginBottom: 12 }}>{label}</p>
                        {([
                          ["Q1", `${st.q1.toFixed(3)}%`, "75% des jours au-dessus"],
                          ["Médiane", `${st.median.toFixed(3)}%`, "Rendement typique"],
                          ["Q3", `${st.q3.toFixed(3)}%`, "25% des jours au-dessus"],
                          ["IQR", `${(st.q3 - st.q1).toFixed(3)}%`, "Zone de dispersion normale"],
                          ["Min normal", `${st.lower.toFixed(3)}%`, "Pire journée normale"],
                          ["Max normal", `${st.upper.toFixed(3)}%`, "Meilleure journée normale"],
                          ["Outliers", `${st.outliers.length} jours`, "Journées exceptionnelles"],
                        ] as [string, string, string][]).map(([k, v, hint], i, arr) => (
                          <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "7px 0", borderBottom: i < arr.length - 1 ? "1px solid #e8e0d4" : "none", gap: 8 }}>
                            <div>
                              <span style={{ fontSize: 11, color: "#9c8873", display: "block" }}>{k}</span>
                              <span style={{ fontSize: 9, color: "#c4b9ac", fontStyle: "italic" }}>{hint}</span>
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 500, color: "#1a1612", whiteSpace: "nowrap", fontFamily: "'IBM Plex Mono', monospace" }}>{v}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </ChartCard>
              )}

              {activeTab === "scatter" && (
                <ChartCard
                  title="Graphique de dispersion — Autocorrélation"
                  subtitle={`Rendement J vs Rendement J+1 · ${ticker1} & ${ticker2}`}
                  whatIsIt="Compare le rendement du jour J (axe X) et du lendemain J+1 (axe Y). Pour des marchés efficients, les rendements sont indépendants."
                  howToRead={`Un nuage sans forme = marchés efficients. Points bronze = ${ticker1}, points verts = ${ticker2}.`}
                  tip="Un nuage sans forme = marchés efficients — le rendement de demain ne se prédit pas depuis aujourd'hui."
                >
                  <ScatterPlot data1={scatterData1} data2={scatterData2} ticker1={ticker1} ticker2={ticker2} />
                </ChartCard>
              )}
            </div>
          </div>
        )}

        {/* Résultats T-test */}
        {ttestResult && (
          <>
            <div style={{
              borderRadius: 12,
              padding: "24px 28px",
              border: `1px solid ${ttestResult.significant ? "#e8c4bc" : "#c4ddd4"}`,
              background: ttestResult.significant ? "#fdf5f3" : "#f3faf7",
            }}>
              <p style={{ fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "#9c8873", marginBottom: 10, fontWeight: 600 }}>
                Conclusion statistique — α = 0.05
              </p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: ttestResult.significant ? "#c0614a" : "#4a7c6f", marginBottom: 10, fontWeight: 600 }}>
                {ttestResult.significant ? "Rejet de H₀ — Différence significative" : "Non-rejet de H₀ — Pas de différence significative"}
              </h2>
              <p style={{ fontSize: 12, color: "#4a3f35", lineHeight: 1.8, maxWidth: 720 }}>{ttestResult.interpretation}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 12 }}>
              <KPI label="t-statistique" value={ttestResult.t_statistic} sub="Welch's t-test" variant="gold" />
              <KPI label="p-value" value={ttestResult.p_value} sub={ttestResult.significant ? "< α = 0.05" : "≥ α = 0.05"} variant={ttestResult.significant ? "alert" : "default"} />
              <KPI label="Degrés de liberté" value={ttestResult.degrees_of_freedom} sub="Welch–Satterthwaite" />
              <KPI label="Seuil α" value={ttestResult.alpha} sub="Confiance 95%" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <ResultCard stats={ttestResult.group1_stats} color="#c8a96e" />
              <ResultCard stats={ttestResult.group2_stats} color="#4a7c6f" />
            </div>

            <div style={{ borderLeft: "2px solid #d4c9bb", paddingLeft: 20 }}>
              <p style={{ fontSize: 11, color: "#6b5e52", lineHeight: 1.9 }}>
                <strong style={{ color: "#1a1612" }}>Méthodologie :</strong> Le test <em>t</em> de Welch (1947) ne suppose pas l&apos;égalité des variances entre les deux groupes. Les rendements journaliers sont calculés via pct_change() sur les prix de clôture ajustés récupérés depuis Yahoo Finance. H₀ : μ₁ = μ₂ · H₁ : μ₁ ≠ μ₂ · Seuil α = 0.05.
              </p>
            </div>
          </>
        )}

        {/* État initial */}
        {!analyzed && !loading && !error && (
          <div style={{ textAlign: "center", padding: "90px 0" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 72, marginBottom: 18, color: "rgba(26,22,18,0.08)", fontWeight: 400 }}>∑</div>
            <p style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#b5a898" }}>
              Sélectionnez deux actions et lancez l&apos;analyse
            </p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}