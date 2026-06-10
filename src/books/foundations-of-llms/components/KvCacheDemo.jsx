import React, { useState } from "react";
import DemoCard from "./DemoCard";

// KV-cache size calculator: 2 (K and V) × layers × kv-heads × head-dim ×
// context × 2 bytes (FP16). Shows what GQA/MQA buy in practice.
const CONTEXTS = [1024, 4096, 8192, 32768, 131072];

const PRESETS = [
  { name: "GPT-2", L: 12, H: 12, dh: 64, kv: "mha", T: 1024 },
  { name: "Llama-2-70B (MHA)", L: 80, H: 64, dh: 128, kv: "mha", T: 4096 },
  { name: "Llama-2-70B (GQA-8)", L: 80, H: 64, dh: 128, kv: "gqa", T: 4096 },
  { name: "Llama-3-8B @128k", L: 32, H: 32, dh: 128, kv: "gqa", T: 131072 },
];

const fmtBytes = (b) => {
  if (b >= 1e9) return `${(b / 1e9).toFixed(2)} GB`;
  if (b >= 1e6) return `${(b / 1e6).toFixed(1)} MB`;
  return `${(b / 1e3).toFixed(0)} KB`;
};

const KvCacheDemo = () => {
  const [L, setL] = useState(80);
  const [H, setH] = useState(64);
  const [dh, setDh] = useState(128);
  const [kvMode, setKvMode] = useState("gqa");
  const [T, setT] = useState(4096);

  const kvHeads = kvMode === "mha" ? H : kvMode === "gqa" ? Math.min(8, H) : 1;
  const bytes = 2 * L * kvHeads * dh * T * 2; // K&V × FP16
  const mhaBytes = 2 * L * H * dh * T * 2;
  const savings = mhaBytes / bytes;

  const applyPreset = (p) => {
    setL(p.L); setH(p.H); setDh(p.dh); setKvMode(p.kv); setT(p.T);
  };

  return (
    <DemoCard
      title="KV-cache calculator"
      caption="Cache = 2 × layers × KV-heads × head-dim × context × 2 bytes (FP16), per conversation. Try Llama-2-70B with MHA vs GQA-8, then push the context to 128k — this is why every recent model ships grouped queries."
    >
      <div className="flex gap-2 flex-wrap mb-4">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            onClick={() => applyPreset(p)}
            className="px-3 py-1 rounded-full text-xs font-mono bg-base-200 hover:bg-base-300 text-base-content"
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            layers L = <span className="font-mono text-primary">{L}</span>
          </label>
          <input type="range" min="12" max="96" step="4" value={L}
            onChange={(e) => setL(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            query heads H = <span className="font-mono text-primary">{H}</span>
          </label>
          <input type="range" min="8" max="128" step="8" value={H}
            onChange={(e) => setH(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            head dim dₕ = <span className="font-mono text-primary">{dh}</span>
          </label>
          <div className="flex gap-2">
            {[64, 128].map((v) => (
              <button key={v} onClick={() => setDh(v)}
                className={`px-3 py-1 rounded-full text-xs font-mono ${
                  dh === v ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
                }`}>
                {v}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            context T = <span className="font-mono text-primary">{T.toLocaleString()}</span>
          </label>
          <div className="flex gap-2 flex-wrap">
            {CONTEXTS.map((v) => (
              <button key={v} onClick={() => setT(v)}
                className={`px-2 py-1 rounded-full text-xs font-mono ${
                  T === v ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
                }`}>
                {v >= 1024 ? `${v / 1024}k` : v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-semibold text-base-content mb-1">
          KV sharing
        </label>
        <div className="flex gap-2 flex-wrap">
          {[
            { id: "mha", label: `MHA (${H} KV heads)` },
            { id: "gqa", label: `GQA (${Math.min(8, H)} KV heads)` },
            { id: "mqa", label: "MQA (1 KV head)" },
          ].map((m) => (
            <button key={m.id} onClick={() => setKvMode(m.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                kvMode === m.id ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
              }`}>
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-base-200 font-mono text-sm text-base-content">
        <div>
          cache per conversation ={" "}
          <span className="font-bold text-primary text-base">{fmtBytes(bytes)}</span>
        </div>
        {kvMode !== "mha" && (
          <div className="text-xs mt-1 text-base-content/70">
            vs {fmtBytes(mhaBytes)} with full MHA —{" "}
            <span className="font-bold text-emerald-600">{savings.toFixed(0)}× smaller</span>
          </div>
        )}
        <div className="text-xs mt-1 text-base-content/60 font-sans">
          × concurrent users: {fmtBytes(bytes * 10)} for 10, {fmtBytes(bytes * 100)} for 100
        </div>
      </div>
    </DemoCard>
  );
};

export default KvCacheDemo;
