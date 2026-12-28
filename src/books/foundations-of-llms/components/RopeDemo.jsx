import React, { useState } from "react";
import DemoCard from "./DemoCard";

// RoPE in two dimensions: the same token vector is rotated by m·θ at
// position m. Sliding both tokens together shows the key property — the
// angle BETWEEN them (and so their dot product) depends only on the
// distance m − n, not on absolute position.
const THETA_DEG = 18; // rotation per position step, exaggerated for visibility

const toRad = (deg) => (deg * Math.PI) / 180;

const RopeDemo = () => {
  const [posA, setPosA] = useState(2);
  const [gap, setGap] = useState(3);

  const posB = posA + gap;
  const baseAngle = 25; // the un-rotated content direction
  const angleA = baseAngle + posA * THETA_DEG;
  const angleB = baseAngle + posB * THETA_DEG;

  const cx = 130;
  const cy = 110;
  const r = 85;
  const tip = (deg) => [cx + r * Math.cos(toRad(deg)), cy - r * Math.sin(toRad(deg))];
  const [ax, ay] = tip(angleA);
  const [bx, by] = tip(angleB);

  const relAngle = gap * THETA_DEG;
  const dot = Math.cos(toRad(relAngle));

  return (
    <DemoCard
      title="RoPE: position as rotation"
      caption="Two tokens with identical content vectors, rotated by position. Slide the pair along the sequence — the absolute angles change, but the angle between them (and their dot product) stays locked to the distance. Attention scores see only relative position."
    >
      <div className="flex flex-col sm:flex-row gap-6 items-center">
        <svg viewBox="0 0 260 200" className="w-64 shrink-0">
          {/* unit circle */}
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="4 4" />
          <line x1={cx - r - 8} y1={cy} x2={cx + r + 8} y2={cy} stroke="currentColor" strokeOpacity="0.15" />
          {/* arc between the two vectors */}
          <path
            d={`M ${cx + 40 * Math.cos(toRad(angleA))} ${cy - 40 * Math.sin(toRad(angleA))}
                A 40 40 0 ${relAngle > 180 ? 1 : 0} 0
                ${cx + 40 * Math.cos(toRad(angleB))} ${cy - 40 * Math.sin(toRad(angleB))}`}
            fill="none" stroke="#f59e0b" strokeWidth="2.5"
          />
          {/* token A (query) */}
          <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
          <circle cx={ax} cy={ay} r="5" fill="#3b82f6" />
          <text x={ax + (ax > cx ? 8 : -8)} y={ay} textAnchor={ax > cx ? "start" : "end"} fontSize="11" fill="#3b82f6" fontWeight="700">
            pos {posA}
          </text>
          {/* token B (key) */}
          <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
          <circle cx={bx} cy={by} r="5" fill="#10b981" />
          <text x={bx + (bx > cx ? 8 : -8)} y={by} textAnchor={bx > cx ? "start" : "end"} fontSize="11" fill="#10b981" fontWeight="700">
            pos {posB}
          </text>
          <text x={cx} y={cy + r + 14} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">
            same content vector, rotated by position × θ
          </text>
        </svg>

        <div className="flex-1 w-full">
          <label className="block text-xs font-semibold text-base-content mb-1">
            slide the pair — first token at position{" "}
            <span className="font-mono text-primary">{posA}</span>
          </label>
          <input
            type="range" min="0" max="8" value={posA}
            onChange={(e) => setPosA(Number(e.target.value))}
            className="range range-xs range-primary w-full"
          />
          <label className="block text-xs font-semibold text-base-content mt-3 mb-1">
            distance between tokens:{" "}
            <span className="font-mono text-primary">{gap}</span>
          </label>
          <input
            type="range" min="1" max="6" value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="range range-xs range-warning w-full"
          />

          <div className="mt-4 p-3 rounded-lg bg-base-200 font-mono text-sm text-base-content">
            <div>
              angle between = <span className="text-amber-600 font-bold">{relAngle}°</span>
              <span className="ml-2 text-xs font-sans text-base-content/60">
                ({gap} × θ — position-independent)
              </span>
            </div>
            <div>
              q · k = <span className="font-bold">{dot.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default RopeDemo;
