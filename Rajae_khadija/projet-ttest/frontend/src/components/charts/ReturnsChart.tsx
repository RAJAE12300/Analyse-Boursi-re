import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { tooltipStyle } from "@/components/ui/CustomTooltip";

interface ReturnsChartProps {
  data: any[];
  ticker1: string;
  ticker2: string;
}

export default function ReturnsChart({ data, ticker1, ticker2 }: ReturnsChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ left: 0, right: 10, top: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d4" />
        <XAxis
          dataKey="idx"
          tick={{ fill: "#9c8873", fontSize: 10 }}
          axisLine={{ stroke: "#d4c9bb" }}
          tickLine={false}
          label={{ value: "Numéro de séance", position: "insideBottomRight", offset: -5, fill: "#9c8873", fontSize: 10 }}
        />
        <YAxis
          tick={{ fill: "#9c8873", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          width={70}
          tickFormatter={(v) => `${v.toFixed(1)}%`}
          label={{ value: "Rendement (%)", angle: -90, position: "insideLeft", fill: "#9c8873", fontSize: 10, offset: 10 }}
        />
        <Tooltip
          {...tooltipStyle}
          formatter={(v: any, n: string) => [`${Number(v).toFixed(3)}%`, n]}
          labelFormatter={(l) => `Séance n°${l}`}
        />
        <ReferenceLine y={0} stroke="#d4c9bb" strokeWidth={1.5} label={{ value: "0%", fill: "#9c8873", fontSize: 9, position: "right" }} />
        <Line type="monotone" dataKey={ticker1} stroke="#c8a96e" dot={false} strokeWidth={1.5} name={ticker1} />
        <Line type="monotone" dataKey={ticker2} stroke="#4a7c6f" dot={false} strokeWidth={1.5} strokeDasharray="5 3" name={ticker2} />
      </LineChart>
    </ResponsiveContainer>
  );
}