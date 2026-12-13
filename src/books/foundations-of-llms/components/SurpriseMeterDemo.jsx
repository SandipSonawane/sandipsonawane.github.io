import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Cross-entropy as a surprise meter: slide the probability the model gave
// to the true token, read off the -log loss on the curve.
const W = 320, H = 180;
const P_MIN_LOG = -3; // p = 0.001
const px = (logp) => 10 + ((logp - P_MIN_LOG) / (0 - P_MIN_LOG)) * (W - 20);
const LOSS_MAX = 7;
const py = (loss) => 10 + (Math.min(loss, LOSS_MAX) / LOSS_MAX) * (H - 35);

const curvePath = () => {
  const pts = [];
  for (let lp = P_MIN_LOG; lp <= 0; lp += 0.05) {
    const p = Math.pow(10, lp);
    pts.push(`${px(lp).toFixed(1)},${py(-Math.log(p)).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")}`;
};

const verdict = (p) => {
  if (p >= 0.8) return { text: "model expected the truth — almost no loss, almost nothing to learn", color: "text-emerald-600" };
  if (p >= 0.3) return { text: "reasonable guess — modest nudge to the weights", color: "text-emerald-600" };
  if (p >= 0.05) return { text: "surprised — a solid correction is coming", color: "text-amber-500" };
  return { text: "blindsided — enormous gradient, this example really teaches", color: "text-rose-500" };
};

const SurpriseMeterDemo = () => {
  const [logp, setLogp] = useState(-1);

  const p = Math.pow(10, logp);
  const loss = -Math.log(p);
  const v = verdict(p);

  return (
    <DemoCard
      title="The surprise meter: −log p"
      caption="Slide the probability the model assigned to the token that actually came next. The flat right end is why confident-and-correct predictions stop teaching; the cliff on the left is why each genuinely surprising token produces a huge correction. (Log-scaled axis.)"
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <path d={curvePath()} fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        {/* marker */}
        <line x1={px(logp)} y1="10" x2={px(logp)} y2={H - 25} stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx={px(logp)} cy={py(loss)} r="6" fill="#3b82f6" className="transition-all duration-150" />
        {/* axis labels */}
        <text x="10" y={H - 8} fontSize="9" fill="currentColor" opacity="0.5">p = 0.001</text>
        <text x={px(-1)} y={H - 8} fontSize="9" fill="currentColor" opacity="0.5" textAnchor="middle">0.1</text>
        <text x={W - 10} y={H - 8} fontSize="9" fill="currentColor" opacity="0.5" textAnchor="end">1.0</text>
        <text x="12" y="18" fontSize="9" fill="currentColor" opacity="0.5">loss = −log p</text>
      </svg>

      <label className="block text-xs font-semibold text-base-content mt-2 mb-1">
        probability given to the true next token:{" "}
        <span className="font-mono text-primary">{p < 0.01 ? p.toFixed(3) : p.toFixed(2)}</span>
      </label>
      <input
        type="range" min={P_MIN_LOG} max="0" step="0.05" value={logp}
        onChange={(e) => setLogp(Number(e.target.value))}
        className="range range-xs range-primary w-full"
      />

      <div className="mt-3 p-3 rounded-lg bg-base-200 text-sm">
        <span className="font-mono text-base-content">
          loss = −log({p < 0.01 ? p.toFixed(3) : p.toFixed(2)}) ={" "}
          <span className="font-bold text-primary">{loss.toFixed(2)}</span>
        </span>
        <span className={`block mt-1 text-xs font-semibold ${v.color}`}>{v.text}</span>
      </div>
    </DemoCard>
  );
};

export default SurpriseMeterDemo;
