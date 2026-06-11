import React, { useState } from "react";
import DemoCard from "./DemoCard";

// KV cache per token across the attention-architecture timeline, applied to
// the same 70B-class skeleton (L=80, 64 query heads of d_h=128), with
// DeepSeek-style MLA and sparse attention for comparison.
const L = 80;
const DH = 128;
const FP16 = 2;

const SCHEMES = [
  {
    name: "MHA (64 KV heads)",
    perTok: 2 * L * 64 * DH * FP16,
    reads: 1,
    note: "Every query head has private K and V. The 2017 original — and the reason GPT-3-era models choked on context.",
  },
  {
    name: "GQA-8 (8 KV heads)",
    perTok: 2 * L * 8 * DH * FP16,
    reads: 1,
    note: "8 query heads share each KV head. Llama-2/3's choice: 8× smaller cache, quality essentially unchanged.",
  },
  {
    name: "MQA (1 KV head)",
    perTok: 2 * L * 1 * DH * FP16,
    reads: 1,
    note: "All heads share one K and V. Maximal squeeze, measurable quality loss — mostly superseded by GQA and MLA.",
  },
  {
    name: "MLA (latent, rank 576)",
    perTok: L * 576 * FP16,
    reads: 1,
    note: "DeepSeek's move: cache one compressed latent vector per token, decompress into all heads' K and V on the fly. Quality of full MHA at ~1/14th the memory of GQA-8 per attention head budget.",
  },
  {
    name: "MLA + DSA (top-k 2048)",
    perTok: L * 576 * FP16,
    reads: 2048 / 32768,
    note: "DeepSeek V3.2's sparse attention: a lightning indexer picks the top-2048 relevant tokens, so decode READS only k entries regardless of context. Cache size unchanged — bytes touched per step collapse.",
  },
];

const KvCompressionDemo = () => {
  const [ctx, setCtx] = useState(32768);
  const maxBytes = SCHEMES[0].perTok * ctx;

  return (
    <DemoCard
      title="Shrinking the cache: MHA → GQA → MLA → sparse"
      caption="Same 70B-class skeleton (80 layers, head dim 128), FP16. Solid bar: cache SIZE at the chosen context. Striped overlay: bytes actually READ per decode step. MLA shrinks what you store; sparse attention shrinks what you touch."
    >
      <div className="mb-4">
        <label className="block text-xs font-semibold text-base-content mb-1">
          context length T ={" "}
          <span className="font-mono text-primary">{ctx.toLocaleString()}</span>
        </label>
        <input
          type="range"
          min="12"
          max="17"
          step="1"
          value={Math.log2(ctx)}
          onChange={(e) => setCtx(2 ** Number(e.target.value))}
          className="range range-xs range-primary w-full"
        />
      </div>

      <div className="space-y-3">
        {SCHEMES.map((s) => {
          const size = s.perTok * ctx;
          const read = size * s.reads;
          const gb = size / 1e9;
          const readGb = read / 1e9;
          return (
            <div key={s.name}>
              <div className="flex justify-between items-baseline mb-0.5">
                <span className="text-xs font-bold">{s.name}</span>
                <span className="font-mono text-[10px] text-base-content/60">
                  store {gb >= 1 ? `${gb.toFixed(1)} GB` : `${(gb * 1000).toFixed(0)} MB`}
                  {" · "}read{" "}
                  {readGb >= 1
                    ? `${readGb.toFixed(1)} GB`
                    : `${(readGb * 1000).toFixed(0)} MB`}
                  /step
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
