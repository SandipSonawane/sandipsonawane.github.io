import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Tensor parallelism calculator: split a model across N GPUs and watch
// decode latency fall while the all-reduce tax grows. Batch-1 decode on
// H100s over NVLink.
const HBM_BW = 3.35e12; // bytes/s per GPU
const NVLINK_BW = 450e9; // effective bytes/s per direction for collectives
const RING_LAT = 6e-6; // per all-reduce launch latency, seconds

const MODELS = [
  { name: "Llama-3-8B", P: 8e9, L: 32, d: 4096 },
  { name: "Llama-3-70B", P: 70e9, L: 80, d: 8192 },
  { name: "Llama-3-405B", P: 405e9, L: 126, d: 16384 },
];

const TensorParallelDemo = () => {
  const [model, setModel] = useState(MODELS[1]);
  const [bytesW, setBytesW] = useState(2);

  const rows = [1, 2, 4, 8, 16].map((N) => {
    // memory streaming time: weights split N ways
    const tMem = (model.P * bytesW) / (N * HBM_BW);
    // 2 all-reduces per layer; each moves ~2(N-1)/N · d · 2 bytes (BF16 activations)
    const tComm =
      N === 1
        ? 0
        : model.L * 2 * (RING_LAT + ((2 * (N - 1)) / N) * model.d * 2 / NVLINK_BW);
    const t = tMem + tComm;
    return { N, tMem, tComm, t, tokS: 1 / t };
  });
  const base = rows[0].t;
  const maxT = Math.max(...rows.map((r) => r.t));

  return (
    <DemoCard
      title="Tensor parallelism: latency vs the all-reduce tax"
      caption="Batch-1 decode, H100s + NVLink. Splitting weights across N GPUs divides the memory-streaming time (blue) by N — but adds two all-reduces per layer (orange) that don't shrink. Small models drown in communication; big models keep scaling. TP is a latency tool you buy with interconnect."
    >
      <div className="flex gap-2 flex-wrap mb-3">
        {MODELS.map((m) => (
          <button key={m.name} onClick={() => setModel(m)}
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              model.name === m.name ? "bg-primary text-primary-content" : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}>
            {m.name}
          </button>
        ))}
        {[{ b: 2, l: "FP16" }, { b: 1, l: "FP8" }, { b: 0.5, l: "4-bit" }].map((p) => (
          <button key={p.l} onClick={() => setBytesW(p.b)}
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              bytesW === p.b ? "bg-secondary text-secondary-content" : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}>
            {p.l}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.N}>
            <div className="flex justify-between text-[10px] font-mono text-base-content/60 mb-0.5">
              <span>TP = {r.N} {r.N === 1 ? "(single GPU)" : ""}</span>
              <span>
                {(r.t * 1000).toFixed(1)} ms/step · {r.tokS.toFixed(0)} tok/s ·{" "}
                <span className={base / r.t > r.N * 0.7 ? "text-emerald-600" : "text-amber-600"}>
                  {(base / r.t).toFixed(1)}× speedup
                </span>
              </span>
            </div>
            <div className="flex h-4 rounded overflow-hidden bg-base-200">
              <div className="bg-primary/70 h-4"
                style={{ width: `${(r.tMem / maxT) * 100}%` }} />
              <div className="bg-amber-500/80 h-4"
                style={{ width: `${(r.tComm / maxT) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex gap-4 text-[10px] font-mono text-base-content/60">
        <span><span className="text-primary font-bold">■</span> weight streaming (÷N)</span>
        <span><span className="text-amber-600 font-bold">■</span> all-reduce tax (grows)</span>
      </div>
    </DemoCard>
  );
};

export default TensorParallelDemo;
