import React, { useMemo, useState } from "react";
import DemoCard from "./DemoCard";

// Static vs continuous batching, drawn as a GPU timeline. Each row is a
// batch slot; colored cells are decode steps for a request, gray cells are
// wasted capacity. Static batching waits for the longest request before
// admitting anyone new; continuous batching backfills freed slots.
const SLOTS = 6;
const STEPS = 36;

const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const COLORS = [
  "bg-primary/70",
  "bg-amber-500/70",
  "bg-emerald-500/70",
  "bg-rose-500/70",
  "bg-violet-500/70",
  "bg-cyan-500/70",
  "bg-orange-500/70",
  "bg-lime-500/70",
];

// Generate request lengths, then lay them out under both policies.
const simulate = (seed) => {
  const rand = mulberry32(seed);
  const lengths = Array.from({ length: 40 }, () => 3 + Math.floor(rand() * 14));

  // static: admit SLOTS requests, run until the longest finishes, repeat
  const staticGrid = Array.from({ length: SLOTS }, () => new Array(STEPS).fill(-1));
  let t = 0;
  let idx = 0;
  while (t < STEPS) {
    const batch = lengths.slice(idx, idx + SLOTS);
    const wave = Math.max(...batch);
    batch.forEach((len, s) => {
      for (let i = 0; i < len && t + i < STEPS; i++) staticGrid[s][t + i] = idx + s;
    });
    idx += SLOTS;
    t += wave;
  }

  // continuous: each slot pulls the next request the moment it frees
  const contGrid = Array.from({ length: SLOTS }, () => new Array(STEPS).fill(-1));
  const free = new Array(SLOTS).fill(0);
  let ci = 0;
  while (true) {
    const s = free.indexOf(Math.min(...free));
    if (free[s] >= STEPS || ci >= lengths.length) break;
    for (let i = 0; i < lengths[ci] && free[s] + i < STEPS; i++)
      contGrid[s][free[s] + i] = ci;
    free[s] += lengths[ci];
    ci++;
  }

  const util = (g) => {
    const busy = g.flat().filter((c) => c >= 0).length;
    return (busy / (SLOTS * STEPS)) * 100;
  };
  const done = (g) => new Set(g.flat().filter((c) => c >= 0)).size;

  return {
    staticGrid,
    contGrid,
    uStatic: util(staticGrid),
    uCont: util(contGrid),
    dStatic: done(staticGrid),
    dCont: done(contGrid),
  };
};

const Grid = ({ grid, label, util, done }) => (
  <div>
    <div className="flex justify-between items-baseline mb-1">
      <span className="text-xs font-bold">{label}</span>
      <span className="font-mono text-[10px] text-base-content/60">
        utilization {util.toFixed(0)}% · {done} requests touched
      </span>
    </div>
    <div className="space-y-px">
      {grid.map((row, r) => (
        <div key={r} className="flex gap-px">
          {row.map((c, i) => (
            <div
              key={i}
              className={`flex-1 h-3 rounded-[2px] ${
                c < 0 ? "bg-base-200" : COLORS[c % COLORS.length]
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  </div>
);

const ContinuousBatchingDemo = () => {
  const [seed, setSeed] = useState(7);
  const sim = useMemo(() => simulate(seed), [seed]);

  return (
    <DemoCard
      title="Static vs continuous batching"
      caption="Time runs left to right; each row is one batch slot; gray is a slot doing nothing. Static batching drains every wave to its longest request before admitting new work. Continuous batching backfills the instant a slot frees — same hardware, same requests, ~1.5-2× the useful work."
    >
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setSeed((s) => s + 1)}
          className="px-4 py-1.5 rounded-full text-xs font-bold bg-primary text-primary-content"
        >
          ⟳ new traffic
        </button>
        <span className="font-mono text-xs text-base-content/70">
          continuous wins by{" "}
          <span className="text-emerald-600 font-bold">
            {(sim.uCont - sim.uStatic).toFixed(0)} pts
          </span>{" "}
          of utilization
        </span>
      </div>
      <div className="space-y-4">
        <Grid grid={sim.staticGrid} label="Static batching" util={sim.uStatic} done={sim.dStatic} />
        <Grid grid={sim.contGrid} label="Continuous batching" util={sim.uCont} done={sim.dCont} />
      </div>
    </DemoCard>
  );
};

export default ContinuousBatchingDemo;
