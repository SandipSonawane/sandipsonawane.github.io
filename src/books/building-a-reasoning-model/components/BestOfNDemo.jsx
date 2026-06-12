import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// Best-of-N with an imperfect verifier. Each of N candidates is correct
// w.p. p; the verifier scores correct ones ~N(sep,1) and wrong ones
// ~N(0,1); we pick the top-scored candidate. Curves compare random pick,
// verifier pick, and the pass@N oracle (perfect selection).
const W = 380, H = 175;
const N_VALUES = [1, 2, 4, 8, 16, 32, 64];
const TRIALS = 1500;
const px = (i) => 35 + (i / (N_VALUES.length - 1)) * (W - 55);
const py = (y) => H - 28 - y * (H - 50);

const mulberry32 = (a) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const gauss = (rand) =>
  Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());

const BestOfNDemo = () => {
  const [p, setP] = useState(0.2);
  const [sep, setSep] = useState(1.5);
  const [nIdx, setNIdx] = useState(3);

  const { verifier, oracle } = useMemo(() => {
    const rand = mulberry32(987654);
    const verifier = [], oracle = [];
    for (const N of N_VALUES) {
      let vWins = 0;
      for (let t = 0; t < TRIALS; t++) {
        let bestScore = -Infinity, bestCorrect = false;
        for (let i = 0; i < N; i++) {
          const correct = rand() < p;
          const score = gauss(rand) + (correct ? sep : 0);
          if (score > bestScore) { bestScore = score; bestCorrect = correct; }
        }
        if (bestCorrect) vWins++;
      }
      verifier.push(vWins / TRIALS);
      oracle.push(1 - Math.pow(1 - p, N));
    }
    return { verifier, oracle };
  }, [p, sep]);

  const N = N_VALUES[nIdx];

  return (
    <DemoCard
      title="Best-of-N with an imperfect verifier"
      caption="The oracle curve (pass@N) is pure coverage: SOME sample is correct. What you can actually harvest depends on selection quality — drag the verifier separation down and watch the harvest fall back toward the one-sample baseline. Coverage is cheap; selection is the bottleneck."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(0)} y1={py(0)} x2={px(N_VALUES.length - 1)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(1)} stroke="currentColor" strokeOpacity="0.25" />
        {N_VALUES.map((n, i) => (
          <text key={n} x={px(i)} y={H - 12} textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.5">
            {n}
          </text>
        ))}
        <text x={W / 2} y={H - 2} textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.4">
          N candidates (log spacing)
        </text>
        <line x1={px(0)} y1={py(p)} x2={px(N_VALUES.length - 1)} y2={py(p)}
          stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d={`M ${oracle.map((y, i) => `${px(i)},${py(y).toFixed(1)}`).join(" L ")}`}
          fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 3" />
        <path d={`M ${verifier.map((y, i) => `${px(i)},${py(y).toFixed(1)}`).join(" L ")}`}
          fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        <circle cx={px(nIdx)} cy={py(verifier[nIdx])} r="5" fill="#3b82f6" />
        <text x={px(0) + 4} y={py(oracle[N_VALUES.length - 1]) + 10} fontSize="9" fill="#f59e0b" fontWeight="700">
          oracle (pass@N)
        </text>
        <text x={px(2)} y={py(verifier[2]) + 14} fontSize="9" fill="#3b82f6" fontWeight="700">
          verifier pick
        </text>
        <text x={px(N_VALUES.length - 1)} y={py(p) + 12} textAnchor="end" fontSize="9" fill="#9ca3af">
          one sample
        </text>
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2 mt-1">
        <div>
          <label className="block text-xs font-semibold mb-1">
            per-sample accuracy p = <span className="font-mono text-primary">{(p * 100).toFixed(0)}%</span>
          </label>
          <input type="range" min="0.05" max="0.8" step="0.05" value={p}
            onChange={(e) => setP(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            verifier separation = <span className="font-mono text-primary">{sep.toFixed(1)}σ</span>
          </label>
          <input type="range" min="0" max="4" step="0.25" value={sep}
            onChange={(e) => setSep(Number(e.target.value))}
            className="range range-xs range-secondary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            candidates N = <span className="font-mono text-primary">{N}</span>
          </label>
          <input type="range" min="0" max={N_VALUES.length - 1} step="1" value={nIdx}
            onChange={(e) => setNIdx(Number(e.target.value))}
            className="range range-xs range-success w-full" />
        </div>
      </div>

      <p className="mt-2 font-mono text-sm">
        verifier best-of-{N}: <span className="font-bold text-primary">{(verifier[nIdx] * 100).toFixed(1)}%</span>
        <span className="text-base-content/50"> · oracle {(oracle[nIdx] * 100).toFixed(1)}% · one sample {(p * 100).toFixed(0)}%</span>
      </p>
    </DemoCard>
  );
};

export default BestOfNDemo;
