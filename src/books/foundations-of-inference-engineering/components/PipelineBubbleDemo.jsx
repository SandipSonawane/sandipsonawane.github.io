import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Pipeline parallelism schedule: stages × time grid, showing the bubble.
// bubble fraction = (p − 1) / (m + p − 1) for p stages, m microbatches.
const COLORS = [
  "bg-primary/70", "bg-amber-500/70", "bg-emerald-500/70", "bg-rose-500/70",
  "bg-violet-500/70", "bg-cyan-500/70", "bg-orange-500/70", "bg-lime-500/70",
  "bg-teal-500/70", "bg-fuchsia-500/70", "bg-sky-500/70", "bg-red-400/70",
];

const PipelineBubbleDemo = () => {
  const [p, setP] = useState(4); // stages
  const [m, setM] = useState(4); // microbatches

  const T = m + p - 1; // total time slots
  const bubble = ((p - 1) / (m + p - 1)) * 100;

  return (
    <DemoCard
      title="The pipeline bubble"
      caption="Each row is a GPU holding a slice of layers; each colored cell is one microbatch passing through. The staircase of gray is the bubble — GPUs waiting for work. More microbatches amortize it; more stages deepen it. At m = 1 (a single decode step!), p−1 of p GPUs are idle at any instant."
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-4">
        <div>
          <label className="block text-xs font-semibold mb-1">
            pipeline stages p = <span className="font-mono text-primary">{p}</span>
          </label>
          <input type="range" min="2" max="8" step="1" value={p}
            onChange={(e) => setP(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            microbatches m = <span className="font-mono text-primary">{m}</span>
          </label>
          <input type="range" min="1" max="12" step="1" value={m}
            onChange={(e) => setM(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      </div>

      <div className="space-y-px">
        {Array.from({ length: p }, (_, stage) => (
          <div key={stage} className="flex gap-px items-center">
            <span className="text-[9px] font-mono text-base-content/40 w-12">
              GPU {stage}
            </span>
            {Array.from({ length: T }, (_, t) => {
              const mb = t - stage; // microbatch index occupying this slot
              const busy = mb >= 0 && mb < m;
              return (
                <div key={t}
                  className={`flex-1 h-5 rounded-[2px] ${
                    busy ? COLORS[mb % COLORS.length] : "bg-base-200"
                  }`} />
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">bubble fraction</div>
          <div className={`font-bold text-sm ${bubble > 30 ? "text-rose-600" : "text-emerald-600"}`}>
            {bubble.toFixed(0)}%
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">formula</div>
          <div className="font-bold text-sm">
            (p−1)/(m+p−1) = {p - 1}/{m + p - 1}
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default PipelineBubbleDemo;
