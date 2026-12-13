import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Compare sequential vs parallel execution of independent tool calls as a
// simple Gantt-style timeline. Latencies in seconds (toy but plausible).
const CALLS = [
  { name: "read_file(billing.py)", dur: 0.4, color: "#3b82f6" },
  { name: "read_file(test_billing.py)", dur: 0.4, color: "#8b5cf6" },
  { name: "grep(\"tax_rate\")", dur: 0.9, color: "#10b981" },
  { name: "run_tests()", dur: 2.3, color: "#f59e0b" },
];
const MODEL_TURN = 1.2; // model latency per assistant turn

const W = 420, ROW = 22, PAD_L = 6, PAD_T = 24;

const Timeline = ({ parallel }) => {
  // sequential: each call needs its own model turn before it
  const bars = [];
  let total;
  if (parallel) {
    bars.push({ name: "model turn (emits 4 calls)", start: 0, dur: MODEL_TURN, color: "#9ca3af", row: 0 });
    CALLS.forEach((c, i) => bars.push({ ...c, start: MODEL_TURN, row: i + 1 }));
    total = MODEL_TURN + Math.max(...CALLS.map((c) => c.dur));
  } else {
    let t = 0;
    CALLS.forEach((c, i) => {
      bars.push({ name: "model turn", start: t, dur: MODEL_TURN, color: "#9ca3af", row: 2 * i });
      t += MODEL_TURN;
      bars.push({ ...c, start: t, row: 2 * i + 1 });
      t += c.dur;
    });
    total = t;
  }
  const rows = parallel ? CALLS.length + 1 : CALLS.length * 2;
  const H = PAD_T + rows * ROW + 8;
  const x = (s) => PAD_L + (s / 13) * (W - 2 * PAD_L);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <text x={PAD_L} y="14" fontSize="10" fill="currentColor" opacity="0.6" fontWeight="700">
        {parallel ? "parallel (one turn, 4 calls)" : "sequential (one call per turn)"} · {total.toFixed(1)}s
      </text>
      {[0, 2, 4, 6, 8, 10, 12].map((s) => (
        <line key={s} x1={x(s)} y1={PAD_T - 6} x2={x(s)} y2={H - 4}
          stroke="currentColor" strokeOpacity="0.08" />
      ))}
      {bars.map((b, i) => (
        <g key={i}>
          <rect x={x(b.start)} y={PAD_T + b.row * ROW} width={Math.max(2, x(b.start + b.dur) - x(b.start))}
            height={ROW - 6} rx="3" fill={b.color} opacity={b.color === "#9ca3af" ? 0.5 : 0.85} />
          <text x={x(b.start) + 4} y={PAD_T + b.row * ROW + ROW - 11} fontSize="8.5"
            fill="white" fontWeight="600">
            {b.name}
          </text>
        </g>
      ))}
      <line x1={x(total)} y1={PAD_T - 6} x2={x(total)} y2={H - 4} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
    </svg>
  );
};

const ParallelToolsDemo = () => {
  const [parallel, setParallel] = useState(false);
  return (
    <DemoCard
      title="Independent calls, one turn"
      caption="Four independent reads done sequentially pay the model's thinking latency four times. A model that batches independent calls into one turn pays it once — and the tools overlap. Harnesses can't add this; the model has to be trained (and prompted) to do it."
    >
      <div className="flex gap-2 mb-2">
        <button onClick={() => setParallel(false)}
          className={`btn btn-xs ${!parallel ? "btn-primary" : "btn-outline"}`}>
          Sequential
        </button>
        <button onClick={() => setParallel(true)}
          className={`btn btn-xs ${parallel ? "btn-primary" : "btn-outline"}`}>
          Parallel
        </button>
      </div>
      <Timeline parallel={parallel} />
      <p className="text-xs text-base-content/60 mt-1">
        Gray bars = model latency (~1.2s per turn). Colored bars = tool latency.
        Parallel here means <em>emitted in one assistant turn and executed
        concurrently by the harness</em> — only safe because no call depends on
        another's result.
      </p>
    </DemoCard>
  );
};

export default ParallelToolsDemo;
