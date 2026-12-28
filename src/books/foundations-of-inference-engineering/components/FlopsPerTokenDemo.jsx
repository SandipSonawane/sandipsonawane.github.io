import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Cost-of-one-token calculator: FLOPs and bytes for a single decode step,
// plus the two physical lower bounds (compute time vs memory time) on an
// H100 — the punchline that decode is memory-bound before Chapter 3 makes
// it formal.
const PRESETS = [
  { name: "Qwen3-0.6B", P: 0.6 },
  { name: "Llama-3-8B", P: 8 },
  { name: "Llama-3-70B", P: 70 },
  { name: "Llama-3-405B", P: 405 },
];

const PRECISIONS = [
  { id: "fp16", label: "FP16/BF16", bytes: 2 },
  { id: "fp8", label: "FP8", bytes: 1 },
  { id: "int4", label: "4-bit", bytes: 0.5 },
];

// H100 SXM: ~989 TFLOPS dense BF16, ~3.35 TB/s HBM3
const FLOPS = 989e12;
const BW = 3.35e12;

const fmt = (x, unit) => {
  if (x >= 1e12) return `${(x / 1e12).toFixed(2)} T${unit}`;
  if (x >= 1e9) return `${(x / 1e9).toFixed(2)} G${unit}`;
  if (x >= 1e6) return `${(x / 1e6).toFixed(1)} M${unit}`;
  return `${x.toFixed(0)} ${unit}`;
};

const FlopsPerTokenDemo = () => {
  const [P, setP] = useState(70); // billions of params
  const [prec, setPrec] = useState("fp16");
  const [S, setS] = useState(2048); // prompt length

  const bytesPerParam = PRECISIONS.find((p) => p.id === prec).bytes;
  const flopsPerToken = 2 * P * 1e9;
  const weightBytes = P * 1e9 * bytesPerParam;
  const prefillFlops = flopsPerToken * S;

  const tCompute = (flopsPerToken / FLOPS) * 1e6; // µs
  const tMemory = (weightBytes / BW) * 1e6; // µs
  const ratio = tMemory / tCompute;

  return (
    <DemoCard
      title="The cost of one token"
      caption="Lower bounds on one decode step (batch 1) for an H100 SXM: the compute floor is FLOPs ÷ 989 TFLOPS, the memory floor is weight bytes ÷ 3.35 TB/s. The memory bar dwarfs the compute bar at every model size — that's Chapter 3 in one picture."
    >
      <div className="flex gap-2 flex-wrap mb-4">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            onClick={() => setP(p.P)}
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              P === p.P
                ? "bg-primary text-primary-content"
                : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-3">
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            parameters P ={" "}
            <span className="font-mono text-primary">{P}B</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="405"
            step="0.5"
            value={P}
            onChange={(e) => setP(Number(e.target.value))}
            className="range range-xs range-primary w-full"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            weight precision
          </label>
          <div className="flex gap-2">
            {PRECISIONS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPrec(p.id)}
                className={`px-2 py-1 rounded-full text-xs font-mono ${
                  prec === p.id
                    ? "bg-primary text-primary-content"
                    : "bg-base-200 text-base-content hover:bg-base-300"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            prompt length S ={" "}
            <span className="font-mono text-primary">{S.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min="128"
            max="32768"
            step="128"
            value={S}
            onChange={(e) => setS(Number(e.target.value))}
            className="range range-xs range-primary w-full"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">decode: FLOPs / token</div>
          <div className="text-primary font-bold text-sm">
            {fmt(flopsPerToken, "FLOPs")}
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">decode: bytes read / token</div>
          <div className="text-primary font-bold text-sm">
            {fmt(weightBytes, "B")}
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">prefill: FLOPs for prompt</div>
          <div className="text-primary font-bold text-sm">
            {fmt(prefillFlops, "FLOPs")}
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div>
          <div className="flex justify-between text-xs font-semibold mb-0.5">
            <span>compute floor (one decode step)</span>
            <span className="font-mono">{tCompute.toFixed(1)} µs</span>
          </div>
          <div className="h-3 rounded bg-base-200">
            <div
              className="h-3 rounded bg-emerald-500/80"
              style={{ width: `${Math.max(1.5, (tCompute / tMemory) * 100)}%` }}
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold mb-0.5">
            <span>memory floor (one decode step)</span>
            <span className="font-mono">{tMemory.toFixed(1)} µs</span>
          </div>
          <div className="h-3 rounded bg-base-200">
            <div className="h-3 rounded bg-rose-500/80" style={{ width: "100%" }} />
          </div>
        </div>
        <div className="text-xs text-center text-base-content/70 pt-1">
          memory floor is{" "}
          <span className="font-bold text-rose-600">{ratio.toFixed(0)}×</span>{" "}
          the compute floor — at batch 1, the GPU's arithmetic units are idle{" "}
          {(100 - 100 / ratio).toFixed(1)}% of the time
        </div>
      </div>
    </DemoCard>
  );
};

export default FlopsPerTokenDemo;
