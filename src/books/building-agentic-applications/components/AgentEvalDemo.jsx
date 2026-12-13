import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// pass@k vs pass^k as k grows, for a given per-trial success rate p.
// The same agent is "great" by one metric and "unshippable" by the other.
const W = 400, H = 170;
const KS = [1, 2, 3, 4, 5, 6, 8, 10];
const px = (i) => 40 + (i / (KS.length - 1)) * (W - 60);
const py = (y) => H - 30 - y * (H - 55);

const AgentEvalDemo = () => {
  const [p, setP] = useState(0.8);

  const curves = useMemo(() => {
    const atK = KS.map((k) => 1 - Math.pow(1 - p, k));
    const powK = KS.map((k) => Math.pow(p, k));
    return { atK, powK };
  }, [p]);

  return (
    <DemoCard
      title="pass@k vs. pass^k"
      caption="pass@k: at least one of k attempts succeeds — the right metric when retries are cheap and success is checkable (you keep the best run). pass^k: ALL k attempts succeed — the right metric when each run faces a real user who experiences every failure. Same agent, opposite verdicts."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(0)} y1={py(0)} x2={px(KS.length - 1)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(1)} stroke="currentColor" strokeOpacity="0.25" />
        {KS.map((k, i) => (
          <text key={k} x={px(i)} y={H - 14} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">
            k={k}
          </text>
        ))}
        {[0.5, 1].map((y) => (
          <line key={y} x1={px(0)} y1={py(y)} x2={px(KS.length - 1)} y2={py(y)} stroke="currentColor" strokeOpacity="0.08" />
        ))}
        <text x="6" y="14" fontSize="9" fill="currentColor" opacity="0.5">probability</text>

        <path d={`M ${curves.atK.map((y, i) => `${px(i).toFixed(1)},${py(y).toFixed(1)}`).join(" L ")}`}
          fill="none" stroke="#10b981" strokeWidth="2.5" />
        <text x={px(KS.length - 1)} y={py(curves.atK[KS.length - 1]) - 6} textAnchor="end" fontSize="10" fill="#10b981" fontWeight="700">
          pass@k {(curves.atK[KS.length - 1] * 100).toFixed(0)}%
        </text>

        <path d={`M ${curves.powK.map((y, i) => `${px(i).toFixed(1)},${py(y).toFixed(1)}`).join(" L ")}`}
          fill="none" stroke="#ef4444" strokeWidth="2.5" />
        <text x={px(KS.length - 1)} y={py(curves.powK[KS.length - 1]) + 14} textAnchor="end" fontSize="10" fill="#ef4444" fontWeight="700">
          pass^k {(curves.powK[KS.length - 1] * 100).toFixed(0)}%
        </text>
      </svg>

      <label className="block text-xs font-semibold mb-1 mt-1">
        per-trial success rate p ={" "}
        <span className="font-mono text-primary">{(p * 100).toFixed(0)}%</span>
      </label>
      <input
        type="range" min="0.5" max="0.99" step="0.01" value={p}
        onChange={(e) => setP(Number(e.target.value))}
        className="range range-xs range-primary w-full"
      />

      <p className="mt-2 font-mono text-sm">
        at p={(p * 100).toFixed(0)}%: best-of-10 ={" "}
        <span className="text-success font-bold">{(curves.atK[7] * 100).toFixed(1)}%</span>
        {" · "}10-for-10 ={" "}
        <span className="text-error font-bold">{(curves.powK[7] * 100).toFixed(1)}%</span>
      </p>
      <p className="text-xs text-base-content/60 mt-1">
        An 80%-per-trial agent is a 99.99% agent with cheap retries — and a 11%
        agent if ten customers each get one shot. Decide which world your
        product lives in before you celebrate an eval score.
      </p>
    </DemoCard>
  );
};

export default AgentEvalDemo;
