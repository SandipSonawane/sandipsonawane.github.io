import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The saturation trap, and how integrated gradients escape it: slide along
// the baseline→input path and accumulate gradient × step.
const W = 360, H = 210;
const px = (a) => 40 + a * (W - 60);
const F = (a) => 0.78 * (1 - Math.exp(-5 * a)) / (1 - Math.exp(-5));
const dF = (a) => (0.78 * 5 * Math.exp(-5 * a)) / (1 - Math.exp(-5));
const py = (y) => H - 35 - (y / 0.85) * (H - 70);

const curve = () => {
  const pts = [];
  for (let a = 0; a <= 1.001; a += 0.02) pts.push(`${px(a).toFixed(1)},${py(F(a)).toFixed(1)}`);
  return `M ${pts.join(" L ")}`;
};

const areaPath = (upto) => {
  const pts = [`${px(0)},${py(0)}`];
  for (let a = 0; a <= upto + 0.001; a += 0.02) pts.push(`${px(a).toFixed(1)},${py(F(a)).toFixed(1)}`);
  pts.push(`${px(Math.min(upto, 1))},${py(0)}`);
  return `M ${pts.join(" L ")} Z`;
};

const IntegratedGradientsDemo = () => {
  const [alpha, setAlpha] = useState(1.0);

  const grad = dF(alpha);
  const ig = F(alpha) - F(0);

  return (
    <DemoCard
      title="The saturation trap — and the integral that escapes it"
      caption="The curve is p(French) as “Paris” fades in from a blank baseline (α=0) to its real embedding (α=1). At the real input the curve is FLAT — the plain gradient says “Paris barely matters” precisely because the model is already sure. Integrated gradients walks the whole path and accumulates contribution along the way: its total is exactly the rise of the curve."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        {/* accumulated area */}
        <path d={areaPath(alpha)} fill="#3b82f6" opacity="0.15" />
        {/* curve */}
        <path d={curve()} fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" />
        {/* axes */}
        <line x1={px(0)} y1={py(0)} x2={px(1)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <text x={px(0)} y={H - 12} fontSize="9" fill="currentColor" opacity="0.5">α=0 (no “Paris”)</text>
        <text x={px(1)} y={H - 12} fontSize="9" fill="currentColor" opacity="0.5" textAnchor="end">α=1 (full “Paris”)</text>
        <text x="10" y="18" fontSize="9" fill="currentColor" opacity="0.5">p(French)</text>

        {/* tangent at marker */}
        {(() => {
          const x0 = px(alpha), y0 = py(F(alpha));
          const dx = 34, slope = (py(F(alpha) + dF(alpha) * 0.1) - y0) / (px(alpha + 0.1) - x0);
          return (
            <line x1={x0 - dx} y1={y0 - slope * -dx * -1} x2={x0 + dx} y2={y0 + slope * dx}
              stroke="#f59e0b" strokeWidth="2" />
          );
        })()}
        <circle cx={px(alpha)} cy={py(F(alpha))} r="6" fill="#3b82f6" />
      </svg>

      <label className="block text-xs font-semibold text-base-content mt-1 mb-1">
        interpolation α = <span className="font-mono text-primary">{alpha.toFixed(2)}</span>
      </label>
      <input
        type="range" min="0" max="1" step="0.02" value={alpha}
        onChange={(e) => setAlpha(Number(e.target.value))}
        className="range range-xs range-primary w-full"
      />

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-sm">
        <div className="p-2.5 rounded-lg bg-base-200">
          <span className="text-amber-600 font-bold">local gradient</span> at α: {grad.toFixed(2)}
          <span className="block text-[10px] font-sans text-base-content/60 mt-0.5">
            {alpha > 0.85 ? "≈ 0 at the input — “saturated”: the naive method calls Paris unimportant" : "informative here — but nobody evaluates here"}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-base-200">
          <span className="text-primary font-bold">IG so far</span> (shaded): {ig.toFixed(2)}
          <span className="block text-[10px] font-sans text-base-content/60 mt-0.5">
            at α=1 this equals F(input) − F(baseline) = 0.76 — completeness, guaranteed
          </span>
        </div>
      </div>
    </DemoCard>
  );
};

export default IntegratedGradientsDemo;
