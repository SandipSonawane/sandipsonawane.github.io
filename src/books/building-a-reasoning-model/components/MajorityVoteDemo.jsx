import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// Self-consistency by Monte Carlo: each sample is correct w.p. p, else
// lands uniformly on one of m distinct wrong answers. Majority vote wins
// when the correct answer's plurality beats every distractor's.
const W = 380, H = 170;
const N_VALUES = [1, 3, 5, 7, 9, 11, 15, 21, 27, 33, 41];
const TRIALS = 1200;
const px = (i) => 35 + (i / (N_VALUES.length - 1)) * (W - 55);
const py = (y) => H - 28 - y * (H - 50);

const simulate = (p, m, N, rand) => {
  let wins = 0;
  for (let t = 0; t < TRIALS; t++) {
    const counts = new Array(m + 1).fill(0); // 0 = correct, 1..m wrong
    for (let s = 0; s < N; s++) {
      if (rand() < p) counts[0]++;
      else counts[1 + Math.floor(rand() * m)]++;
    }
    const best = Math.max(...counts);
    const winners = counts
      .map((c, i) => (c === best ? i : -1))
      .filter((i) => i >= 0);
    const winner = winners[Math.floor(rand() * winners.length)];
    if (winner === 0) wins++;
  }
  return wins / TRIALS;
};

// deterministic PRNG so slider positions always show the same curve
const mulberry32 = (a) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const MajorityVoteDemo = () => {
  const [p, setP] = useState(0.4);
  const [m, setM] = useState(8);
  const [nIdx, setNIdx] = useState(4);

  const curve = useMemo(() => {
    const rand = mulberry32(1234567);
    return N_VALUES.map((N) => simulate(p, m, N, rand));
  }, [p, m]);

  const N = N_VALUES[nIdx];
  const acc = curve[nIdx];

  return (
    <DemoCard
      title="Self-consistency: the majority-vote simulator"
      caption="Wrong chains scatter across many different wrong answers; correct chains all land on the same one. That asymmetry is the whole trick — even a 40%-accurate sampler can clear 70% with enough votes. Shrink the number of distinct wrong answers and watch voting weaken: distractors start winning pluralities."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto">
        <line x1={px(0)} y1={py(0)} x2={px(N_VALUES.length - 1)} y2={py(0)} stroke="currentColor" strokeOpacity="0.25" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(1)} stroke="currentColor" strokeOpacity="0.25" />
        {[0, 2, 5, 7, 10].map((i) => (
          <text key={i} x={px(i)} y={H - 12} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.5">
            N={N_VALUES[i]}
          </text>
        ))}
        {[0.5, 1].map((y) => (
          <line key={y} x1={px(0)} y1={py(y)} x2={px(N_VALUES.length - 1)} y2={py(y)} stroke="currentColor" strokeOpacity="0.08" />
        ))}
        <text x="6" y="14" fontSize="9" fill="currentColor" opacity="0.5">accuracy</text>
        {/* single-sample baseline */}
        <line x1={px(0)} y1={py(p)} x2={px(N_VALUES.length - 1)} y2={py(p)}
          stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={px(N_VALUES.length - 1)} y={py(p) - 5} textAnchor="end" fontSize="9" fill="#9ca3af">
          one sample
        </text>
        <path
          d={`M ${curve.map((y, i) => `${px(i).toFixed(1)},${py(y).toFixed(1)}`).join(" L ")}`}
          fill="none" stroke="#3b82f6" strokeWidth="2.5"
        />
        <circle cx={px(nIdx)} cy={py(acc)} r="6" fill="#10b981" />
        <text x={px(nIdx)} y={py(acc) - 10} textAnchor="middle" fontSize="10" fill="#10b981" fontWeight="700">
          {(acc * 100).toFixed(0)}%
        </text>
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2 mt-1">
        <div>
          <label className="block text-xs font-semibold mb-1">
            per-sample accuracy p = <span className="font-mono text-primary">{(p * 100).toFixed(0)}%</span>
          </label>
          <input type="range" min="0.05" max="0.9" step="0.05" value={p}
            onChange={(e) => setP(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            distinct wrong answers m = <span className="font-mono text-primary">{m}</span>
          </label>
          <input type="range" min="1" max="20" step="1" value={m}
            onChange={(e) => setM(Number(e.target.value))}
            className="range range-xs range-error w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            samples N = <span className="font-mono text-primary">{N}</span>
          </label>
          <input type="range" min="0" max={N_VALUES.length - 1} step="1" value={nIdx}
            onChange={(e) => setNIdx(Number(e.target.value))}
            className="range range-xs range-success w-full" />
        </div>
      </div>

      <p className="mt-2 font-mono text-sm">
        vote of {N}: <span className="font-bold text-primary">{(acc * 100).toFixed(1)}%</span>
        <span className="text-base-content/50"> vs one sample {(p * 100).toFixed(0)}% · cost ×{N}</span>
      </p>
    </DemoCard>
  );
};

export default MajorityVoteDemo;
