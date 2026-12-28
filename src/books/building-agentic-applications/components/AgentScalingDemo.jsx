import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Published Agensh results: six-hour runs, final test-pass rate (%).
// Sources: arXiv 2609.26781 and the microsoft/Agensh README.
const SERIES = [
  { key: "five", name: "Five hardest tasks, GPT-5.6 Sol", color: "#8b5cf6", pts: [[1, 19.31], [8, 20.68], [32, 26.52], [128, 28.78]] },
  { key: "pan56", name: "Pandoc only, GPT-5.6 Sol", color: "#3b82f6", pts: [[1, 33.89], [128, 50.94], [1024, 55.06]] },
  { key: "pan61", name: "Pandoc only, GPT-6.1 Sol", color: "#10b981", pts: [[1, 56.19], [32, 79.59]] },
];
const W = 460, H = 230, L = 38, R = 14, T = 14, B = 34;
const x = (n) => L + (Math.log2(n) / 10) * (W - L - R);
const y = (v) => T + (1 - v / 100) * (H - T - B);

const AgentScalingDemo = () => {
  const [key, setKey] = useState("pan56");
  const s = SERIES.find((q) => q.key === key);
  const a = s.pts[0], b = s.pts[s.pts.length - 1];
  const gain = (b[1] - a[1]).toFixed(1);

  return (
    <DemoCard
      title="What does another agent buy?"
      caption="Agensh, Microsoft Research. Agents had six hours to rebuild a program from its behavior and documentation. The horizontal scale is logarithmic, so equal distances multiply the team by equal amounts. Dots are published results and the lines between them are only guides."
    >
      <div className="flex gap-1.5 mb-2 flex-wrap">
        {SERIES.map((q) => (
          <button key={q.key} onClick={() => setKey(q.key)} aria-pressed={q.key === key}
            className={`btn btn-xs ${q.key === key ? "btn-primary" : "btn-outline"}`}>{q.name}</button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto" role="img"
        aria-label={`${s.name}: ${s.pts.map(([n, v]) => `${n} agents ${v}%`).join(", ")}`}>
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity={v ? 0.1 : 0.3} />
            <text x={L - 6} y={y(v) + 3.5} textAnchor="end" fontSize="10" fill="currentColor" opacity="0.6">{v}%</text>
          </g>
        ))}
        {[1, 8, 32, 128, 1024].map((n) => (
          <text key={n} x={x(n)} y={H - 18} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.6">{n.toLocaleString()}</text>
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.6">agents</text>
        {SERIES.map((q) => {
          const on = q.key === key;
          return (
            <g key={q.key} opacity={on ? 1 : 0.22}>
              <polyline points={q.pts.map(([n, v]) => `${x(n)},${y(v)}`).join(" ")} fill="none" stroke={q.color} strokeWidth="2.5" />
              {q.pts.map(([n, v], i) => (
                <g key={n}>
                  <circle cx={x(n)} cy={y(v)} r={on ? 5 : 3.5} fill={q.color} />
                  {on && (
                    <text x={x(n)} y={y(v) - 10} fontSize="11" fontWeight="700" fill="currentColor"
                      textAnchor={i === 0 ? "start" : n === 1024 ? "end" : "middle"}>{v.toFixed(1)}</text>
                  )}
                </g>
              ))}
            </g>
          );
        })}
      </svg>

      <div className="rounded-lg bg-base-200/60 p-3 text-[12.5px] mt-1">
        <p>
          From 1 to {b[0].toLocaleString()} agents: <span className="font-mono font-bold">+{gain}</span> points, about{" "}
          <span className="font-mono font-bold">{((b[1] - a[1]) / Math.log2(b[0])).toFixed(1)}</span> for each doubling of the team.
        </p>
        <p className="mt-1 text-base-content/70">
          {key === "pan61"
            ? "One agent on the newer model scores 56.2, slightly above 1,024 agents on the older one."
            : key === "pan56"
            ? "The gain thins out at the top: about 2.4 points per doubling up to 128 agents, then about 1.4 from there to 1,024."
            : "Going from 1 agent to 8 barely moves the average. The gain shows up once the team is large enough to specialize."}
        </p>
      </div>
    </DemoCard>
  );
};

export default AgentScalingDemo;
