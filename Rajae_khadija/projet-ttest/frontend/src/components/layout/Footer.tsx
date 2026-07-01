export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid #d4c9bb",
      marginTop: 48,
      background: "#ebe4da",
    }}>
      <div style={{
        maxWidth: 1140,
        margin: "0 auto",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}>
        <div>
          <p style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 15,
            color: "#1a1612",
            fontWeight: 600,
            marginBottom: 3,
          }}>
            Analyse Boursière
          </p>
          <p style={{ fontSize: 11, color: "#9c8873", lineHeight: 1.6 }}>
            Comparaison de rendements boursiers par test <em>t</em> de Welch.
          </p>
        </div>
        <span style={{
          fontSize: 10,
          color: "#b5a898",
          letterSpacing: "0.08em",
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          © 2025/2026 — Big Data Analytics
        </span>
      </div>
    </footer>
  );
}