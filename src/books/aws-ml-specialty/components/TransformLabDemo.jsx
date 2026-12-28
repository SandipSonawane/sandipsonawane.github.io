import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A right-skewed income feature rendered as an SVG histogram; apply
// transforms and watch the shape change.
const RAW = [
  12, 15, 18, 20, 22, 24, 25, 27, 28, 30, 31, 33, 35, 36, 38, 40, 42, 45, 48,
  52, 55, 60, 66, 72, 80, 90, 105, 125, 160, 240,
];

const TRANSFORMS = [
  {
    key: "none",
    label: "Raw",
    fn: (x) => x,
    note: "Classic right skew: most values cluster low, a long tail stretches right. Mean (52) sits well above median (36.5) — the skew detector.",
  },
  {
    key: "log",
    label: "Log transform",
    fn: (x) => Math.log(x),
    note: "log(x) compresses the tail; the shape is now roughly symmetric. This is the exam's answer for skewed positive features feeding linear models.",
  },
  {
    key: "minmax",
    label: "Min-max [0,1]",
    fn: (x) => (x - 12) / (240 - 12),
    note: "Rescaled to [0,1] — but the shape is unchanged: still skewed, and the single 240 outlier squashes everything else into the bottom fifth of the range.",
  },
  {
    key: "zscore",
    label: "Standardize (z)",
    fn: (x) => (x - 52.5) / 46.5,
    note: "Mean 0, std 1 — the robust default before KNN, K-Means, or neural nets. Like min-max, it rescales but does not fix skew; combine with log if shape matters.",
  },
];

const TransformLabDemo = () => {
  const [tk, setTk] = useState("none");
  const t = TRANSFORMS.find((x) => x.key === tk);

  const vals = RAW.map(t.fn);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const BINS = 12;
  const counts = new Array(BINS).fill(0);
  vals.forEach((v) => {
    const b = Math.min(BINS - 1, Math.floor(((v - lo) / (hi - lo || 1)) * BINS));
    counts[b] += 1;
  });
  const maxC = Math.max(...counts);

  const W = 420;
  const H = 120;
  const bw = W / BINS;

  return (
    <DemoCard
      title="Transform a skewed feature"
      caption="Thirty incomes ($k) with a long right tail. Note the punchline: scaling changes the axis, the log transform changes the shape."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {TRANSFORMS.map((x) => (
          <button
            key={x.key}
            onClick={() => setTk(x.key)}
            className={`btn btn-xs ${tk === x.key ? "btn-primary" : "btn-ghost border border-base-300"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H + 20}`}
        className="w-full mb-3"
        role="img"
        aria-label="Histogram of the transformed feature"
      >
        {counts.map((c, i) => {
          const h = (c / maxC) * H;
          return (
            <rect
              key={i}
              x={i * bw + 2}
              y={H - h}
              width={bw - 4}
              height={h}
              rx="2"
              className="fill-primary/70"
            />
          );
        })}
        <line x1="0" y1={H} x2={W} y2={H} className="stroke-base-content/30" strokeWidth="1" />
        <text x="4" y={H + 14} className="fill-current text-[10px] opacity-60">
          {lo.toFixed(1)}
        </text>
        <text x={W - 4} y={H + 14} textAnchor="end" className="fill-current text-[10px] opacity-60">
          {hi.toFixed(1)}
        </text>
      </svg>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 text-xs text-base-content/80">
        {t.note}
      </div>
    </DemoCard>
  );
};

export default TransformLabDemo;
