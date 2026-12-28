import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The PPO clipped surrogate L(r) = min(r·A, clip(r, 1−ε, 1+ε)·A) as a
// function of the probability ratio r, for adjustable advantage and ε.
const W = 380, H = 190;
const R_MAX = 2.5;
const px = (r) => 38 + (r / R_MAX) * (W - 58);
const py = (v) => H / 2 - 8 - v * 32;

const PpoClipDemo = () => {
  const [A, setA] = useState(1.0);
  const [eps, setEps] = useState(0.2);
  const [r, setR] = useState(1.0);

  const L = (rr) => Math.min(rr * A, Math.max(Math.min(rr, 1 + eps), 1 - eps) * A);
  const pts = [];
  for (let rr = 0.01; rr <= R_MAX; rr += 0.02) pts.push(`${px(rr).toFixed(1)},${py(L(rr)).toFixed(1)}`);
  const unclipped = [];
  for (let rr = 0.01; rr <= R_MAX; rr += 0.05) unclipped.push(`${px(rr).toFixed(1)},${py(rr * A).toFixed(1)}`);

  const clippedNow = Math.abs(L(r) - r * A) > 1e-9;
  const gradZero =
    (A > 0 && r > 1 + eps) || (A < 0 && r < 1 - eps);

  return (
    <DemoCard
      title="PPO's clipped objective"
      caption="The ratio r compares the new policy's probability for a token against the policy that generated the data. Inside the trust band [1−ε, 1+ε] the objective is plain r·A; outside it, the line goes FLAT — zero gradient, no further push. Set A negative and slide r left: clipping also stops the model from grinding a token's probability all the way to zero on one batch of stale data."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        {/* axes */}
        <line x1={px(0)} y1={py(0)} x2={px(R_MAX)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(1)} y1={py(-2.6)} x2={px(1)} y2={py(2.6)} stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
        {/* trust region */}
        <rect x={px(1 - eps)} y={14} width={px(1 + eps) - px(1 - eps)} height={H - 34}
          fill="#3b82f6" fillOpacity="0.08" />
        {[0.5, 1, 1.5, 2].map((t) => (
          <text key={t} x={px(t)} y={H - 6} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">
            r={t}
          </text>
        ))}
        <text x={px(1)} y={12} textAnchor="middle" fontSize="8.5" fill="#3b82f6" fontWeight="700">
          trust band 1±ε
        </text>
        {/* unclipped reference */}
        <path d={`M ${unclipped.join(" L ")}`} fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="5 4" />
        {/* clipped objective */}
        <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        {/* marker */}
        <circle cx={px(r)} cy={py(L(r))} r="6" fill={gradZero ? "#ef4444" : "#10b981"} />
        <text x={px(r)} y={py(L(r)) - 11} textAnchor="middle" fontSize="9.5" fontWeight="700"
          fill={gradZero ? "#ef4444" : "#10b981"}>
          {gradZero ? "gradient = 0 (clipped)" : clippedNow ? "clipped" : "active gradient"}
        </text>
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2 mt-1">
        <div>
          <label className="block text-xs font-semibold mb-1">
            advantage A = <span className="font-mono text-primary">{A.toFixed(1)}</span>
          </label>
          <input type="range" min="-2" max="2" step="0.1" value={A}
            onChange={(e) => setA(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            clip ε = <span className="font-mono text-primary">{eps.toFixed(2)}</span>
          </label>
          <input type="range" min="0.05" max="0.5" step="0.05" value={eps}
            onChange={(e) => setEps(Number(e.target.value))}
            className="range range-xs range-secondary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            ratio r = <span className="font-mono text-primary">{r.toFixed(2)}</span>
          </label>
          <input type="range" min="0.05" max="2.5" step="0.05" value={r}
            onChange={(e) => setR(Number(e.target.value))}
            className="range range-xs range-success w-full" />
        </div>
      </div>

      <p className="mt-2 font-mono text-sm">
        L = min(r·A, clip(r, {(1 - eps).toFixed(2)}, {(1 + eps).toFixed(2)})·A) ={" "}
        <span className="font-bold text-primary">{L(r).toFixed(2)}</span>
      </p>
    </DemoCard>
  );
};

export default PpoClipDemo;
