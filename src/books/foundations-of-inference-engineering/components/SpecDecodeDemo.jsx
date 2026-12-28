import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// Speculative decoding economics: acceptance rate α, draft length k, and
// relative draft cost c determine expected tokens per target pass and the
// end-to-end speedup. Shows a simulated stream plus the speedup curve in k.
const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// E[tokens per verification] for chain drafts: (1 - α^(k+1)) / (1 - α)
const expTokens = (a, k) => (a === 1 ? k + 1 : (1 - a ** (k + 1)) / (1 - a));
// speedup vs plain decode: tokens gained per wall-clock of (k drafts + 1 verify)
const speedup = (a, k, c) => expTokens(a, k) / (1 + k * c);

const W = 540;
const H = 150;

const SpecDecodeDemo = () => {
  const [alpha, setAlpha] = useState(0.7);
  const [k, setK] = useState(4);
  const [c, setC] = useState(0.08);
  const [seed, setSeed] = useState(1);

  const rounds = useMemo(() => {
    const rand = mulberry32(seed * 1000 + k);
    return Array.from({ length: 5 }, () => {
      const toks = [];
      let alive = true;
      for (let i = 0; i < k; i++) {
        const ok = alive && rand() < alpha;
        toks.push(ok ? "accept" : alive ? "reject" : "dead");
        if (!ok) alive = false;
      }
      return { toks, bonus: true }; // verify always yields one more token
    });
  }, [alpha, k, seed]);

  const E = expTokens(alpha, k);
  const S = speedup(alpha, k, c);
  const bestK = useMemo(() => {
    let bk = 1, bs = 0;
    for (let kk = 1; kk <= 16; kk++) {
      const s = speedup(alpha, kk, c);
      if (s > bs) { bs = s; bk = kk; }
    }
    return bk;
  }, [alpha, c]);

  const curve = Array.from({ length: 16 }, (_, i) => {
    const kk = i + 1;
    return { kk, s: speedup(alpha, kk, c) };
  });
  const maxS = Math.max(3, ...curve.map((p) => p.s));
  const px = (kk) => 40 + ((kk - 1) / 15) * (W - 60);
  const py = (s) => H - 24 - (s / maxS) * (H - 40);

  return (
    <DemoCard
      title="The speculation calculator"
      caption="Five simulated draft-verify rounds: green drafts are accepted, the first red one kills the rest (gray), and the verifier always contributes one token of its own (blue). The curve shows speedup vs draft length — past the optimum, extra drafts mostly die and their cost is pure overhead."
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-3 mb-4">
        <div>
          <label className="block text-xs font-semibold mb-1">
            acceptance rate α ={" "}
            <span className="font-mono text-primary">{alpha.toFixed(2)}</span>
          </label>
          <input type="range" min="0.3" max="0.95" step="0.05" value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            draft length k = <span className="font-mono text-primary">{k}</span>
          </label>
          <input type="range" min="1" max="16" step="1" value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            draft cost c ={" "}
            <span className="font-mono text-primary">{(c * 100).toFixed(0)}%</span>{" "}
            of target step
          </label>
          <input type="range" min="0.01" max="0.5" step="0.01" value={c}
            onChange={(e) => setC(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      </div>

      <div className="space-y-1.5 mb-3">
        {rounds.map((r, i) => (
          <div key={i} className="flex items-center gap-1">
            <span className="text-[9px] font-mono text-base-content/40 w-12">
              round {i + 1}
            </span>
            {r.toks.map((t, j) => (
              <div key={j}
                className={`h-4 flex-1 max-w-8 rounded ${
                  t === "accept" ? "bg-emerald-500/80"
                  : t === "reject" ? "bg-rose-500/80"
                  : "bg-base-300"
                }`} />
            ))}
            <div className="h-4 flex-1 max-w-8 rounded bg-primary/80" />
            <span className="text-[9px] font-mono text-base-content/50 w-10 text-right">
              +{r.toks.filter((t) => t === "accept").length + 1}
            </span>
          </div>
        ))}
        <button onClick={() => setSeed((s) => s + 1)}
          className="text-[10px] font-bold text-primary hover:underline">
          ⟳ re-roll
        </button>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        <line x1="40" y1={H - 24} x2={W - 20} y2={H - 24}
          stroke="currentColor" strokeOpacity="0.25" />
        <line x1="40" y1={py(1)} x2={W - 20} y2={py(1)}
          stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" />
        <text x={W - 22} y={py(1) - 4} textAnchor="end" fontSize="9"
          className="fill-current" opacity="0.5">1× (no speculation)</text>
        <polyline
          points={curve.map((p) => `${px(p.kk)},${py(p.s)}`).join(" ")}
          fill="none" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        <circle cx={px(k)} cy={py(S)} r="6" className="fill-primary" />
        <circle cx={px(bestK)} cy={py(speedup(alpha, bestK, c))} r="3"
          className="fill-emerald-500" />
        {[1, 4, 8, 12, 16].map((kk) => (
          <text key={kk} x={px(kk)} y={H - 10} textAnchor="middle" fontSize="9"
            className="fill-current" opacity="0.5">{kk}</text>
        ))}
        <text x={(W + 20) / 2} y={H} textAnchor="middle" fontSize="10"
          className="fill-current" opacity="0.6">draft length k</text>
      </svg>

      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">E[tokens / verify]</div>
          <div className="text-primary font-bold text-sm">{E.toFixed(2)}</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">speedup</div>
          <div className={`font-bold text-sm ${S >= 1 ? "text-emerald-600" : "text-rose-600"}`}>
            {S.toFixed(2)}×
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">optimal k (green dot)</div>
          <div className="font-bold text-sm">{bestK}</div>
        </div>
      </div>
    </DemoCard>
  );
};

export default SpecDecodeDemo;
