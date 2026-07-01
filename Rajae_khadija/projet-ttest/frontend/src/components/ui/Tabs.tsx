import { TABS } from "@/utils/constants";

interface TabsProps {
  active: string;
  onChange: (id: string) => void;
}

export default function Tabs({ active, onChange }: TabsProps) {
  return (
    <div style={{
      display: "flex",
      borderBottom: "1px solid #e8e0d4",
      overflowX: "auto",
      background: "#f7f3ee",
    }}>
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          style={{
            padding: "13px 22px",
            fontSize: 11,
            background: active === tab.id ? "#fff" : "transparent",
            color: active === tab.id ? "#1a1612" : "#9c8873",
            borderBottom: active === tab.id ? "2px solid #1a1612" : "2px solid transparent",
            borderTop: "none",
            borderLeft: "none",
            borderRight: "none",
            fontWeight: active === tab.id ? 600 : 400,
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}