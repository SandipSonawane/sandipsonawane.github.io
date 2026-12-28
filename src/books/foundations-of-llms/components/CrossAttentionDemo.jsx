import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Cross-attention in a translation model: click a generated target token to
// see which SOURCE tokens its decoder query attends to. The "red car"
// preset shows the famous crossing alignments — French puts the adjective
// after the noun, and cross-attention visibly reorders.
const PRESETS = [
  {
    label: "the red car (reordering)",
    src: ["The", "red", "car", "is", "fast"],
    tgt: ["La", "voiture", "rouge", "est", "rapide"],
    weights: [
      [0.70, 0.06, 0.14, 0.04, 0.06],
      [0.06, 0.10, 0.74, 0.04, 0.06],
      [0.04, 0.74, 0.12, 0.04, 0.06],
      [0.05, 0.05, 0.08, 0.74, 0.08],
      [0.04, 0.06, 0.06, 0.10, 0.74],
    ],
  },
  {
    label: "nice weather (monotonic)",
    src: ["The", "weather", "is", "nice", "today"],
    tgt: ["Le", "temps", "est", "beau", "aujourd'hui"],
    weights: [
      [0.75, 0.08, 0.05, 0.04, 0.08],
      [0.10, 0.72, 0.06, 0.05, 0.07],
      [0.05, 0.10, 0.70, 0.08, 0.07],
      [0.04, 0.12, 0.08, 0.66, 0.10],
      [0.04, 0.06, 0.06, 0.08, 0.76],
    ],
  },
];

const W = 620, H = 220;
const xAt = (i) => 70 + i * 122;
const SRC_Y = 48, TGT_Y = 172;

const CrossAttentionDemo = () => {
  const [preset, setPreset] = useState(0);
  const [sel, setSel] = useState(1);

  const { src, tgt, weights } = PRESETS[preset];
  const row = weights[sel];
  const maxJ = row.indexOf(Math.max(...row));

  return (
    <DemoCard
      title="Cross-attention: the decoder reads the source"
      caption="Click a French token (bottom) to see where its decoder query lands on the English keys and values (top) — ribbon width is the attention weight. In the “red car” preset, watch “voiture” reach across to “car” and “rouge” back to “red”: French reorders the adjective, and cross-attention visibly un-crosses it."
    >
      <div className="flex gap-2 flex-wrap mb-2">
        {PRESETS.map((p, i) => (
          <button
            key={p.label}
            onClick={() => { setPreset(i); setSel(1); }}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              preset === i
                ? "bg-primary text-primary-content"
                : "bg-base-200 text-base-content hover:bg-base-300"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        <text x="10" y={SRC_Y - 26} fontSize="9" fill="currentColor" opacity="0.55" fontFamily="JetBrains Mono, monospace">
          ENCODER (English source — keys &amp; values, bidirectional)
        </text>
        <text x="10" y={TGT_Y + 32} fontSize="9" fill="currentColor" opacity="0.55" fontFamily="JetBrains Mono, monospace">
          DECODER (French output — queries, generated left to right)
        </text>

        {/* ribbons from selected target up to sources */}
        {src.map((_, j) =>
          row[j] > 0.02 ? (
            <path
              key={j}
              d={`M ${xAt(sel)} ${TGT_Y - 14} C ${xAt(sel)} ${(SRC_Y + TGT_Y) / 2}, ${xAt(j)} ${(SRC_Y + TGT_Y) / 2}, ${xAt(j)} ${SRC_Y + 14}`}
              fill="none"
              stroke={j === maxJ ? "#3b82f6" : "#8b5cf6"}
              strokeWidth={Math.max(1, row[j] * 14)}
              opacity={j === maxJ ? 0.85 : 0.35}
            >
              <title>{`${tgt[sel]} → ${src[j]}: ${(row[j] * 100).toFixed(0)}%`}</title>
            </path>
          ) : null
        )}

        {/* source tokens */}
        {src.map((t, j) => (
          <g key={j}>
            <rect
              x={xAt(j) - 46} y={SRC_Y - 14} width="92" height="28" rx="7"
              fill={j === maxJ ? "#3b82f6" : "currentColor"}
              opacity={j === maxJ ? 0.9 : 0.1}
            />
            <text x={xAt(j)} y={SRC_Y + 4} textAnchor="middle" fontSize="12"
              fontFamily="JetBrains Mono, monospace"
              fill={j === maxJ ? "#ffffff" : "currentColor"}>
              {t}
            </text>
            <text x={xAt(j)} y={SRC_Y - 20} textAnchor="middle" fontSize="8.5"
              fill="currentColor" opacity="0.5" fontFamily="JetBrains Mono, monospace">
              {(row[j] * 100).toFixed(0)}%
            </text>
          </g>
        ))}

        {/* target tokens (click targets) */}
        {tgt.map((t, i) => (
          <g key={i} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
            <rect
              x={xAt(i) - 46} y={TGT_Y - 14} width="92" height="28" rx="7"
              fill={i === sel ? "#8b5cf6" : "currentColor"}
              opacity={i === sel ? 0.9 : 0.12}
            />
            <text x={xAt(i)} y={TGT_Y + 4} textAnchor="middle" fontSize="12"
              fontFamily="JetBrains Mono, monospace"
              fill={i === sel ? "#ffffff" : "currentColor"}>
              {t}
            </text>
          </g>
        ))}
      </svg>

      <p className="mt-1 text-sm text-base-content/70">
        While generating{" "}
        <span className="font-mono font-bold text-secondary">“{tgt[sel]}”</span>, the decoder&apos;s
        cross-attention pulls {(row[maxJ] * 100).toFixed(0)}% of its information from{" "}
        <span className="font-mono font-bold text-primary">“{src[maxJ]}”</span>
        {" "}— it also self-attends to the French it has already written (not drawn), exactly like the decoder you know from Chapter 5.
      </p>
    </DemoCard>
  );
};

export default CrossAttentionDemo;
