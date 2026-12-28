import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Benchmark accuracy is a binomial estimate: with n questions, the 95% CI
// is ±1.96·√(p(1−p)/n). Small sets like AIME (30 questions) make small
// model gaps statistically invisible.
const BENCHMARKS = [
  { name: "AIME", n: 30 },
  { name: "GPQA Diamond", n: 198 },
  { name: "MATH-500", n: 500 },
  { name: "GSM8K", n: 1319 },
];

// standard normal CDF (Abramowitz–Stegun)
const phi = (x) => {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989423 * Math.exp((-x * x) / 2);
  let pr = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return x > 0 ? 1 - pr : pr;
};

const BenchmarkVarianceDemo = () => {
  const [pA, setPA] = useState(0.6);
  const [gap, setGap] = useState(0.03);

  const pB = Math.min(0.99, pA + gap);

  const rows = BENCHMARKS.map((b) => {
    const se = (p) => Math.sqrt((p * (1 - p)) / b.n);
    const ci = 1.96 * se(pA);
    const seDiff = Math.sqrt(se(pA) ** 2 + se(pB) ** 2);
    const flip = phi((0 - gap) / seDiff); // P(measured A ≥ measured B)
    return { ...b, ci, flip };
  });

  return (
    <DemoCard
      title="How many questions does your benchmark have?"
      caption="Model B is truly better than model A by the gap you set — but a single eval run only sees a binomial sample. On a 30-question benchmark, a 3-point real improvement produces the WRONG ranking in roughly a third of runs. This is why serious reasoning evals report averages over many seeds (e.g. 64 runs of AIME) and why single-run leaderboard jumps deserve suspicion."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-4">
        <div>
          <label className="block text-xs font-semibold mb-1">
            model A true accuracy = <span className="font-mono text-primary">{(pA * 100).toFixed(0)}%</span>
          </label>
          <input type="range" min="0.1" max="0.9" step="0.05" value={pA}
            onChange={(e) => setPA(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            model B's real edge = <span className="font-mono text-primary">+{(gap * 100).toFixed(0)} pts</span>
          </label>
          <input type="range" min="0.01" max="0.10" step="0.01" value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="range range-xs range-success w-full" />
        </div>
      </div>

      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-2">
            <span className="w-28 shrink-0 text-xs font-semibold">
              {r.name}
              <span className="block text-[10px] font-normal text-base-content/50">{r.n} questions</span>
            </span>
            {/* CI band */}
            <div className="flex-1 relative h-5 bg-base-200 rounded">
              <div className="absolute top-0 h-full rounded bg-primary/25"
                style={{
                  left: `${Math.max(0, (pA - r.ci) * 100)}%`,
                  width: `${Math.min(100, 2 * r.ci * 100)}%`,
                }} />
              <div className="absolute top-0 h-full w-0.5 bg-primary" style={{ left: `${pA * 100}%` }} />
              <div className="absolute top-0 h-full w-0.5 bg-success" style={{ left: `${pB * 100}%` }} />
            </div>
            <span className="w-16 font-mono text-[11px] text-base-content/60 shrink-0">
              ±{(r.ci * 100).toFixed(1)} pts
            </span>
            <span className={`w-24 font-mono text-[11px] font-bold shrink-0 text-right ${
              r.flip > 0.2 ? "text-error" : r.flip > 0.05 ? "text-warning" : "text-success"
            }`}>
              {(r.flip * 100).toFixed(0)}% flip risk
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-base-content/60 m-0">
        Blue band: 95% confidence interval around model A's measured score. Blue line: A's true
        accuracy; green line: B's. "Flip risk" = probability a single run ranks A above B.
      </p>
    </DemoCard>
  );
};

export default BenchmarkVarianceDemo;
