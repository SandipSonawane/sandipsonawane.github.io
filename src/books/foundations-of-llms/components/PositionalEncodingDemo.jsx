import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Renders the actual sinusoidal positional-encoding matrix as a heatmap:
// rows = positions, columns = embedding dimensions. A slider highlights one
// position's row so the reader can see each position gets a unique pattern.
const N_POS = 24;
const N_DIM = 48;
const D_MODEL = N_DIM;

const peValue = (pos, i) => {
  const k = Math.floor(i / 2);
  const angle = pos / Math.pow(10000, (2 * k) / D_MODEL);
  return i % 2 === 0 ? Math.sin(angle) : Math.cos(angle);
};

// -1 → blue, 0 → near-white, +1 → red
const color = (v) => {
  const t = (v + 1) / 2;
  const r = Math.round(59 + t * (239 - 59));
  const g = Math.round(130 - t * (130 - 68));
  const b = Math.round(246 - t * (246 - 68));
  return `rgb(${r},${g},${b})`;
};

const CELL = 11;

const PositionalEncodingDemo = () => {
  const [pos, setPos] = useState(5);

  return (
    <DemoCard
      title="The sinusoidal position fingerprint"
      caption="Each row is the 48-number “fingerprint” added to the token at that position. Low dimensions (left) oscillate fast, high dimensions (right) slowly — together they give every position a unique, smooth code."
    >
      <label className="block text-xs font-semibold text-base-content mb-2">
        highlighted position: <span className="font-mono text-primary">{pos}</span>
      </label>
      <input
        type="range" min="0" max={N_POS - 1} value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="range range-xs range-primary w-full mb-3"
      />

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${N_DIM * CELL + 60} ${N_POS * CELL + 24}`}
          className="w-full min-w-[480px]"
        >
          <text x={30 + (N_DIM * CELL) / 2} y="10" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.6">
            embedding dimension i →
          </text>
          {Array.from({ length: N_POS }, (_, p) => (
            <g key={p}>
              <text
                x="26" y={20 + p * CELL + CELL / 2 + 3} textAnchor="end" fontSize="8"
                fill="currentColor" opacity={p === pos ? 1 : 0.5}
                fontWeight={p === pos ? 700 : 400}
              >
                {p}
              </text>
              {Array.from({ length: N_DIM }, (_, i) => (
                <rect
                  key={i}
                  x={30 + i * CELL}
                  y={20 + p * CELL}
                  width={CELL - 1}
                  height={CELL - 1}
                  fill={color(peValue(p, i))}
                  opacity={p === pos ? 1 : 0.45}
                  rx="1"
                />
              ))}
            </g>
          ))}
          {/* highlight frame */}
          <rect
            x="29" y={19 + pos * CELL} width={N_DIM * CELL + 2} height={CELL + 1}
            fill="none" stroke="currentColor" strokeWidth="1.5" rx="2"
          />
        </svg>
      </div>

      <div className="mt-3 p-3 rounded-lg bg-base-200 font-mono text-xs text-base-content overflow-x-auto whitespace-nowrap">
        PE({pos}) = [
        {Array.from({ length: 8 }, (_, i) => peValue(pos, i).toFixed(2)).join(", ")}
        , … ]
      </div>
    </DemoCard>
  );
};

export default PositionalEncodingDemo;
