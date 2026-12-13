import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Autoscaling simulator: a day of traffic with a lunch spike, served by a
// reactive autoscaler whose replicas take a configurable cold-start time
// to come online. Headroom trades money for tail safety.
const TICKS = 48; // half-hour ticks
const CAP = 100; // requests per tick per replica

// traffic: overnight low, daytime sine, sudden spike at tick 30
const demand = Array.from({ length: TICKS }, (_, t) => {
  const day = 250 + 220 * Math.sin(((t - 12) / TICKS) * 2 * Math.PI);
  const spike = t >= 30 && t < 34 ? 320 : 0;
  return Math.max(60, Math.round(day + spike));
});

const W = 560;
const H = 180;
const px = (t) => 40 + (t / (TICKS - 1)) * (W - 60);
const py = (v, max) => H - 26 - (v / max) * (H - 44);

const AutoscaleDemo = () => {
  const [cold, setCold] = useState(2); // ticks until a new replica serves
  const [headroom, setHeadroom] = useState(20); // % spare capacity target

  // reactive autoscaler: desired = demand now × (1 + headroom) / CAP
  const replicas = [];
  const pending = []; // [readyAtTick, count]
  let live = Math.ceil((demand[0] * (1 + headroom / 100)) / CAP);
  for (let t = 0; t < TICKS; t++) {
    // commission pending capacity that has finished cold-starting
    for (const p of pending) if (p.ready === t) live += p.n;
    const desired = Math.ceil((demand[t] * (1 + headroom / 100)) / CAP);
    const inFlight = pending.filter((p) => p.ready > t).reduce((a, p) => a + p.n, 0);
    if (desired > live + inFlight) {
      pending.push({ ready: t + cold, n: desired - live - inFlight });
    } else if (desired < live) {
      live = desired; // scale-down is instant (just drain + release)
    }
    replicas.push(live);
  }

  const capacity = replicas.map((r) => r * CAP);
  const dropped = demand.reduce(
    (a, d, t) => a + Math.max(0, d - capacity[t]), 0
  );
  const total = demand.reduce((a, b) => a + b, 0);
  const util =
    (total - dropped) / capacity.reduce((a, b) => a + b, 0);
  const maxV = Math.max(...demand, ...capacity) * 1.1;

  return (
    <DemoCard
      title="Autoscaling against a spiky day"
      caption="Gray: request demand (note the lunch spike). Blue steps: fleet capacity under a reactive autoscaler. Red: requests that found no capacity — they arrived during a cold start. Longer cold starts force bigger headroom; bigger headroom is idle GPUs all day. There is no setting where both numbers are zero."
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-3">
        <div>
          <label className="block text-xs font-semibold mb-1">
            cold start ={" "}
            <span className="font-mono text-primary">{cold * 30} min</span>
          </label>
          <input type="range" min="0" max="6" step="1" value={cold}
            onChange={(e) => setCold(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">
            capacity headroom ={" "}
            <span className="font-mono text-primary">{headroom}%</span>
          </label>
          <input type="range" min="0" max="80" step="5" value={headroom}
            onChange={(e) => setHeadroom(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {[0, 200, 400, 600, 800].filter((v) => v < maxV).map((v) => (
          <g key={v}>
            <line x1="40" y1={py(v, maxV)} x2={W - 20} y2={py(v, maxV)}
              stroke="currentColor" strokeOpacity="0.08" />
            <text x="36" y={py(v, maxV) + 3} textAnchor="end" fontSize="9"
              className="fill-current" opacity="0.5">{v}</text>
          </g>
        ))}
        {/* violation areas */}
        {demand.map((d, t) =>
          d > capacity[t] ? (
            <rect key={t} x={px(t) - 4} width="8"
              y={py(d, maxV)} height={py(capacity[t], maxV) - py(d, maxV)}
              className="fill-rose-500" opacity="0.55" />
          ) : null
        )}
        <polyline
          points={demand.map((d, t) => `${px(t)},${py(d, maxV)}`).join(" ")}
          fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
        <polyline
          points={capacity.map((c, t) => `${px(t)},${py(c, maxV)}`).join(" ")}
          fill="none" strokeWidth="2.5" className="stroke-primary" />
        {[0, 12, 24, 36, 47].map((t) => (
          <text key={t} x={px(t)} y={H - 10} textAnchor="middle" fontSize="9"
            className="fill-current" opacity="0.5">
            {String(Math.floor(t / 2)).padStart(2, "0")}:00
          </text>
        ))}
      </svg>

      <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">requests dropped / queued</div>
          <div className={`font-bold text-sm ${dropped > 0 ? "text-rose-600" : "text-emerald-600"}`}>
            {((dropped / total) * 100).toFixed(1)}%
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">fleet utilization (≈ cost efficiency)</div>
          <div className={`font-bold text-sm ${util > 0.7 ? "text-emerald-600" : "text-amber-600"}`}>
            {(util * 100).toFixed(0)}%
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default AutoscaleDemo;
