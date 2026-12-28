import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A transformer-explainer-style end-to-end map of one Qwen3 forward pass:
// embeddings → Q/K/V → attention grid → out → ⊕ residual → SwiGLU MLP →
// ⊕ → 27 more blocks → next-token probabilities. Click a token to follow
// its flow; switch heads to see different attention specialists; the
// temperature slider reshapes the final softmax live.
const TOKENS = ["The", "␣capital", "␣of", "␣France", "␣is"];

const HEADS = [
  {
    name: "content head",
    desc: "links “is” to “France” and “capital” — gathering what the prediction needs",
    scores: [
      [2.0, 0.3, 0.1, 0.2, 0.1],
      [1.2, 1.8, 0.2, 0.6, 0.1],
      [0.6, 1.5, 1.2, 0.4, 0.2],
      [0.5, 1.3, 0.8, 1.9, 0.3],
      [0.4, 1.8, 0.5, 2.3, 1.0],
    ],
  },
  {
    name: "previous-token head",
    desc: "each token watches its left neighbor — a classic emergent specialist",
    scores: [
      [2.0, 0.0, 0.0, 0.0, 0.0],
      [2.4, 0.8, 0.0, 0.0, 0.0],
      [0.3, 2.4, 0.8, 0.0, 0.0],
      [0.2, 0.3, 2.4, 0.8, 0.0],
      [0.2, 0.2, 0.3, 2.4, 0.8],
    ],
  },
  {
    name: "first-token sink",
    desc: "spare attention parks on token 1 — the “attention sink” pattern",
    scores: [
      [2.0, 0.0, 0.0, 0.0, 0.0],
      [2.2, 0.9, 0.0, 0.0, 0.0],
      [2.2, 0.3, 0.9, 0.0, 0.0],
      [2.2, 0.3, 0.2, 0.9, 0.0],
      [2.2, 0.3, 0.2, 0.3, 0.9],
    ],
  },
  {
    name: "self head",
    desc: "mostly keeps each token's own information flowing forward",
    scores: [
      [2.5, 0.0, 0.0, 0.0, 0.0],
      [0.3, 2.5, 0.0, 0.0, 0.0],
      [0.3, 0.3, 2.5, 0.0, 0.0],
      [0.3, 0.3, 0.3, 2.5, 0.0],
      [0.3, 0.3, 0.3, 0.3, 2.5],
    ],
  },
];

const FINAL = [
  { token: "␣Paris", logit: 4.0 },
  { token: "␣located", logit: 2.5 },
  { token: "␣the", logit: 2.2 },
  { token: "␣a", logit: 1.9 },
  { token: "␣known", logit: 1.6 },
];

const maskedSoftmax = (row, qIdx) => {
  const exps = row.map((s, j) => (j <= qIdx ? Math.exp(s) : 0));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
};

const softmaxT = (logits, T) => {
  const m = Math.max(...logits);
  const exps = logits.map((l) => Math.exp((l - m) / T));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
};

// Layout constants (SVG viewBox 1000 × 430).
const rowY = (i) => 92 + i * 55;
const EMB_X = 80, EMB_W = 44;
const QKV_X = 172, QKV_W = 22;
const GRID_X = 272, GRID_TOP = 116, CELL = 26;
const OUT_X = 432, OUT_W = 26;
const PLUS1_X = 488;
const MLP_X = 520, MLP_W = 118;
const PLUS2_X = 666;
const X27_X = 700, X27_W = 56;
const PROB_X = 790;

const bez = (x1, y1, x2, y2) =>
  `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;

const heatCell = (i, c) => {
  const v = Math.sin((i + 1) * 1.3 + c * 2.1);
  const t = (v + 1) / 2;
  const r = Math.round(59 + t * (239 - 59));
  const g = Math.round(130 - t * (130 - 68));
  const b = Math.round(246 - t * (246 - 68));
  return `rgb(${r},${g},${b})`;
};

const Plus = ({ x, y, active }) => (
  <g opacity={active ? 1 : 0.35}>
    <circle cx={x} cy={y} r="8" fill="none" stroke="#10b981" strokeWidth="1.6" />
    <line x1={x - 4} y1={y} x2={x + 4} y2={y} stroke="#10b981" strokeWidth="1.6" />
    <line x1={x} y1={y - 4} x2={x} y2={y + 4} stroke="#10b981" strokeWidth="1.6" />
  </g>
);

const QwenFlowDiagram = () => {
  const [sel, setSel] = useState(4);
  const [head, setHead] = useState(0);
  const [temp, setTemp] = useState(0.8);

  const weights = TOKENS.map((_, i) => maskedSoftmax(HEADS[head].scores[i], i));
  const probs = softmaxT(FINAL.map((f) => f.logit), temp);

  return (
    <DemoCard
      title="The full pass, end to end"
      caption="The faint horizontal bands are the residual stream — each token's vector flowing left to right, with attention and the MLP adding their edits at the ⊕ nodes. Click a token to follow its query (blue), the keys (red) and values (green) it reads, and its blended output (purple). Probabilities always come from the last token's stream."
    >
      {/* controls */}
      <div className="flex items-center gap-x-5 gap-y-2 flex-wrap mb-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setHead((h) => (h + HEADS.length - 1) % HEADS.length)}
            className="px-2 py-0.5 rounded bg-base-200 hover:bg-base-300 text-base-content text-xs"
            aria-label="Previous head"
          >
            ‹
          </button>
          <span className="font-mono text-xs text-base-content w-44 text-center">
            head {head + 1} of 16 — {HEADS[head].name}
          </span>
          <button
            onClick={() => setHead((h) => (h + 1) % HEADS.length)}
            className="px-2 py-0.5 rounded bg-base-200 hover:bg-base-300 text-base-content text-xs"
            aria-label="Next head"
          >
            ›
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-base-content">
            temperature {temp.toFixed(1)}
          </span>
          <input
            type="range" min="0.1" max="2" step="0.1" value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="range range-xs range-primary w-28"
          />
        </div>
        <span className="text-[10px] text-base-content/50 italic">
          {HEADS[head].desc} (4 illustrative patterns of Qwen3&apos;s 16 heads)
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 1000 430" className="w-full min-w-[900px]" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {/* column headers */}
          <text x={EMB_X + EMB_W / 2} y="26" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.65">Embedding</text>
          <text x={QKV_X + QKV_W / 2} y="26" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.65">Q·K·V</text>
          <text x={GRID_X + 2.5 * CELL} y="26" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.65">Attention</text>
          <text x={OUT_X + OUT_W / 2} y="26" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.65">Out</text>
          <text x={MLP_X + MLP_W / 2} y="26" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.65">MLP</text>
          <text x={PROB_X + 80} y="26" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.65">Probabilities</text>

          {/* residual stream bands (drawn first, behind everything) */}
          {TOKENS.map((_, i) => (
            <rect
              key={i}
              x={EMB_X + EMB_W} y={rowY(i) - 3} width={X27_X + X27_W - EMB_X - EMB_W} height="6" rx="3"
              fill="#8b5cf6" opacity={i === sel ? 0.22 : 0.08}
            />
          ))}
          <text x={EMB_X + EMB_W + 10} y={rowY(4) + 22} fontSize="9" fill="currentColor" opacity="0.45">
            residual stream →
          </text>

          {/* emb → QKV ribbons */}
          {TOKENS.map((_, i) => (
            <g key={i} opacity={i === sel ? 0.9 : 0.25}>
              <path d={bez(EMB_X + EMB_W, rowY(i), QKV_X, rowY(i) - 16)} fill="none" stroke="#3b82f6" strokeWidth="2" />
              <path d={bez(EMB_X + EMB_W, rowY(i), QKV_X, rowY(i))} fill="none" stroke="#f43f5e" strokeWidth="2" />
              <path d={bez(EMB_X + EMB_W, rowY(i), QKV_X, rowY(i) + 16)} fill="none" stroke="#10b981" strokeWidth="2" />
            </g>
          ))}

          {/* K ribbons → grid columns */}
          {TOKENS.map((_, j) => (
            <path key={j}
              d={bez(QKV_X + QKV_W, rowY(j), GRID_X + j * CELL + CELL / 2 - 30, GRID_TOP - 24) + ` L ${GRID_X + j * CELL + CELL / 2} ${GRID_TOP - 4}`}
              fill="none" stroke="#f43f5e" strokeWidth={1.3} opacity={j <= sel ? 0.5 : 0.15}
            />
          ))}
          {/* Q ribbons → grid rows */}
          {TOKENS.map((_, i) => (
            <path key={i}
              d={bez(QKV_X + QKV_W, rowY(i) - 16, GRID_X - 4, GRID_TOP + i * CELL + CELL / 2)}
              fill="none" stroke="#3b82f6" strokeWidth={i === sel ? 2.5 : 1.2} opacity={i === sel ? 0.9 : 0.25}
            />
          ))}
          {/* V ribbons → out (selected query only), width ∝ attention weight */}
          {TOKENS.map((_, j) =>
            j <= sel ? (
              <path key={j}
                d={`M ${QKV_X + QKV_W} ${rowY(j) + 16} C 240 ${rowY(j) + 60}, 320 392, 392 392 C 420 392, ${OUT_X - 6} ${rowY(sel) + 30}, ${OUT_X} ${rowY(sel) + 6}`}
                fill="none" stroke="#10b981"
                strokeWidth={Math.max(1, weights[sel][j] * 11)}
                opacity="0.45"
              >
                <title>{`value of ${TOKENS[j]} × ${(weights[sel][j] * 100).toFixed(0)}%`}</title>
              </path>
            ) : null
          )}

          {/* attention grid */}
          {TOKENS.map((_, i) =>
            TOKENS.map((_, j) => {
              const masked = j > i;
              const w = weights[i][j];
              return (
                <rect
                  key={`${i}-${j}`}
                  x={GRID_X + j * CELL + 1} y={GRID_TOP + i * CELL + 1}
                  width={CELL - 2} height={CELL - 2} rx="3"
                  fill={masked ? "currentColor" : "#8b5cf6"}
                  opacity={masked ? 0.06 : 0.12 + w * 0.8}
                >
                  <title>
                    {masked
                      ? `${TOKENS[i]} → ${TOKENS[j]}: masked (future)`
                      : `${TOKENS[i]} → ${TOKENS[j]}: ${(w * 100).toFixed(0)}%`}
                  </title>
                </rect>
              );
            })
          )}
          <rect x={GRID_X} y={GRID_TOP + sel * CELL} width={5 * CELL} height={CELL} rx="3"
            fill="none" stroke="#3b82f6" strokeWidth="1.5" />
          <text x={GRID_X + 2.5 * CELL} y={GRID_TOP + 5 * CELL + 14} textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.5">
            softmax(q·k/√128) per row · gray = masked
          </text>

          {/* grid selected row → out */}
          <path d={bez(GRID_X + 5 * CELL + 2, GRID_TOP + sel * CELL + CELL / 2, OUT_X, rowY(sel))}
            fill="none" stroke="#8b5cf6" strokeWidth="3" opacity="0.8" />

          {/* out → ⊕1 → MLP → ⊕2 (selected row emphasized) */}
          {TOKENS.map((_, i) => (
            <g key={i} opacity={i === sel ? 0.95 : 0.3}>
              <line x1={OUT_X + OUT_W} y1={rowY(i)} x2={PLUS1_X - 9} y2={rowY(i)} stroke="#8b5cf6" strokeWidth={i === sel ? 2.5 : 1} />
              <Plus x={PLUS1_X} y={rowY(i)} active={i === sel} />
              <line x1={PLUS1_X + 9} y1={rowY(i)} x2={MLP_X} y2={rowY(i)} stroke="currentColor" strokeWidth="1" opacity="0.4" />
              <line x1={MLP_X + MLP_W} y1={rowY(i)} x2={PLUS2_X - 9} y2={rowY(i)} stroke="#8b5cf6" strokeWidth={i === sel ? 2 : 1} />
              <Plus x={PLUS2_X} y={rowY(i)} active={i === sel} />
            </g>
          ))}

          {/* MLP module */}
          <rect x={MLP_X} y="56" width={MLP_W} height="300" rx="10" fill="#8b5cf6" opacity="0.07" />
          <rect x={MLP_X} y="56" width={MLP_W} height="300" rx="10" fill="none" stroke="#8b5cf6" strokeWidth="1" opacity="0.35" />
          <text x={MLP_X + MLP_W / 2} y="48" textAnchor="middle" fontSize="9" fill="#8b5cf6">SwiGLU MLP</text>
          {TOKENS.map((_, i) => (
            <polygon key={i}
              points={`${MLP_X + 8},${rowY(i) - 5} ${MLP_X + MLP_W / 2},${rowY(i) - 16} ${MLP_X + MLP_W - 8},${rowY(i) - 5} ${MLP_X + MLP_W - 8},${rowY(i) + 5} ${MLP_X + MLP_W / 2},${rowY(i) + 16} ${MLP_X + 8},${rowY(i) + 5}`}
              fill="#8b5cf6" opacity={i === sel ? 0.4 : 0.12}
            >
              <title>1024 → 3072 (gate ⊙ up) → 1024, applied to each token independently</title>
            </polygon>
          ))}
          <text x={MLP_X + MLP_W / 2} y="372" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.5">
            1024 → 3072 → 1024
          </text>

          {/* ×27 more blocks */}
          <rect x={X27_X} y="56" width={X27_W} height="300" rx="8" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 4" opacity="0.35" />
          <text x={X27_X + X27_W / 2} y="200" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.6">× 27</text>
          <text x={X27_X + X27_W / 2} y="214" textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.45">more</text>
          <text x={X27_X + X27_W / 2} y="226" textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.45">blocks</text>

          {/* last row stream → probabilities */}
          <path d={bez(X27_X + X27_W, rowY(4), PROB_X - 6, 140)} fill="none" stroke="#8b5cf6" strokeWidth="2.5" opacity="0.7" />
          <text x={PROB_X - 14} y={rowY(4) + 24} fontSize="8.5" fill="currentColor" opacity="0.5" textAnchor="end">
            last token&apos;s vector → LM head
          </text>

          {/* probability bars */}
          {FINAL.map((f, r) => (
            <g key={f.token}>
              <text x={PROB_X + 52} y={124 + r * 40} textAnchor="end" fontSize="11" fill="currentColor" opacity={r === 0 ? 1 : 0.7} fontWeight={r === 0 ? 700 : 400}>
                {f.token}
              </text>
              <rect x={PROB_X + 60} y={114 + r * 40} width={Math.max(2, probs[r] * 130)} height="14" rx="3"
                fill={r === 0 ? "#10b981" : "#8b5cf6"} opacity={r === 0 ? 0.9 : 0.45}
                style={{ transition: "width 0.2s" }} />
              <text x={PROB_X + 64 + Math.max(2, probs[r] * 130)} y={125 + r * 40} fontSize="9" fill="currentColor" opacity="0.6">
                {(probs[r] * 100).toFixed(1)}%
              </text>
            </g>
          ))}

          {/* token labels + embedding rects (click targets) */}
          {TOKENS.map((t, i) => (
            <g key={i} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
              <text x={EMB_X - 8} y={rowY(i) + 4} textAnchor="end" fontSize="12"
                fill={i === sel ? "#3b82f6" : "currentColor"} fontWeight={i === sel ? 700 : 400}
                opacity={i === sel ? 1 : 0.75}>
                {t}
              </text>
              <rect x={EMB_X} y={rowY(i) - 11} width={EMB_W} height="22" rx="5"
                fill="none" stroke={i === sel ? "#3b82f6" : "currentColor"}
                strokeWidth={i === sel ? 2 : 1} opacity={i === sel ? 1 : 0.3} />
              {[0, 1, 2, 3].map((c) => (
                <rect key={c} x={EMB_X + 4 + c * 10} y={rowY(i) - 7} width="8" height="14" rx="2"
                  fill={heatCell(i, c)} opacity={i === sel ? 1 : 0.55} />
              ))}
              {/* QKV mini-rects */}
              <rect x={QKV_X} y={rowY(i) - 21} width={QKV_W} height="10" rx="2" fill="#3b82f6" opacity={i === sel ? 0.95 : 0.35} />
              <rect x={QKV_X} y={rowY(i) - 5} width={QKV_W} height="10" rx="2" fill="#f43f5e" opacity={i <= sel ? 0.8 : 0.3} />
              <rect x={QKV_X} y={rowY(i) + 11} width={QKV_W} height="10" rx="2" fill="#10b981" opacity={i <= sel ? 0.8 : 0.3} />
              {/* out rect */}
              <rect x={OUT_X} y={rowY(i) - 11} width={OUT_W} height="22" rx="5"
                fill="#8b5cf6" opacity={i === sel ? 0.55 : 0.15} />
            </g>
          ))}
        </svg>
      </div>

      <p className="mt-2 text-xs text-base-content/60">
        Following <span className="font-mono font-bold text-primary">{TOKENS[sel]}</span>:
        its query reads row {sel + 1} of the attention grid; value ribbons (green) are
        drawn with width proportional to this head&apos;s live softmax weights —{" "}
        {TOKENS.map((t, j) => (j <= sel ? `${t.replace("␣", "")} ${(weights[sel][j] * 100).toFixed(0)}%` : null))
          .filter(Boolean)
          .join(" · ")}.
      </p>
    </DemoCard>
  );
};

export default QwenFlowDiagram;
