import React, { useState } from "react";
import DemoCard from "./DemoCard";

// "Will it fit?" calculator: weights + KV cache + activations vs GPU
// capacity. Shows the memory budget as a stacked bar and the minimum
// GPU count.
const GPUS = [
  { name: "RTX 4090", mem: 24 },
  { name: "L40S", mem: 48 },
  { name: "A100 80G", mem: 80 },
  { name: "H100 80G", mem: 80 },
  { name: "H200", mem: 141 },
  { name: "B200", mem: 192 },
  { name: "B300", mem: 288 },
  { name: "Rubin", mem: 288 },
  { name: "MI455X", mem: 432 },
];

// kvLayers: layers that keep a growing cache (hybrid models keep a fixed-size
// state elsewhere). kvScale: DeepSeek-V4-style compression along the sequence
// (layers alternate 4:1 and 128:1 merging of tokens into latent entries).
const MODELS = [
  { name: "Llama-3-8B", P: 8, L: 32, Hkv: 8, dh: 128 },
  { name: "Qwen3-32B", P: 32, L: 64, Hkv: 8, dh: 128 },
  { name: "Llama-3-70B", P: 70, L: 80, Hkv: 8, dh: 128 },
  { name: "DeepSeek-V3 (671B)", P: 671, L: 61, Hkv: 128, dh: 128, mla: true,
    how: "MLA compressed latent" },
  { name: "DeepSeek-V4-Pro (1.6T)", P: 1600, L: 61, mla: true, kvScale: 0.5 / 4 + 0.5 / 128,
    how: "MLA latent, CSA/HCA sequence compression" },
  { name: "Kimi K3 (2.8T)", P: 2800, L: 93, mla: true, kvLayers: 24,
    how: "hybrid: 24 MLA layers cache, 69 KDA layers hold a fixed state" },
];

const PRECS = [
  { id: "fp16", label: "FP16", b: 2 },
  { id: "fp8", label: "FP8", b: 1 },
  { id: "int4", label: "4-bit", b: 0.5 },
];

const ModelFitDemo = () => {
  const [model, setModel] = useState(MODELS[2]);
  const [gpu, setGpu] = useState(GPUS[3]);
  const [prec, setPrec] = useState("fp16");
  const [kvPrec, setKvPrec] = useState("fp16");
  const [ctx, setCtx] = useState(8192);
  const [users, setUsers] = useState(16);

  const bw = PRECS.find((p) => p.id === prec).b;
  const bkv = PRECS.find((p) => p.id === kvPrec).b;

  const weights = model.P * 1e9 * bw;
  // MLA models cache a single compressed latent (~576 dims for DeepSeek) per layer
  const kvPerTok = model.mla
    ? (model.kvLayers ?? model.L) * 576 * bkv * (model.kvScale ?? 1)
    : 2 * model.L * model.Hkv * model.dh * bkv;
  const kv = kvPerTok * ctx * users;
  const overhead = 0.08 * weights + 2e9; // activations, buffers, CUDA context
  const total = weights + kv + overhead;
  const cap = gpu.mem * 1e9;
  const nGpus = Math.ceil(total / cap);
  const fits = total <= cap;

  const gb = (x) => (x / 1e9).toFixed(x < 1e10 ? 1 : 0);
  const pct = (x) => Math.max(0.5, (x / Math.max(total, cap)) * 100);

  return (
    <DemoCard
      title="Will it fit?"
      caption="Total = weights + KV cache (per token × context × concurrent users) + ~8% overhead. Watch the KV slice eat the GPU as you raise users × context — then watch 4-bit KV, MLA, hybrid linear layers (Kimi K3), or V4-style sequence compression claw it back. The trillion-parameter 2026 flagships fit nowhere alone: capacity decides GPU count, then batch size, then cost."
    >
      <div className="flex gap-2 flex-wrap mb-2">
        {MODELS.map((m) => (
          <button key={m.name} onClick={() => setModel(m)}
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              model.name === m.name ? "bg-primary text-primary-content" : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}>
            {m.name}
          </button>
        ))}
      </div>
      <div className="flex gap-2 flex-wrap mb-4">
        {GPUS.map((g) => (
          <button key={g.name} onClick={() => setGpu(g)}
            className={`px-3 py-1 rounded-full text-xs font-mono ${
              gpu.name === g.name ? "bg-secondary text-secondary-content" : "bg-base-200 hover:bg-base-300 text-base-content"
            }`}>
            {g.name} · {g.mem}G
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-2">
        <div>
          <label className="block text-xs font-semibold mb-1">
            weight precision
          </label>
          <div className="flex gap-2">
            {PRECS.map((p) => (
              <button key={p.id} onClick={() => setPrec(p.id)}
                className={`px-2 py-1 rounded-full text-xs font-mono ${
                  prec === p.id ? "bg-primary text-primary-content" : "bg-base-200 hover:bg-base-300"
                }`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            KV cache precision
          </label>
          <div className="flex gap-2">
            {PRECS.map((p) => (
              <button key={p.id} onClick={() => setKvPrec(p.id)}
                className={`px-2 py-1 rounded-full text-xs font-mono ${
                  kvPrec === p.id ? "bg-primary text-primary-content" : "bg-base-200 hover:bg-base-300"
                }`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            avg context per user ={" "}
            <span className="font-mono text-primary">{ctx.toLocaleString()}</span>
          </label>
          <input type="range" min="9" max="17" step="1" value={Math.log2(ctx)}
            onChange={(e) => setCtx(2 ** Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            concurrent users = <span className="font-mono text-primary">{users}</span>
          </label>
          <input type="range" min="0" max="8" step="1" value={Math.log2(users)}
            onChange={(e) => setUsers(2 ** Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      </div>

      <div className="mt-3">
        <div className="flex h-6 rounded-lg overflow-hidden bg-base-200">
          <div className="bg-primary/80 h-6" style={{ width: `${pct(weights)}%` }} title="weights" />
          <div className="bg-amber-500/80 h-6" style={{ width: `${pct(kv)}%` }} title="KV cache" />
          <div className="bg-base-content/30 h-6" style={{ width: `${pct(overhead)}%` }} title="overhead" />
        </div>
        {cap < total && (
          <div className="relative h-0">
            <div
              className="absolute -top-7 border-l-2 border-rose-500 h-7"
              style={{ left: `${(cap / total) * 100}%` }}
            />
          </div>
        )}
        <div className="flex justify-between mt-1 text-[10px] font-mono text-base-content/60">
          <span>
            <span className="text-primary font-bold">■</span> weights {gb(weights)}G{" "}
            <span className="text-amber-600 font-bold">■</span> KV {gb(kv)}G{" "}
            <span className="font-bold">■</span> overhead {gb(overhead)}G
          </span>
          <span>GPU: {gpu.mem}G</span>
        </div>
      </div>

      <div className={`mt-3 p-3 rounded-lg font-mono text-sm text-center ${
        fits ? "bg-emerald-500/10 text-emerald-700" : "bg-rose-500/10 text-rose-600"
      }`}>
        {fits
          ? `✓ fits on one ${gpu.name} with ${gb(cap - total)} GB to spare`
          : `✗ needs ${gb(total)} GB — at least ${nGpus}× ${gpu.name}`}
        <div className="text-[10px] mt-1 text-base-content/60 font-sans">
          KV per token: {kvPerTok >= 1024 ? `${(kvPerTok / 1024).toFixed(0)} KB` : `${kvPerTok.toFixed(0)} B`}
          {model.mla ? ` (${model.how})` : ` (GQA, ${model.Hkv} KV heads)`}
        </div>
      </div>
    </DemoCard>
  );
};

export default ModelFitDemo;
