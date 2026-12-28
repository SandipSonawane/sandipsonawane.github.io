import React, { useState } from "react";
import DemoCard from "./DemoCard";

// KV cache per token across the attention-architecture timeline, applied to
// the same 70B-class skeleton (L=80, 64 query heads of d_h=128), with
// DeepSeek-style MLA, sparse attention, hybrid linear attention, and
// DeepSeek-V4-style sequence compression for comparison. Everything is
// normalized to FP16 storage so the shapes are comparable.
const L = 80;
const DH = 128;
const FP16 = 2;

const SCHEMES = [
  {
    name: "MHA (64 KV heads)",
    perTok: 2 * L * 64 * DH * FP16,
    reads: () => 1,
    note: "Every query head has private K and V. The 2017 original — and the reason GPT-3-era models choked on context.",
  },
  {
    name: "GQA-8 (8 KV heads)",
    perTok: 2 * L * 8 * DH * FP16,
    reads: () => 1,
    note: "8 query heads share each KV head. Llama-2/3's choice: 8× smaller cache, quality essentially unchanged.",
  },
  {
    name: "MQA (1 KV head)",
    perTok: 2 * L * 1 * DH * FP16,
    reads: () => 1,
    note: "All heads share one K and V. Maximal squeeze, measurable quality loss — mostly superseded by GQA and MLA.",
  },
  {
    name: "Hybrid 3:1 linear + GQA-8",
    perTok: 2 * (L / 4) * 8 * DH * FP16,
    reads: () => 1,
    note: "Qwen3-Next / Kimi-style: three of every four layers swap the cache for a fixed-size recurrent state (Gated DeltaNet, KDA) that does not grow with T. Only the full-attention quarter keeps a cache — Kimi K3 runs 69 KDA + 24 MLA layers.",
  },
  {
    name: "MLA (latent, rank 576)",
    perTok: L * 576 * FP16,
    reads: () => 1,
    note: "DeepSeek's move: cache one compressed latent vector per token, decompress into all heads' K and V on the fly. Quality of full MHA at ~1/14th the memory of GQA-8 per attention head budget.",
  },
  {
    name: "MLA + DSA (top-k 2048)",
    perTok: L * 576 * FP16,
    reads: (ctx) => Math.min(1, 2048 / ctx),
    note: "DeepSeek V3.2's sparse attention: a lightning indexer picks the top-2048 relevant tokens, so decode READS only k entries regardless of context. Cache size unchanged — bytes touched per step collapse.",
  },
  {
    // DeepSeek-V4 (Apr 2026): layers alternate CSA (4 tokens → 1 latent entry,
    // then top-512 selection) and HCA (128 tokens → 1 entry, dense attention).
    name: "V4-style CSA + HCA (4:1 / 128:1)",
    perTok: L * 576 * FP16 * (0.5 / 4 + 0.5 / 128),
    reads: (ctx) => {
      const csaStored = ctx / 4, hcaStored = ctx / 128;
      const csaRead = Math.min(512, csaStored), hcaRead = hcaStored;
      return (csaRead + hcaRead) / (csaStored + hcaStored);
    },
    note: "DeepSeek-V4 compresses the cache along the SEQUENCE too: CSA merges every 4 tokens into one latent then attends sparsely over the top-512 entries; HCA merges every 128 and attends densely. Stored ≈ 13% of MLA (the paper reports 10% of V3.2 at 1M tokens); read per step, a sliver of that.",
  },
];

const fmt = (bytes) => {
  const gb = bytes / 1e9;
  return gb >= 1 ? `${gb.toFixed(1)} GB` : `${(gb * 1000).toFixed(0)} MB`;
};

const KvCompressionDemo = () => {
  const [ctx, setCtx] = useState(32768);
  const maxBytes = SCHEMES[0].perTok * ctx;

  return (
    <DemoCard
      title="Shrinking the cache: MHA → GQA → hybrid → MLA → sparse → compressed"
      caption="Same 70B-class skeleton (80 layers, head dim 128), everything normalized to FP16. Solid bar: cache SIZE at the chosen context. Striped overlay: bytes actually READ per decode step. GQA and MLA shrink the per-token coefficient; hybrid linear layers delete it for most layers; sparse attention shrinks what you touch; V4-style compression shrinks the sequence itself."
    >
      <div className="mb-4">
        <label className="block text-xs font-semibold text-base-content mb-1">
          context length T ={" "}
          <span className="font-mono text-primary">{ctx.toLocaleString()}</span>
        </label>
        <input
          type="range"
          min="12"
          max="20"
          step="1"
          value={Math.log2(ctx)}
          onChange={(e) => setCtx(2 ** Number(e.target.value))}
          className="range range-xs range-primary w-full"
        />
      </div>

      <div className="space-y-3">
        {SCHEMES.map((s) => {
          const size = s.perTok * ctx;
          const read = size * s.reads(ctx);
          return (
            <div key={s.name}>
              <div className="flex justify-between items-baseline mb-0.5">
                <span className="text-xs font-bold">{s.name}</span>
                <span className="font-mono text-[10px] text-base-content/60">
                  store {fmt(size)} · read {fmt(read)}/step
                </span>
              </div>
              <div className="relative h-4 rounded bg-base-200 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-primary/30 rounded"
                  style={{ width: `${Math.max(0.6, (size / maxBytes) * 100)}%` }}
                />
                <div
                  className="absolute inset-y-0 left-0 bg-primary rounded"
                  style={{ width: `${Math.max(0.6, (read / maxBytes) * 100)}%` }}
                />
              </div>
              <div className="text-[10px] text-base-content/55 leading-4 mt-0.5">{s.note}</div>
            </div>
          );
        })}
      </div>
    </DemoCard>
  );
};

export default KvCompressionDemo;
