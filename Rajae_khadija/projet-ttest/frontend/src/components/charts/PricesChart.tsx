import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { tooltipStyle } from "@/components/ui/CustomTooltip";

interface PricesChartProps {
  data: any[];
  ticker1: string;
  ticker2: string;
}

export default function PricesChart({ data, ticker1, ticker2 }: PricesChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ left: 0, right: 10, top: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d4" />
        <XAxis
          dataKey="date"
          tick={{ fill: "#9c8873", fontSize: 10 }}
          tickFormatter={(v) => v.slice(5)}
          axisLine={{ stroke: "#d4c9bb" }}
          tickLine={false}
          label={{ value: "Date (MM-JJ)", position: "insideBottomRight", offset: -5, fill: "#9c8873", fontSize: 10 }}
        />
        <YAxis
          tick={{ fill: "#9c8873", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          width={70}
          tickFormatter={(v) => `$${v}`}
          label={{ value: "Prix (USD)", angle: -90, position: "insideLeft", fill: "#9c8873", fontSize: 10, offset: 10 }}
        />
        <Tooltip
          {...tooltipStyle}
          labelFormatter={(l) => `Date : ${l}`}
          formatter={(v: any, n: string) => [`$${Number(v).toFixed(2)}`, n]}
        />
        <Line type="monotone" dataKey={ticker1} stroke="#c8a96e" dot={false} strokeWidth={2} name={ticker1} />
        <Line type="monotone" dataKey={ticker2} stroke="#4a7c6f" dot={false} strokeWidth={2} strokeDasharray="5 3" name={ticker2} />
      </LineChart>
    </ResponsiveContainer>
  );
}