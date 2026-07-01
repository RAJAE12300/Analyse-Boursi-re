"use client";
import { useState } from "react";

interface ChartCardProps {
  title: string;
  subtitle: string;
  whatIsIt: string;
  howToRead: string;
  children: React.ReactNode;
  tip?: string;
}

export default function ChartCard({ title, subtitle, whatIsIt, howToRead, children, tip }: ChartCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{
      background: "#fff",
      border: "1px solid #d4c9bb",
      borderRadius: 12,
      overflow: "hidden",
    }}>
      <div style={{ padding: "20px 24px 0" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 10,
        }}>
          <div>
            <p style={{
              fontSize: 10,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#9c8873",
              marginBottom: 5,
              fontWeight: 500,
            }}>
              {subtitle}
            </p>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20,
              color: "#1a1612",
              fontWeight: 600,
              letterSpacing: "-0.01em",
            }}>
              {title}
            </h2>
          </div>

          <button
            onClick={() => setOpen(!open)}
            style={{
              background: "transparent",
              border: "1px solid #d4c9bb",
              borderRadius: 6,
              padding: "5px 12px",
              fontSize: 10,
              color: "#6b5e52",
              cursor: "pointer",
              fontFamily: "inherit",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {open ? "Masquer ↑" : "Comment lire ?"}
          </button>
        </div>

        {open && (
          <div style={{
            background: "#f7f3ee",
            border: "1px solid #e8e0d4",
            borderRadius: 10,
            padding: "16px 20px",
            margin: "14px 0",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
          }}>
            <div>
              <p style={{
                fontSize: 9,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#9c8873",
                marginBottom: 8,
                fontWeight: 600,
              }}>
                C&apos;est quoi ?
              </p>
              <p style={{ fontSize: 12, color: "#4a3f35", lineHeight: 1.8 }}>{whatIsIt}</p>
            </div>
            <div>
              <p style={{
                fontSize: 9,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#c8a96e",
                marginBottom: 8,
                fontWeight: 600,
              }}>
                Comment le lire ?
              </p>
              <p style={{ fontSize: 12, color: "#4a3f35", lineHeight: 1.8 }}>{howToRead}</p>
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: "14px 24px 24px" }}>
        {children}
        {tip && (
          <p style={{ fontSize: 10, color: "#9c8873", marginTop: 12, fontStyle: "italic" }}>
            💡 {tip}
          </p>
        )}
      </div>
    </div>
  );
}