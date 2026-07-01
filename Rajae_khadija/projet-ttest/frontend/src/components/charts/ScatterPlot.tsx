import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis, ReferenceLine } from "recharts";
import CustomTooltip from "@/components/ui/CustomTooltip";

interface ScatterPlotProps {
  data1: { x: number; y: number }[];
  data2: { x: number; y: number }[];
  ticker1: string;
  ticker2: string;
}

export default function ScatterPlot({ data1, data2, ticker1, ticker2 }: ScatterPlotProps) {
  return (
    <>
      <div style={{ display: "flex", gap: 20, marginBottom: 14, fontSize: 11, color: "#6b5e52" }}>
        <span>
          <span style={{ display: "inline-block", width: 9, height: 9, background: "#c8a96e", borderRadius: "50%", marginRight: 7, opacity: 0.8, verticalAlign: "middle" }} />
          {ticker1}
        </span>
        <span>
          <span style={{ display: "inline-block", width: 9, height: 9, background: "#4a7c6f", borderRadius: "50%", marginRight: 7, opacity: 0.8, verticalAlign: "middle" }} />
          {ticker2}
        </span>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <ScatterChart margin={{ left: 0, right: 20, top: 10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d4" />
          <XAxis
            type="number" dataKey="x" name="Rendement J"
            tick={{ fill: "#9c8873", fontSize: 10 }}
            axisLine={{ stroke: "#d4c9bb" }}
            tickLine={false}
            tickFormatter={(v) => `${v.toFixed(1)}%`}
            label={{ value: "Rendement J (%) — Aujourd'hui", position: "insideBottom", offset: -12, fill: "#9c8873", fontSize: 10 }}
          />
          <YAxis
            type="number" dataKey="y" name="Rendement J+1"
            tick={{ fill: "#9c8873", fontSize: 10 }}
            axisLine={false} tickLine={false} width={70}
            tickFormatter={(v) => `${v.toFixed(1)}%`}
            label={{ value: "Rendement J+1 (%) — Demain", angle: -90, position: "insideLeft", fill: "#9c8873", fontSize: 10, offset: 15 }}
          />
          <ZAxis range={[14, 14]} />
          <ReferenceLine x={0} stroke="#d4c9bb" strokeWidth={1} />
          <ReferenceLine y={0} stroke="#d4c9bb" strokeWidth={1} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3", stroke: "#d4c9bb" }}
            content={<CustomTooltip />}
            formatter={(v: any, n: string) => [`${Number(v).toFixed(3)}%`, n === "x" ? "Rendement J" : "Rendement J+1"]}
          />
          <Scatter name={ticker1} data={data1} fill="#c8a96e" fillOpacity={0.4} />
          <Scatter name={ticker2} data={data2} fill="#4a7c6f" fillOpacity={0.4} />
        </ScatterChart>
      </ResponsiveContainer>
    </>
  );
}