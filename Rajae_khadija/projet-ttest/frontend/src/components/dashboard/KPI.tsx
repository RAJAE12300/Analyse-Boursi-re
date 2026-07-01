interface KPIProps {
  label: string;
  value: string | number;
  sub: string;
  variant?: "gold" | "alert" | "default";
}

export default function KPI({ label, value, sub, variant = "default" }: KPIProps) {
  const valueColor =
    variant === "gold" ? "#c8a96e" :
    variant === "alert" ? "#c0614a" :
    "#4a7c6f";

  return (
    <div style={{
      background: "#fff",
      border: "1px solid #d4c9bb",
      borderRadius: 10,
      padding: "18px 20px",
    }}>
      <div style={{
        fontSize: 22,
        fontWeight: 700,
        marginBottom: 5,
        letterSpacing: "-0.02em",
        color: valueColor,
        fontFamily: "'IBM Plex Mono', monospace",
      }}>
        {value}
      </div>
      <div style={{
        fontSize: 9,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        color: "#9c8873",
        marginBottom: 4,
        fontWeight: 600,
      }}>
        {label}
      </div>
      <div style={{ fontSize: 10, color: "#b5a898", fontStyle: "italic" }}>
        {sub}
      </div>
    </div>
  );
}