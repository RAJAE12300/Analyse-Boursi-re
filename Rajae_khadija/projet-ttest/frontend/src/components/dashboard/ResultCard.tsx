import { GroupStats } from "@/types";

interface ResultCardProps {
  stats: GroupStats;
  color: string;
}

export default function ResultCard({ stats, color }: ResultCardProps) {
  const rows: [string, string | number, string][] = [
    ["Moyenne (μ)", stats.mean, "Rendement moyen par séance"],
    ["Écart-type (σ)", stats.std, "Mesure de la volatilité"],
    ["Médiane", stats.median, "50e percentile"],
    ["Variance (σ²)", stats.variance, "Dispersion au carré"],
    ["Minimum", stats.min, "Pire journée"],
    ["Maximum", stats.max, "Meilleure journée"],
    ["Observations (n)", stats.size, "Séances analysées"],
  ];

  return (
    <div style={{
      background: "#fff",
      border: "1px solid #d4c9bb",
      borderRadius: 12,
      padding: "22px",
    }}>
      <h3 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 18,
        color,
        marginBottom: 16,
        paddingBottom: 14,
        borderBottom: "1px solid #e8e0d4",
        fontWeight: 600,
      }}>
        {stats.label}
      </h3>

      {rows.map(([label, val, hint], i) => (
        <div key={String(label)} style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          padding: "8px 0",
          borderBottom: i < rows.length - 1 ? "1px solid #f0ebe4" : "none",
          gap: 8,
        }}>
          <div>
            <span style={{ fontSize: 11, color: "#9c8873", fontStyle: "italic", display: "block" }}>{label}</span>
            <span style={{ fontSize: 9, color: "#c4b9ac" }}>{hint}</span>
          </div>
          <span style={{
            fontSize: 12,
            fontWeight: 500,
            color: "#1a1612",
            whiteSpace: "nowrap",
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            {val}
          </span>
        </div>
      ))}
    </div>
  );
}