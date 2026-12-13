import React, { useState } from "react";
import DemoCard from "./DemoCard";

// One forward pass through Qwen3-0.6B, stage by stage. Tensor shapes are
// the model's real ones (d=1024, 16 Q heads, 8 KV heads, head_dim=128,
// vocab 151,936). The vectors shown are 12-dim illustrative slices, but
// the math performed on them — RMSNorm, rotation, masking, softmax,
// weighted sums — is computed live and for real.
const TOKENS = [
  { text: "The", id: 785 },
  { text: "␣capital", id: 6722 },
  { text: "␣of", id: 315 },
  { text: "␣France", id: 9625 },
  { text: "␣is", id: 374 },
];

const DIMS = 12;

// Deterministic pseudo-random vector per (token, role).
const tokVec = (i, salt) =>
  Array.from({ length: DIMS }, (_, k) =>
    Math.sin((i + 1) * 2.9 + k * 1.37 + salt * 7.77)
  );

const rmsNorm = (v) => {
  const rms = Math.sqrt(v.reduce((a, x) => a + x * x, 0) / v.length) || 1;
  return v.map((x) => x / rms);
};

// RoPE on the 12 toy dims: 6 pairs, each at its own frequency.
const rope = (v, pos) => {
  const out = [...v];
  for (let p = 0; p < DIMS / 2; p++) {
    const theta = pos * (1.0 / Math.pow(8, p / (DIMS / 2 - 1)));
    const a = v[2 * p], b = v[2 * p + 1];
    out[2 * p] = a * Math.cos(theta) - b * Math.sin(theta);
    out[2 * p + 1] = a * Math.sin(theta) + b * Math.cos(theta);
  }
  return out;
};

// Hand-tuned pre-mask attention scores (query row × key column) so the
// pattern is interpretable; everything downstream is computed from these.
const SCORES = [
  [2.0, 0.3, 0.1, 0.2, 0.1],
  [1.2, 1.8, 0.2, 0.6, 0.1],
  [0.6, 1.5, 1.2, 0.4, 0.2],
  [0.5, 1.3, 0.8, 1.9, 0.3],
  [0.4, 1.8, 0.5, 2.3, 1.0],
];

const maskedSoftmax = (row, qIdx) => {
  const exps = row.map((s, j) => (j <= qIdx ? Math.exp(s) : 0));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
};

// Final-stage logits after "The capital of France is".
const FINAL = [
  { token: "␣Paris", logit: 12.8 },
  { token: "␣located", logit: 9.1 },
  { token: "␣the", logit: 8.7 },
  { token: "␣a", logit: 7.9 },
  { token: "␣also", logit: 7.2 },
];

const finalProbs = (() => {
  const m = Math.max(...FINAL.map((f) => f.logit));
  const exps = FINAL.map((f) => Math.exp(f.logit - m));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
})();

// -1 → blue, 0 → near-white, +1 → red (clamped).
const heat = (v) => {
  const t = Math.max(0, Math.min(1, (v + 1) / 2));
  const r = Math.round(59 + t * (239 - 59));
  const g = Math.round(130 - t * (130 - 68));
  const b = Math.round(246 - t * (246 - 68));
  return `rgb(${r},${g},${b})`;
};

const Strip = ({ vec, label }) => (
  <div className="flex items-center gap-2">
    {label && (
      <span className="w-28 shrink-0 text-right font-mono text-[10px] text-base-content/60">
        {label}
      </span>
    )}
    <div className="flex gap-px">
      {vec.map((v, i) => (
        <div
          key={i}
          className="w-4 h-5 rounded-sm first:rounded-l last:rounded-r"
          style={{ backgroundColor: heat(v) }}
          title={`dim ${i}: ${v.toFixed(2)}`}
        />
      ))}
    </div>
    <span className="font-mono text-[9px] text-base-content/40 hidden sm:inline">
      [{vec.slice(0, 3).map((v) => v.toFixed(2)).join(", ")}, …]
    </span>
  </div>
);

const Shape = ({ children }) => (
  <span className="inline-block px-2 py-0.5 rounded bg-base-300 font-mono text-[10px] text-base-content/80 mr-1 mb-1">
    {children}
  </span>
);

const STAGE_LABELS = [
  "Tokenize",
  "Embed",
  "RMSNorm",
  "Q · K · V",
  "QK-Norm + RoPE",
  "Scores",
  "Mask + Softmax",
  "Blend + Output",
  "MLP + Residual",
  "Next token",
];

const silu = (x) => x / (1 + Math.exp(-x));

const QwenForwardPassDemo = () => {
  const [stage, setStage] = useState(0);
  const [sel, setSel] = useState(4);

  const emb = TOKENS.map((_, i) => tokVec(i, 0));
  const normed = emb.map(rmsNorm);
  const q = tokVec(sel, 1);
  const k = TOKENS.map((_, i) => tokVec(i, 2));
  const v = TOKENS.map((_, i) => tokVec(i, 3));
  const qn = rope(rmsNorm(q), sel);
  const kn = k.map((kv, i) => rope(rmsNorm(kv), i));
  const weights = maskedSoftmax(SCORES[sel], sel);
  const blended = Array.from({ length: DIMS }, (_, d) =>
    v.reduce((acc, vec, j) => acc + weights[j] * vec[d], 0)
  );
  const topW = Math.max(...weights);

  // MLP + residual stage, computed live on the toy dims.
  const resid1 = emb[sel].map((x, d) => x + blended[d]);
  const normed2 = rmsNorm(resid1);
  const gate = normed2.map((x, d) => Math.sin(x * 2.1 + d * 0.9));
  const up = normed2.map((x, d) => Math.cos(x * 1.7 + d * 0.55));
  const act = gate.map((g, d) => silu(g) * up[d]);
  const resid2 = resid1.map((x, d) => x + 0.6 * act[d]);

  const tokenRow = (clickable) => (
    <div className="flex gap-1.5 flex-wrap mb-4">
      {TOKENS.map((t, i) => (
        <button
          key={i}
          onClick={clickable ? () => setSel(i) : undefined}
          className={`px-2 py-1 rounded font-mono text-xs border transition-colors ${
            clickable && i === sel
              ? "bg-primary text-primary-content border-primary font-bold"
              : "bg-base-200 text-base-content border-base-300"
          } ${clickable ? "cursor-pointer hover:border-primary" : "cursor-default"}`}
        >
          {t.text}
        </button>
      ))}
      {clickable && (
        <span className="text-[10px] text-base-content/50 self-center ml-1">
          ← click a token to follow it
        </span>
      )}
    </div>
  );

  const render = () => {
    switch (stage) {
      case 0:
        return (
          <>
            <p className="text-sm text-base-content mb-3">
              The prompt <span className="font-mono bg-base-200 px-1 rounded">&quot;The capital of France is&quot;</span>{" "}
              hits Qwen3&apos;s byte-level BPE tokenizer (vocabulary: <b>151,936</b> entries, ␣ marks a leading space):
            </p>
            <div className="flex gap-2 flex-wrap mb-3">
              {TOKENS.map((t, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="px-2 py-1 rounded-t bg-primary/15 border border-primary/40 font-mono text-sm text-base-content">
                    {t.text}
                  </span>
                  <span className="px-2 py-0.5 rounded-b bg-base-300 font-mono text-[10px] text-base-content/70 w-full text-center">
                    {t.id}
                  </span>
                </div>
              ))}
            </div>
            <Shape>text → token IDs: [5]</Shape>
            <p className="text-xs text-base-content/60 mt-2">
              Five integers. That&apos;s all the model receives — every stage after this is arithmetic. (IDs illustrative.)
            </p>
          </>
        );
      case 1:
        return (
          <>
            <p className="text-sm text-base-content mb-3">
              Each ID selects its row from the embedding matrix{" "}
              <span className="font-mono">E [151,936 × 1024]</span>. Five lookups, five vectors (showing 12 of 1,024 dims):
            </p>
            <div className="flex flex-col gap-1.5 mb-3">
              {TOKENS.map((t, i) => (
                <Strip key={i} vec={emb[i]} label={t.text} />
              ))}
            </div>
            <Shape>X: [5 × 1024]</Shape>
            <p className="text-xs text-base-content/60 mt-2">
              Qwen3-0.6B ties this matrix with the output head (Ch. 3) — these same rows will score the final prediction in stage 9.
            </p>
          </>
        );
      case 2:
        return (
          <>
            {tokenRow(true)}
            <p className="text-sm text-base-content mb-3">
              Entering block 1 of 28: <b>RMSNorm</b> first (pre-norm, Ch. 6). Divide by the root-mean-square — no mean subtraction, no bias:
            </p>
            <div className="flex flex-col gap-1.5 mb-3">
              <Strip vec={emb[sel]} label={`${TOKENS[sel].text} (raw)`} />
              <Strip vec={normed[sel]} label="after RMSNorm" />
            </div>
            <Shape>RMSNorm(x) = x / √(mean(x²)) ⊙ γ</Shape>
            <p className="text-xs text-base-content/60 mt-2">
              Computed live on the 12 dims above — note the pattern survives, only the scale is tamed.
            </p>
          </>
        );
      case 3:
        return (
          <>
            {tokenRow(true)}
            <p className="text-sm text-base-content mb-2">
              Three learned projections — and here Qwen3&apos;s <b>GQA</b> (Ch. 5) shows up in the shapes:{" "}
              <b>16 query heads</b> but only <b>8 KV heads</b>, two Q heads per KV group:
            </p>
            <div className="mb-3">
              <Shape>Q = X·W_Q → [5 × 16 × 128]</Shape>
              <Shape>K = X·W_K → [5 × 8 × 128]</Shape>
              <Shape>V = X·W_V → [5 × 8 × 128]</Shape>
            </div>
            <div className="flex gap-1 mb-1">
              {Array.from({ length: 16 }, (_, i) => (
                <div key={i} className={`h-5 flex-1 rounded-sm ${i < 2 ? "bg-primary" : "bg-primary/30"}`}
                  title={`Q head ${i + 1}`} />
              ))}
            </div>
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className={`h-5 flex-1 rounded-sm ${i < 1 ? "bg-emerald-500" : "bg-emerald-500/30"}`}
                  title={`KV head ${i + 1}`} />
              ))}
            </div>
            <p className="text-xs text-base-content/60 mb-3">
              top: 16 query heads · bottom: 8 shared KV heads — the highlighted pair of Q heads reads the highlighted KV head. KV cache: 2× smaller.
            </p>
            <p className="text-sm text-base-content mb-2">
              We follow <b>head 1</b> for {TOKENS[sel].text}:
            </p>
            <div className="flex flex-col gap-1.5">
              <Strip vec={q} label="q (head 1)" />
              <Strip vec={k[sel]} label="k (KV head 1)" />
              <Strip vec={v[sel]} label="v (KV head 1)" />
            </div>
          </>
        );
      case 4:
        return (
          <>
            {tokenRow(true)}
            <p className="text-sm text-base-content mb-3">
              Qwen3&apos;s signature: <b>QK-Norm</b> — RMSNorm applied to each q and k head (so attention scores can&apos;t blow up) — then <b>RoPE</b> (Ch. 4) rotates them by position (θ base 1,000,000):
            </p>
            <div className="flex flex-col gap-1.5 mb-3">
              <Strip vec={q} label="q raw" />
              <Strip vec={rmsNorm(q)} label="q after QK-Norm" />
              <Strip vec={qn} label={`+ RoPE (pos ${sel + 1})`} />
            </div>
            <Shape>q̃ = RoPE(RMSNorm(q), pos)</Shape>
            <Shape>k̃ = RoPE(RMSNorm(k), pos)</Shape>
            <p className="text-xs text-base-content/60 mt-2">
              The rotation is computed live on the strip — switch tokens and watch the same content rotate differently by position. Scores will now depend only on relative offsets.
            </p>
          </>
        );
      case 5:
        return (
          <>
            {tokenRow(true)}
            <p className="text-sm text-base-content mb-3">
              <span className="font-mono">{TOKENS[sel].text}</span>&apos;s query dot-products every key, scaled by √128 ≈ 11.3:
            </p>
            <div className="flex gap-1.5 flex-wrap mb-3">
              {SCORES[sel].map((s, j) => (
                <div key={j} className="flex flex-col items-center">
                  <span className="font-mono text-[10px] text-base-content/60 mb-0.5">{TOKENS[j].text}</span>
                  <span className={`px-2 py-1 rounded font-mono text-sm border ${
                    j > sel ? "border-dashed border-base-300 text-base-content/40" : "border-base-300 bg-base-200 text-base-content"
                  }`}>
                    {s.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
            <Shape>scores = q̃·k̃ᵀ / √128 → [5 × 5] per head</Shape>
            <p className="text-xs text-base-content/60 mt-2">
              Dashed cells are scores to <i>future</i> positions — they exist, but the next stage erases them.
            </p>
          </>
        );
      case 6:
        return (
          <>
            {tokenRow(true)}
            <p className="text-sm text-base-content mb-3">
              The <b>causal mask</b> sets future scores to −∞, then <b>softmax</b> turns the rest into weights (computed live — they sum to 1):
            </p>
            <div className="flex flex-col gap-1.5 mb-3">
              {TOKENS.map((t, j) => (
                <div key={j} className="flex items-center gap-2">
                  <span className="w-20 shrink-0 text-right font-mono text-xs text-base-content">{t.text}</span>
                  <div className="flex-1 h-5 rounded bg-base-200 overflow-hidden">
                    <div
                      className={`h-full rounded transition-all duration-300 ${j > sel ? "" : "bg-primary/70"}`}
                      style={{ width: `${weights[j] * 100}%` }}
                    />
                  </div>
                  <span className="w-16 shrink-0 font-mono text-[10px] text-base-content/60">
                    {j > sel ? "masked" : `${(weights[j] * 100).toFixed(1)}%`}
                  </span>
                </div>
              ))}
            </div>
            <Shape>a = softmax(mask(scores)) → [5 × 5]</Shape>
            <p className="text-xs text-base-content/60 mt-2">
              {sel === 4
                ? "“␣is” spends most of its budget on “␣France” and “␣capital” — gathering exactly what it needs to predict a city."
                : "Pick “␣is” to see the pattern that sets up the final prediction — or note how earlier tokens can only see their own past."}
            </p>
          </>
        );
      case 7:
        return (
          <>
            {tokenRow(true)}
            <p className="text-sm text-base-content mb-3">
              The weights blend the <b>value</b> vectors: output = Σ aⱼ·vⱼ (computed live from stage 7&apos;s weights — top source: {TOKENS[weights.indexOf(topW)].text} at {(topW * 100).toFixed(0)}%):
            </p>
            <div className="flex flex-col gap-1.5 mb-3">
              {TOKENS.map((t, j) =>
                j <= sel ? (
                  <Strip key={j} vec={v[j].map((x) => x * weights[j])} label={`${(weights[j] * 100).toFixed(0)}% × v(${t.text.replace("␣", "")})`} />
                ) : null
              )}
              <div className="border-t border-base-300 my-1" />
              <Strip vec={blended} label="= new vector" />
            </div>
            <div className="mb-1">
              <Shape>16 heads concat → [5 × 2048]</Shape>
              <Shape>× W_O → [5 × 1024]</Shape>
              <Shape>+ residual</Shape>
            </div>
            <p className="text-xs text-base-content/60">
              All 16 heads do this in parallel and get mixed by W_O. The token has now <i>talked</i> — the next stage is where it <i>thinks</i>.
            </p>
          </>
        );
      case 8:
        return (
          <>
            {tokenRow(true)}
            <p className="text-sm text-base-content mb-3">
              The attention output is <b>added back</b> to the residual stream (first ⊕, computed live below), then RMSNorm and the <b>SwiGLU MLP</b>: a <i>gate</i> and an <i>up</i> projection expand to 3,072 dims, multiply elementwise, and project back down (Ch. 6):
            </p>
            <div className="flex flex-col gap-1.5 mb-3">
              <Strip vec={emb[sel]} label="residual stream" />
              <Strip vec={blended} label="+ attention out" />
              <Strip vec={resid1} label="= ⊕ (residual 1)" />
              <Strip vec={normed2} label="RMSNorm" />
              <Strip vec={gate.map(silu)} label="SiLU(gate)" />
              <Strip vec={up} label="⊙ up" />
              <Strip vec={act} label="= MLP activation" />
              <Strip vec={resid2} label="⊕ again = block out" />
            </div>
            <div className="mb-1">
              <Shape>gate, up: [5 × 3072]</Shape>
              <Shape>SiLU(gate) ⊙ up → × W_down → [5 × 1024]</Shape>
              <Shape>+ residual</Shape>
            </div>
            <p className="text-xs text-base-content/60">
              Every strip above is real arithmetic on the 12 shown dims — switch tokens and the whole chain recomputes. Note the block never <i>replaces</i> the token&apos;s vector: both halves only add edits to the stream (Ch. 6&apos;s gradient highway).
            </p>
          </>
        );
      case 9:
        return (
          <>
            <p className="text-sm text-base-content mb-3">
              Repeat <b>× 28 blocks</b>, final RMSNorm, then the tied embedding matrix runs in reverse as the LM head:
              <span className="font-mono text-xs"> [5 × 1024] × [1024 × 151,936] → logits</span>.
              The last position&apos;s row, softmaxed:
            </p>
            <div className="flex flex-col gap-1.5 mb-3">
              {FINAL.map((f, i) => (
                <div key={f.token} className="flex items-center gap-2">
                  <span className="w-20 shrink-0 text-right font-mono text-sm text-base-content">{f.token}</span>
                  <div className="flex-1 h-5 rounded bg-base-200 overflow-hidden">
                    <div className={`h-full rounded ${i === 0 ? "bg-emerald-500" : "bg-primary/50"}`}
                      style={{ width: `${finalProbs[i] * 100}%` }} />
                  </div>
                  <span className="w-14 shrink-0 font-mono text-[10px] text-base-content/60">
                    {(finalProbs[i] * 100).toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
            <p className="text-sm text-base-content">
              Sample → <span className="font-mono font-bold text-emerald-600">␣Paris</span> → append → and the whole
              pipeline runs again from stage 1 (with the KV cache skipping stages 1–7 for the five old tokens).
            </p>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <DemoCard
      title="One forward pass through Qwen3-0.6B"
      caption="Shapes are the real model's (28 blocks, d=1024, 16 Q / 8 KV heads of 128 dims, 151,936-token vocab). Vector strips show a 12-dim slice, but every transformation on them — RMSNorm, RoPE rotation, masking, softmax, the weighted blend — is computed live. Hover any cell for its value."
    >
      {/* stage chips */}
      <div className="flex gap-1 flex-wrap mb-4">
        {STAGE_LABELS.map((label, i) => (
          <button
            key={label}
            onClick={() => setStage(i)}
            className={`px-2 py-1 rounded-full text-[10px] font-semibold transition-colors ${
              i === stage
                ? "bg-primary text-primary-content"
                : i < stage
                  ? "bg-primary/20 text-base-content hover:bg-primary/30"
                  : "bg-base-200 text-base-content/60 hover:bg-base-300"
            }`}
          >
            {i + 1}. {label}
          </button>
        ))}
      </div>

      <div className="min-h-60">{render()}</div>

      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-base-300">
        <button
          onClick={() => setStage((s) => Math.max(0, s - 1))}
          disabled={stage === 0}
          className={`px-4 py-1.5 text-xs font-semibold rounded-full ${
            stage === 0 ? "bg-base-200 text-base-content/30" : "bg-base-200 hover:bg-base-300 text-base-content"
          }`}
        >
          ← Back
        </button>
        <button
          onClick={() => setStage((s) => Math.min(STAGE_LABELS.length - 1, s + 1))}
          disabled={stage === STAGE_LABELS.length - 1}
          className={`px-4 py-1.5 text-xs font-bold rounded-full ${
            stage === STAGE_LABELS.length - 1
              ? "bg-base-200 text-base-content/30"
              : "bg-primary text-primary-content hover:opacity-90"
          }`}
        >
          Next stage →
        </button>
        <span className="ml-auto font-mono text-[10px] text-base-content/50">
          stage {stage + 1} / {STAGE_LABELS.length}
        </span>
      </div>
    </DemoCard>
  );
};

export default QwenForwardPassDemo;
