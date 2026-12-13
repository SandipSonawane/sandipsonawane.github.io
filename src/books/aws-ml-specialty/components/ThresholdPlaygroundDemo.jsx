import React, { useState, useMemo } from "react";
import DemoCard from "./DemoCard";

// Drag the classification threshold over a fixed set of scored examples and
// watch the confusion matrix and every derived metric move together.
const makeData = () => {
  // deterministic pseudo-random scores: 30 positives, 70 negatives
  const pts = [];
  let seed = 42;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 30; i++) pts.push({ pos: true, score: Math.min(0.99, 0.35 + rnd() * 0.6 + rnd() * 0.15) });
  for (let i = 0; i < 70; i++) pts.push({ pos: false, score: Math.max(0.01, rnd() * 0.55 + rnd() * 0.15) });
  return pts;
};

const ThresholdPlaygroundDemo = () => {
  const data = useMemo(makeData, []);
  const [thr, setThr] = useState(0.5);

  let TP = 0, FP = 0, FN = 0, TN = 0;
  data.forEach((p) => {
    const flagged = p.score >= thr;
    if (p.pos && flagged) TP++;
    else if (p.pos && !flagged) FN++;
    else if (!p.pos && flagged) FP++;
    else TN++;
  });

  const precision = TP + FP === 0 ? 1 : TP / (TP + FP);
  const recall = TP / (TP + FN);
  const accuracy = (TP + TN) / data.length;
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);

  const W = 420;
  const H = 90;

  const Metric = ({ label, value, cls }) => (
    <div className="p-2 rounded bg-base-200/60 text-center">
      <div className="text-[10px] uppercase tracking-wide text-base-content/50">{label}</div>
      <div className={`font-mono font-bold ${cls || ""}`}>{(value * 100).toFixed(0)}%</div>
    </div>
  );

  return (
    <DemoCard
      title="The threshold dial"
      caption="100 scored examples: 30 real positives (orange), 70 negatives (blue). Everything right of the line gets flagged positive. Slide it: recall and precision pull in opposite directions — that's the whole trade-off."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full mb-2 rounded bg-base-200/40">
        {data.map((p, i) => (
          <circle
            key={i}
            cx={p.score * W}
            cy={10 + ((i * 37) % (H - 20))}
            r="3.5"
            className={p.pos ? "fill-warning" : "fill-info/70"}
            opacity={p.score >= thr ? 1 : 0.35}
          />
        ))}
        <line x1={thr * W} y1="0" x2={thr * W} y2={H} className="stroke-error" strokeWidth="2" strokeDasharray="4 3" />
      </svg>

      <input
        type="range"
        min="0.05"
        max="0.95"
        step="0.01"
        value={thr}
        onChange={(e) => setThr(Number(e.target.value))}
        className="range range-xs range-primary w-full mb-1"
      />
      <div className="text-center text-xs font-mono mb-3">threshold = {thr.toFixed(2)}</div>

      <div className="grid grid-cols-2 gap-1.5 mb-3 text-xs">
        <div className="p-2 rounded bg-success/10 border border-success/30 text-center">
          <span className="font-bold">TP {TP}</span>
          <span className="block text-[10px] text-base-content/50">caught</span>
        </div>
        <div className="p-2 rounded bg-error/10 border border-error/30 text-center">
          <span className="font-bold">FN {FN}</span>
          <span className="block text-[10px] text-base-content/50">missed</span>
        </div>
        <div className="p-2 rounded bg-warning/10 border border-warning/30 text-center">
          <span className="font-bold">FP {FP}</span>
          <span className="block text-[10px] text-base-content/50">false alarms</span>
        </div>
        <div className="p-2 rounded bg-base-200/60 text-center">
          <span className="font-bold">TN {TN}</span>
          <span className="block text-[10px] text-base-content/50">correctly cleared</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        <Metric label="Precision" value={precision} cls="text-info" />
        <Metric label="Recall" value={recall} cls="text-warning" />
        <Metric label="F1" value={f1} />
        <Metric label="Accuracy" value={accuracy} cls="text-base-content/50" />
      </div>
    </DemoCard>
  );
};

export default ThresholdPlaygroundDemo;
