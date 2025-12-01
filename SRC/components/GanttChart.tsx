import Plot from "react-plotly.js";
import { Activity } from "./types";

interface Props {
  data: Activity[];
}

export default function GanttChart({ data }: Props) {
  if (data.length === 0) return <div>데이터 없음</div>;

  const today = new Date();

  const y = data.map((a) => a.DisplayLabel);

  const planStart = data.map((a) => a.Start);
  const planFinish = data.map((a) => a.Finish);

  const actualStart = data.map((a) => a.ActualStart);
  const actualFinish = data.map((a) => a.ActualFinish || today);

  return (
    <Plot
      data={[
        {
          type: "bar",
          orientation: "h",
          y,
          x: planStart.map((s, i) =>
            s && planFinish[i] ? (planFinish[i].getTime() - s.getTime()) : 0
          ),
          base: planStart.map((s) => s || today),
          marker: { color: "rgba(0, 120, 255, 0.6)" },
          name: "Plan",
          hovertemplate: "%{y}<br>Plan: %{base} ~ %{x}<extra></extra>",
        },
        {
          type: "bar",
          orientation: "h",
          y,
          x: actualStart.map((s, i) =>
            s ? actualFinish[i].getTime() - s.getTime() : 0
          ),
          base: actualStart.map((s) => s || today),
          marker: { color: "rgba(255, 50, 50, 0.8)" },
          name: "Actual",
        },
      ]}
      layout={{
        height: Math.max(1000, data.length * 28),
        barmode: "overlay",
        yaxis: { autorange: "reversed" },
        xaxis: { type: "date", rangeslider: { visible: true } },
        margin: { l: 300, r: 50, t: 50, b: 50 },
        showlegend: true,
      }}
      config={{ responsive: true }}
    />
  );
}
