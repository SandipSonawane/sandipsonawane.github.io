import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// Latency percentile explorer: a synthetic log-normal-ish latency
// distribution with a tail-heaviness slider. Shows why p50 looks great
// while p99 is what users complain about.
const N = 2000;

// Deterministic pseudo-random samples so the histogram is stable.
const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const PercentileDemo = () => {
  const [tail, setTail] = useState(0.45); // sigma of the log-normal
  const [base, setBase] = useState(400); // median latency, ms

  const { bars, p50, p95, p99, mean, max } = useMemo(() => {
    const rand = mulberry32(42);
    const samples = [];
    for (let i = 0; i < N; i++) {
      // Box-Muller from two uniforms
      const u1 = Math.max(rand(), 1e-9);
      const u2 = rand();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      samples.push(base * Math.exp(tail * z));
    }
    samples.sort((a, b) => a - b);
    const q = (p) => samples[Math.floor((p / 100) * (N - 1))];
    const mx = q(99.8);
    const bins = new Array(40).fill(0);
    samples.forEach((s) => {
      const b = Math.min(39, Math.floor((s / mx) * 40));
      bins[b]++;
    });
    const peak = Math.max(...bins);
    return {
      bars: bins.map((c) => c / peak),
      p50: q(50),
      p95: q(95),
      p99: q(99),
      mean: samples.reduce((a, b) => a + b, 0) / N,
      max: mx,
    };
  }, [tail, base]);

  const markers = [
    { label: "p50", v: p50, cls: "text-emerald-600" },
    { label: "p95", v: p95, cls: "text-amber-600" },
    { label: "p99", v: p99, cls: "text-rose-600" },
  ];

  return (
    <DemoCard
      title="Latency percentile explorer"
      caption="Crank the tail slider and watch p50 barely move while p99 explodes. A dashboard showing average latency would hide this entirely — and 1 in 100 requests is many users per minute at production traffic."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-4">
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            median latency ={" "}
            <span className="font-mono text-primary">{base} ms</span>
          </label>
          <input
            type="range"
            min="100"
            max="1000"
            step="50"
            value={base}
            onChange={(e) => setBase(Number(e.target.value))}
            className="range range-xs range-primary w-full"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            tail heaviness ={" "}
            <span className="font-mono text-primary">{tail.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.1"
            max="1.2"
            step="0.05"
            value={tail}
            onChange={(e) => setTail(Number(e.target.value))}
            className="range range-xs range-primary w-full"
          />
        </div>
      </div>

      <div className="relative h-32 flex items-end gap-px">
        {bars.map((h, i) => {
          const x = ((i + 0.5) / 40) * max;
          const color =
            x >= p99
              ? "bg-rose-500/70"
              : x >= p95
              ? "bg-amber-500/70"
              : "bg-primary/60";
          return (
            <div
              key={i}
              className={`flex-1 rounded-t ${color}`}
              style={{ height: `${Math.max(2, h * 100)}%` }}
            />
          );
        })}
        {markers.map((m) => (
          <div
            key={m.label}
            className="absolute top-0 bottom-0 border-l border-dashed border-base-content/40"
            style={{ left: `${Math.min(99, (m.v / max) * 100)}%` }}
          >
            <span className={`absolute -top-1 left-1 text-[10px] font-bold ${m.cls}`}>
              {m.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">mean</div>
          <div className="font-bold text-sm">{mean.toFixed(0)} ms</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-emerald-600">p50</div>
          <div className="font-bold text-sm">{p50.toFixed(0)} ms</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-amber-600">p95</div>
          <div className="font-bold text-sm">{p95.toFixed(0)} ms</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-rose-600">p99</div>
          <div className="font-bold text-sm">{p99.toFixed(0)} ms</div>
        </div>
      </div>
    </DemoCard>
  );
};

export default PercentileDemo;
