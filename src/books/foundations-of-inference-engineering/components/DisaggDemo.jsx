import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Prefill interference simulator: the same decode stream under colocated,
// chunked, and disaggregated serving. Heavy prompts arrive mid-stream and
// either stall everyone, ripple gently, or don't matter at all.
const STEPS = 60;
const BASE_ITL = 30; // ms
const ARRIVALS = [
  { t: 8, tokens: 4000 },
  { t: 22, tokens: 9000 },
  { t: 26, tokens: 2500 },
  { t: 41, tokens: 6000 },
];

const MODES = [
  { id: "coloc", label: "colocated", color: "stroke-rose-500", fill: "text-rose-500" },
  { id: "chunked", label: "chunked prefill", color: "stroke-amber-500", fill: "text-amber-500" },
  { id: "disagg", label: "disaggregated", color: "stroke-emerald-500", fill: "text-emerald-600" },
];

// per-step ITL under each policy
const series = (mode) => {
  const itl = new Array(STEPS).fill(BASE_ITL);
  for (const a of ARRIVALS) {
    if (mode === "coloc") {
      // whole prefill runs as one batch entry: ~0.06 ms per prompt token
      itl[a.t] += a.tokens * 0.06;
    } else if (mode === "chunked") {
      // 512-token chunks piggybacked: +10ms per step while draining
      const chunks = Math.ceil(a.tokens / 512);
      for (let i = 0; i < chunks && a.t + i < STEPS; i++) itl[a.t + i] += 10;
    }
    // disagg: prefill runs on its own pool; decode never sees it
  }
  return itl;
};

const W = 560;
const H = 170;
const px = (t) => 40 + (t / (STEPS - 1)) * (W - 60);
const py = (v, max) => H - 28 - (v / max) * (H - 46);

const DisaggDemo = () => {
  const [active, setActive] = useState({ coloc: true, chunked: true, disagg: true });

  const data = MODES.map((m) => ({ ...m, itl: series(m.id) }));
  const maxV = Math.max(...data.filter((d) => active[d.id]).flatMap((d) => d.itl), 100);

  const p99 = (arr) => [...arr].sort((a, b) => a - b)[Math.floor(arr.length * 0.99) - 1] ?? arr[arr.length - 1];

  return (
    <DemoCard
      title="Prefill interference, three ways"
      caption="One GPU's decode stream (inter-token latency per step) while four large prompts arrive (▲). Colocated: each arrival freezes every active stream for the entire prefill. Chunked: the freeze becomes a long gentle ripple. Disaggregated: prefill happens on a different pool of GPUs — decode never flinches."
    >
      <div className="flex gap-2 flex-wrap mb-3">
        {MODES.map((m) => (
          <button key={m.id}
            onClick={() => setActive((a) => ({ ...a, [m.id]: !a[m.id] }))}
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              active[m.id]
                ? `${m.fill} border-current bg-base-200`
                : "text-base-content/40 border-base-300"
            }`}>
            {m.label} · p99 {p99(series(m.id)).toFixed(0)} ms
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {[0, 100, 200, 300, 400, 500].filter((v) => v <= maxV).map((v) => (
          <g key={v}>
            <line x1="40" y1={py(v, maxV)} x2={W - 20} y2={py(v, maxV)}
              stroke="currentColor" strokeOpacity="0.08" />
            <text x="36" y={py(v, maxV) + 3} textAnchor="end" fontSize="9"
              className="fill-current" opacity="0.5">{v}</text>
          </g>
        ))}
        {ARRIVALS.map((a, i) => (
          <g key={i}>
            <text x={px(a.t)} y={H - 12} textAnchor="middle" fontSize="10"
              className="fill-current" opacity="0.7">▲</text>
            <text x={px(a.t)} y={H - 2} textAnchor="middle" fontSize="8"
              className="fill-current" opacity="0.5">{(a.tokens / 1000).toFixed(0)}k</text>
          </g>
        ))}
        {data.filter((d) => active[d.id]).map((d) => (
          <polyline key={d.id}
            points={d.itl.map((v, t) => `${px(t)},${py(Math.min(v, maxV), maxV)}`).join(" ")}
            fill="none" strokeWidth="2" className={d.color} />
        ))}
        <text x="14" y={(H - 28) / 2} textAnchor="middle" fontSize="10"
          className="fill-current" opacity="0.6"
          transform={`rotate(-90 14 ${(H - 28) / 2})`}>
          ITL (ms)
        </text>
      </svg>
    </DemoCard>
  );
};

export default DisaggDemo;
