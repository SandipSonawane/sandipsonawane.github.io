import React, { useState } from "react";
import DemoCard from "./DemoCard";

// "Where the billions live" as a calculator: pick the architecture knobs,
// see parameters per component. Attention ≈ 4d² per block, FFN ≈ 8d² per
// block (4d GELU: 2×4d² ; SwiGLU at 8/3·d: 3×(8/3)d² — both ≈ 8d²).
const D_OPTS = [768, 1024, 2048, 4096, 8192, 12288];
const V_OPTS = [32000, 50257, 128256, 200000];

const PRESETS = [
  { name: "GPT-2 small", d: 768, N: 12, V: 50257 },
  { name: "GPT-3", d: 12288, N: 96, V: 50257 },
  { name: "Llama-3-8B-ish", d: 4096, N: 32, V: 128256 },
];

const fmt = (n) =>
  n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(0)}M` : `${(n / 1e3).toFixed(0)}K`;

const ParamCountDemo = () => {
  const [d, setD] = useState(768);
  const [N, setN] = useState(12);
  const [V, setV] = useState(50257);

  const embed = V * d;
  const attn = N * 4 * d * d;
  const ffn = N * 8 * d * d;
  const total = embed + attn + ffn;

  const parts = [
    { label: "embeddings", value: embed, color: "bg-amber-500" },
    { label: "attention", value: attn, color: "bg-blue-500" },
    { label: "FFN", value: ffn, color: "bg-violet-500" },
  ];

  return (
    <DemoCard
      title="Where the billions live"
      caption="Attention costs ≈4d² per block, the FFN ≈8d² (true for both classic 4d-GELU and modern SwiGLU shapes) — so the FFN's two-thirds share is baked into the architecture. Watch the embedding share shrink as the model grows: tables scale with d, blocks with d²."
    >
      <div className="flex gap-2 flex-wrap mb-4">
        {PRESETS.map((p) => (
          <button key={p.name}
            onClick={() => { setD(p.d); setN(p.N); setV(p.V); }}
            className="px-3 py-1 rounded-full text-xs font-mono bg-base-200 hover:bg-base-300 text-base-content">
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-3 mb-4">
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            width d = <span className="font-mono text-primary">{d.toLocaleString()}</span>
          </label>
          <div className="flex gap-1.5 flex-wrap">
            {D_OPTS.map((v) => (
              <button key={v} onClick={() => setD(v)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                  d === v ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
                }`}>
                {v}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            blocks N = <span className="font-mono text-primary">{N}</span>
          </label>
          <input type="range" min="4" max="96" step="4" value={N}
            onChange={(e) => setN(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            vocab |V| = <span className="font-mono text-primary">{(V / 1000).toFixed(0)}k</span>
          </label>
          <div className="flex gap-1.5 flex-wrap">
            {V_OPTS.map((v) => (
              <button key={v} onClick={() => setV(v)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                  V === v ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
                }`}>
                {(v / 1000).toFixed(0)}k
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* stacked bar */}
      <div className="flex h-8 rounded-lg overflow-hidden mb-2">
        {parts.map((p) => (
          <div key={p.label}
            className={`${p.color} transition-all duration-300`}
            style={{ width: `${(p.value / total) * 100}%` }}
            title={`${p.label}: ${fmt(p.value)}`}
          />
        ))}
      </div>
      <div className="flex gap-4 flex-wrap text-xs text-base-content/80">
        {parts.map((p) => (
          <span key={p.label} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-sm ${p.color}`} />
            {p.label}: <span className="font-mono">{fmt(p.value)}</span>
            <span className="text-base-content/50">({((p.value / total) * 100).toFixed(0)}%)</span>
          </span>
        ))}
      </div>

      <p className="mt-3 font-mono text-sm text-base-content">
        total ≈ <span className="font-bold text-primary text-base">{fmt(total)}</span>{" "}
        <span className="font-sans text-xs text-base-content/60">parameters</span>
      </p>
    </DemoCard>
  );
};

export default ParamCountDemo;
