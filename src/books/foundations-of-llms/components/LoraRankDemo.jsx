import React, { useState } from "react";
import DemoCard from "./DemoCard";

// LoRA's geometry, to scale: the full weight matrix W (d×d) next to the
// two skinny adapters B (d×r) and A (r×d). Slide the rank and watch the
// trainable fraction collapse.
const D_OPTS = [1024, 4096, 8192];
const RANKS = [1, 2, 4, 8, 16, 32, 64, 128, 256];

const fmt = (n) =>
  n >= 1e9 ? `${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : `${(n / 1e3).toFixed(1)}K`;

const LoraRankDemo = () => {
  const [d, setD] = useState(4096);
  const [rIdx, setRIdx] = useState(4); // r = 16

  const r = RANKS[rIdx];
  const full = d * d;
  const lora = 2 * d * r;
  const pct = (lora / full) * 100;

  // SVG: square of side S for W; adapters drawn to the same scale.
  const S = 150;
  const rPx = Math.max(2, (r / d) * S);

  return (
    <DemoCard
      title="LoRA's bet, drawn to scale"
      caption="The square is one frozen weight matrix W; the two slivers are the trainable adapters B and A at your chosen rank. Their product B·A is a full d×d update — LoRA's bet is that the change a fine-tune needs has far less intrinsic complexity than the matrix it edits."
    >
      <div className="flex flex-col sm:flex-row gap-6 items-center">
        <svg viewBox="0 0 320 190" className="w-72 shrink-0">
          {/* W */}
          <rect x="10" y="20" width={S} height={S} rx="6" fill="currentColor" opacity="0.12" />
          <rect x="10" y="20" width={S} height={S} rx="6" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <text x={10 + S / 2} y={20 + S / 2 + 4} textAnchor="middle" fontSize="14" fill="currentColor" opacity="0.7" fontFamily="JetBrains Mono, monospace">
            W ❄
          </text>
          <text x={10 + S / 2} y="186" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5" fontFamily="JetBrains Mono, monospace">
            {d} × {d} frozen
          </text>
          <text x="178" y={20 + S / 2 + 4} textAnchor="middle" fontSize="16" fill="currentColor" opacity="0.6">+</text>

          {/* B (d × r): tall sliver */}
          <rect x="196" y="20" width={rPx} height={S} rx="2" fill="#3b82f6" opacity="0.85" />
          <text x={200 + rPx} y="30" fontSize="10" fill="#3b82f6" fontFamily="JetBrains Mono, monospace">B</text>
          {/* A (r × d): flat sliver */}
          <rect x="220" y="20" width={90} height={Math.max(2, (r / d) * 90 * (S / 90))} rx="2" fill="#10b981" opacity="0.85" />
          <text x="314" y="28" fontSize="10" fill="#10b981" textAnchor="end" fontFamily="JetBrains Mono, monospace">A</text>
          <text x="253" y="186" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5" fontFamily="JetBrains Mono, monospace">
            d×r and r×d trainable
          </text>
        </svg>

        <div className="flex-1 w-full">
          <label className="block text-xs font-semibold text-base-content mb-1">
            matrix size d
          </label>
          <div className="flex gap-1.5 mb-3">
            {D_OPTS.map((v) => (
              <button key={v} onClick={() => setD(v)}
                className={`px-2.5 py-0.5 rounded-full text-xs font-mono ${
                  d === v ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
                }`}>
                {v}
              </button>
            ))}
          </div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            rank r = <span className="font-mono text-primary">{r}</span>
          </label>
          <input type="range" min="0" max={RANKS.length - 1} step="1" value={rIdx}
            onChange={(e) => setRIdx(Number(e.target.value))}
            className="range range-xs range-primary w-full mb-3" />

          <div className="p-3 rounded-lg bg-base-200 font-mono text-sm text-base-content">
            <div>full: d² = <span className="font-bold">{fmt(full)}</span> params</div>
            <div>
              LoRA: 2·d·r = <span className="font-bold text-primary">{fmt(lora)}</span> params
            </div>
            <div className="text-xs mt-1">
              = <span className={`font-bold ${pct < 2 ? "text-emerald-600" : "text-amber-600"}`}>{pct.toFixed(2)}%</span>{" "}
              <span className="font-sans text-base-content/60">of the matrix, trainable</span>
            </div>
          </div>
          <p className="mt-2 text-[11px] text-base-content/60">
            At inference, B·A merges into W — a LoRA-tuned model runs at exactly the speed of the original.
          </p>
        </div>
      </div>
    </DemoCard>
  );
};

export default LoraRankDemo;
