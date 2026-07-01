"use client";
import { useState } from "react";
import { STOCK_OPTIONS, ALL_STOCKS } from "@/utils/constants";

interface StockPickerProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  exclude: string;
}

export default function StockPicker({ label, value, onChange, exclude }: StockPickerProps) {
  const [open, setOpen] = useState(false);
  const info = ALL_STOCKS.find((s) => s.t === value);

  return (
    <div style={{ position: "relative" }}>
      <label style={{
        display: "block",
        fontSize: 10,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#9c8873",
        marginBottom: 8,
        fontWeight: 500,
      }}>
        {label}
      </label>

      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "#fff",
          border: "1px solid #d4c9bb",
          borderRadius: 8,
          padding: "10px 14px",
          minWidth: 170,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          cursor: "pointer",
          fontFamily: "inherit",
          color: "#1a1612",
          transition: "border-color 0.15s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ textAlign: "left" }}>
          <span style={{
            fontSize: 17,
            fontWeight: 700,
            color: "#1a1612",
            display: "block",
            letterSpacing: "-0.02em",
            fontFamily: "'Playfair Display', serif",
          }}>
            {value}
          </span>
          <span style={{ fontSize: 10, color: "#9c8873", fontWeight: 400 }}>
            {info?.n ?? "Personnalisé"}
          </span>
        </div>
        <span style={{
          color: "#b5a898",
          fontSize: 9,
          transition: "transform 0.2s",
          display: "inline-block",
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
        }}>▼</span>
      </button>

      {open && (
        <div style={{
          position: "absolute",
          top: "calc(100% + 6px)",
          left: 0,
          zIndex: 100,
          background: "#fff",
          border: "1px solid #d4c9bb",
          borderRadius: 10,
          width: 270,
          maxHeight: 340,
          overflowY: "auto",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        }}>
          <div style={{ padding: "10px 12px", borderBottom: "1px solid #e8e0d4" }}>
            <input
              placeholder="Autre symbole (ex: UBER)"
              style={{
                background: "#f7f3ee",
                border: "1px solid #d4c9bb",
                borderRadius: 6,
                padding: "7px 11px",
                width: "100%",
                fontSize: 12,
                color: "#1a1612",
                fontFamily: "inherit",
                outline: "none",
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const v = (e.target as HTMLInputElement).value.toUpperCase().trim();
                  if (v) { onChange(v); setOpen(false); }
                }
              }}
            />
            <p style={{ fontSize: 9, color: "#b5a898", marginTop: 5, letterSpacing: "0.06em" }}>
              Appuyez sur Entrée pour valider
            </p>
          </div>

          {STOCK_OPTIONS.map((group) => (
            <div key={group.group}>
              <p style={{
                fontSize: 9,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#b5a898",
                padding: "9px 13px 4px",
                fontWeight: 600,
              }}>
                {group.group}
              </p>
              {group.stocks.map((s) => {
                const disabled = s.t === exclude;
                return (
                  <button
                    key={s.t}
                    disabled={disabled}
                    onClick={() => { onChange(s.t); setOpen(false); }}
                    style={{
                      width: "100%",
                      background: s.t === value ? "#f7f3ee" : "transparent",
                      border: "none",
                      padding: "8px 13px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      cursor: disabled ? "not-allowed" : "pointer",
                      fontFamily: "inherit",
                      opacity: disabled ? 0.3 : 1,
                    }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 600, color: s.t === value ? "#1a1612" : "#4a3f35" }}>
                      {s.t}
                    </span>
                    <span style={{ fontSize: 11, color: "#9c8873" }}>{s.n}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}