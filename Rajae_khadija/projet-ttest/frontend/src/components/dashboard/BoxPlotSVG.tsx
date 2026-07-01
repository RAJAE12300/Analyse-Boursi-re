import { BoxStats } from "@/types";

interface BoxPlotSVGProps {
  stats1: BoxStats;
  stats2: BoxStats;
  label1: string;
  label2: string;
}

export default function BoxPlotSVG({ stats1, stats2, label1, label2 }: BoxPlotSVGProps) {
  if (!stats1 || !stats2) return null;

  const allVals = [
    stats1.lower, stats1.upper,
    stats2.lower, stats2.upper,
    ...stats1.outliers.slice(0, 20),
    ...stats2.outliers.slice(0, 20),
  ];
  const domainMin = Math.min(...allVals);
  const domainMax = Math.max(...allVals);
  const range = domainMax - domainMin || 1;
  const pad = 80, chartW = 680, chartH = 240, plotW = chartW - pad * 2;
  const toX = (v: number) => pad + ((v - domainMin) / range) * plotW;

  const drawBox = (st: BoxStats, y: number, color: string) => {
    const x1 = toX(st.lower), xQ1 = toX(st.q1), xMed = toX(st.median);
    const xMean = toX(st.mean), xQ3 = toX(st.q3), x2 = toX(st.upper);
    return (
      <g>
        <line x1={x1} x2={xQ1} y1={y} y2={y} stroke={color} strokeWidth={1.5} strokeDasharray="4 3" opacity={0.5} />
        <line x1={xQ3} x2={x2} y1={y} y2={y} stroke={color} strokeWidth={1.5} strokeDasharray="4 3" opacity={0.5} />
        <rect x={xQ1} y={y - 20} width={xQ3 - xQ1} height={40} fill={color + "22"} stroke={color} strokeWidth={1.8} rx={4} />
        <line x1={xMed} x2={xMed} y1={y - 20} y2={y + 20} stroke={color} strokeWidth={3} />
        <line x1={xMean} x2={xMean} y1={y - 20} y2={y + 20} stroke="#6b5e52" strokeWidth={1.5} strokeDasharray="3 3" opacity={0.5} />
        <line x1={x1} x2={x1} y1={y - 9} y2={y + 9} stroke={color} strokeWidth={1.8} />
        <line x1={x2} x2={x2} y1={y - 9} y2={y + 9} stroke={color} strokeWidth={1.8} />
        {st.outliers.slice(0, 40).map((o, i) => (
          <circle key={i} cx={toX(o)} cy={y} r={3} fill="none" stroke={color} strokeWidth={1.2} opacity={0.4} />
        ))}
      </g>
    );
  };

  return (
    <svg width="100%" viewBox={`0 0 ${chartW} ${chartH}`} style={{ overflow: "visible" }}>
      {Array.from({ length: 7 }, (_, i) => {
        const v = domainMin + (i / 6) * range;
        const x = toX(v);
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={40} y2={chartH - 45} stroke="#e8e0d4" strokeWidth={1} />
            <text x={x} y={chartH - 28} textAnchor="middle" fontSize={9} fill="#9c8873">
              {(v * 100).toFixed(2)}%
            </text>
          </g>
        );
      })}
      <text x={chartW / 2} y={chartH - 10} textAnchor="middle" fontSize={9} fill="#9c8873">
        Rendement journalier (%)
      </text>
      {drawBox(stats1, 90, "#c8a96e")}
      {drawBox(stats2, 160, "#4a7c6f")}
      <text x={pad - 10} y={94} textAnchor="end" fontSize={11} fill="#c8a96e" fontFamily="IBM Plex Sans" fontWeight="600">{label1}</text>
      <text x={pad - 10} y={164} textAnchor="end" fontSize={11} fill="#4a7c6f" fontFamily="IBM Plex Sans" fontWeight="600">{label2}</text>

      {([["Q1", stats1.q1], ["Médiane", stats1.median], ["Q3", stats1.q3]] as [string, number][]).map(([lbl, val]) => (
        <text key={lbl} x={toX(val)} y={62} textAnchor="middle" fontSize={8} fill="#c8a96e" opacity={lbl === "Médiane" ? 1 : 0.7}>
          {lbl}
        </text>
      ))}

      <rect x={chartW - 175} y={8} width={165} height={30} rx={6} fill="#f7f3ee" stroke="#e8e0d4" strokeWidth={1} />
      <line x1={chartW - 165} x2={chartW - 150} y1={23} y2={23} stroke="#c8a96e" strokeWidth={2.5} />
      <text x={chartW - 145} y={27} fontSize={9} fill="#6b5e52">Médiane</text>
      <line x1={chartW - 105} x2={chartW - 90} y1={23} y2={23} stroke="#6b5e52" strokeWidth={1.5} strokeDasharray="3 3" opacity={0.6} />
      <text x={chartW - 85} y={27} fontSize={9} fill="#6b5e52">Moyenne</text>
    </svg>
  );
}