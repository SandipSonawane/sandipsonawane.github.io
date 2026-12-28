import React, { useState } from "react";
import DemoCard from "./DemoCard";

// What actually fills the GPU during fine-tuning: weights, gradients, and
// optimizer states, per method. Numbers are standard estimates (16-bit
// weights, AdamW states at 8 bytes/trainable param, NF4 ≈ 0.55 B/param).
const MODELS = [
  { name: "1B", params: 1e9 },
  { name: "8B", params: 8e9 },
  { name: "70B", params: 70e9 },
];

const METHODS = {
  full: {
    label: "Full fine-tuning",
    parts: (P) => [
      { label: "weights (BF16)", gb: (P * 2) / 1e9, color: "bg-slate-500" },
      { label: "gradients", gb: (P * 2) / 1e9, color: "bg-amber-500" },
      { label: "AdamW states", gb: (P * 8) / 1e9, color: "bg-rose-500" },
    ],
  },
  galore: {
    label: "Full FT + GaLore",
    parts: (P) => [
      { label: "weights (BF16)", gb: (P * 2) / 1e9, color: "bg-slate-500" },
      { label: "low-rank grads + states", gb: (P * 1.2) / 1e9, color: "bg-rose-500" },
    ],
  },
  lora: {
    label: "LoRA (r=16)",
    parts: (P) => [
      { label: "frozen weights (BF16)", gb: (P * 2) / 1e9, color: "bg-slate-500" },
      { label: "adapter grads+states", gb: (P * 0.01 * 10) / 1e9, color: "bg-emerald-500" },
    ],
  },
  qlora: {
    label: "QLoRA (4-bit)",
    parts: (P) => [
      { label: "frozen weights (NF4)", gb: (P * 0.55) / 1e9, color: "bg-violet-500" },
      { label: "adapter grads+states", gb: (P * 0.01 * 10) / 1e9, color: "bg-emerald-500" },
    ],
  },
};

const GPUS = [
  { name: "RTX 4090 (24 GB)", gb: 24 },
  { name: "A100/H100 (80 GB)", gb: 80 },
];

const MemoryBudgetDemo = () => {
  const [model, setModel] = useState(1); // 8B
  const [method, setMethod] = useState("full");

  const P = MODELS[model].params;
  const parts = METHODS[method].parts(P);
  const total = parts.reduce((a, p) => a + p.gb, 0);
  const scaleMax = Math.max(total * 1.15, 90);
  const fits = GPUS.map((g) => total <= g.gb);

  return (
    <DemoCard
      title="What fills the GPU?"
      caption="Fine-tuning memory isn't the weights — it's the gradients and AdamW states attached to every TRAINABLE parameter (10 bytes per parameter on top of the weights). Freeze the base and that overhead almost vanishes; quantize the frozen base and even 70B fits on one card. Activations excluded for simplicity."
    >
      <div className="flex gap-x-6 gap-y-2 flex-wrap mb-4">
        <div className="flex gap-1.5 items-center">
          <span className="text-xs font-semibold text-base-content">model:</span>
          {MODELS.map((m, i) => (
            <button key={m.name} onClick={() => setModel(i)}
              className={`px-2.5 py-0.5 rounded-full text-xs font-mono ${
                model === i ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
              }`}>
              {m.name}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5 items-center flex-wrap">
          <span className="text-xs font-semibold text-base-content">method:</span>
          {Object.entries(METHODS).map(([k, m]) => (
            <button key={k} onClick={() => setMethod(k)}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                method === k ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
              }`}>
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* stacked bar */}
      <div className="relative h-10 rounded-lg bg-base-200 overflow-hidden mb-1">
        <div className="absolute inset-y-0 left-0 flex h-full" style={{ width: `${Math.min(100, (total / scaleMax) * 100)}%` }}>
          {parts.map((p) => (
            <div key={p.label} className={`${p.color} h-full transition-all duration-300`}
              style={{ width: `${(p.gb / total) * 100}%` }}
              title={`${p.label}: ${p.gb.toFixed(1)} GB`} />
          ))}
        </div>
        {/* GPU capacity markers */}
        {GPUS.map((g) =>
          g.gb < scaleMax ? (
            <div key={g.name} className="absolute inset-y-0 border-l-2 border-dashed border-base-content/50"
              style={{ left: `${(g.gb / scaleMax) * 100}%` }}>
              <span className="absolute top-0 left-1 text-[8px] text-base-content/60 whitespace-nowrap">{g.gb} GB</span>
            </div>
          ) : null
        )}
      </div>

      <div className="flex gap-4 flex-wrap text-xs text-base-content/80 mb-3">
        {parts.map((p) => (
          <span key={p.label} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-sm ${p.color}`} />
            {p.label}: <span className="font-mono">{p.gb < 1 ? p.gb.toFixed(2) : p.gb.toFixed(0)} GB</span>
          </span>
        ))}
      </div>

      <p className="font-mono text-sm text-base-content">
        total ≈ <span className="font-bold text-primary text-base">{total < 10 ? total.toFixed(1) : total.toFixed(0)} GB</span>
        <span className="ml-3 font-sans text-xs">
          {GPUS.map((g, i) => (
            <span key={g.name} className={`mr-3 font-semibold ${fits[i] ? "text-emerald-600" : "text-rose-500"}`}>
              {fits[i] ? "✓ fits" : "✗ exceeds"} {g.name}
            </span>
          ))}
        </span>
      </p>
    </DemoCard>
  );
};

export default MemoryBudgetDemo;
