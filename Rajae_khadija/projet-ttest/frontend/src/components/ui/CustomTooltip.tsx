export default function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #d4c9bb",
      borderRadius: 8,
      padding: "10px 14px",
      fontSize: 12,
      color: "#1a1612",
      fontFamily: "'IBM Plex Sans', sans-serif",
      boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    }}>
      {label !== undefined && (
        <p style={{ color: "#9c8873", marginBottom: 6, fontSize: 10, letterSpacing: "0.06em" }}>
          {label}
        </p>
      )}
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color || "#1a1612", margin: "3px 0" }}>
          <strong>{p.name}</strong> :{" "}
          {typeof p.value === "number" ? p.value.toFixed(4) : p.value}
        </p>
      ))}
    </div>
  );
}

export const tooltipStyle = {
  contentStyle: {
    backgroundColor: "#fff",
    border: "1px solid #d4c9bb",
    borderRadius: 8,
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: 12,
    color: "#1a1612",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  },
};