export default function Header() {
  return (
    <header style={{
      borderBottom: "1px solid #d4c9bb",
      padding: "20px 40px",
      background: "#f2ede6",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      <div style={{
        maxWidth: 1140,
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <div>
          <p style={{
            fontSize: 10,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#9c8873",
            marginBottom: 4,
            fontWeight: 500,
          }}>
            Statistiques financières
          </p>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 26,
            color: "#1a1612",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}>
            Analyse Boursière
          </h1>
          <p style={{
            fontSize: 11,
            color: "#9c8873",
            marginTop: 4,
            fontStyle: "italic",
            fontFamily: "'IBM Plex Sans', sans-serif",
          }}>
            Test <em>t</em> de Student indépendant · Welch&apos;s method
          </p>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 11,
          color: "#6b5e52",
          background: "#ebe4da",
          border: "1px solid #d4c9bb",
          borderRadius: 6,
          padding: "7px 14px",
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          <span style={{
            width: 6, height: 6,
            borderRadius: "50%",
            background: "#5a9e6f",
            display: "inline-block",
          }} />
          localhost:5000 · actif
        </div>
      </div>
    </header>
  );
}