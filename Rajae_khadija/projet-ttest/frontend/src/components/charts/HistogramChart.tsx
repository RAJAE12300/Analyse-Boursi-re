import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { tooltipStyle } from "@/components/ui/CustomTooltip";
import { HistogramBin } from "@/types";

interface HistogramChartProps {
  data: HistogramBin[];
  ticker1: string;
  ticker2: string;
}

export default function HistogramChart({ data, ticker1, ticker2 }: HistogramChartProps) {
  return (
    <>
      <div style={{ display: "flex", gap: 20, marginBottom: 14, fontSize: 11, color: "#6b5e52" }}>
        <span>
          <span style={{ display: "inline-block", width: 12, height: 12, background: "#c8a96e", borderRadius: 3, marginRight: 7, opacity: 0.8, verticalAlign: "middle" }} />
          {ticker1}
        </span>
        <span>
          <span style={{ display: "inline-block", width: 12, height: 12, background: "#4a7c6f", borderRadius: 3, marginRight: 7, opacity: 0.8, verticalAlign: "middle" }} />
          {ticker2}
        </span>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ left: 0, right: 10, top: 5, bottom: 5 }} barCategoryGap="4%">
          <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d4" vertical={false} />
          <XAxis
            dataKey="bin"
            tick={{ fill: "#9c8873", fontSize: 9 }}
            tickFormatter={(v) => `${Number(v).toFixed(1)}%`}
            axisLine={{ stroke: "#d4c9bb" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#9c8873", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={45}
            label={{ value: "Nb séances", angle: -90, position: "insideLeft", fill: "#9c8873", fontSize: 10, offset: 10 }}
          />
          <Tooltip
            {...tooltipStyle}
            formatter={(v: any, n: string) => [`${v} séances`, n === "count1" ? ticker1 : ticker2]}
            labelFormatter={(l) => `Rendement ≈ ${Number(l).toFixed(2)}%`}
          />
          <ReferenceLine x={0} stroke="#d4c9bb" strokeWidth={1.5} />
          <Bar dataKey="count1" name={ticker1} fill="#c8a96e" fillOpacity={0.75} radius={[3, 3, 0, 0]} />
          <Bar dataKey="count2" name={ticker2} fill="#4a7c6f" fillOpacity={0.75} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}