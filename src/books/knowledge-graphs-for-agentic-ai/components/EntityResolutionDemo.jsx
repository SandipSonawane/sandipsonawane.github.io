import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Entity resolution as a threshold problem: slide it and watch both kinds
// of mistake appear — missed merges (fragmentation) and wrong merges
// (conflation) — because no single threshold gets every pair right.
const PAIRS = [
  { a: "Dr. Jane Smith", b: "Jane Smith, MD", sim: 0.93, sameEntity: true },
  { a: "Jane Smith", b: "J. Smith", sim: 0.84, sameEntity: true },
  { a: "Acme Robotics", b: "Acme Robotics Inc.", sim: 0.95, sameEntity: true },
  { a: "Jane Smith", b: "Jane Smyth", sim: 0.80, sameEntity: false },
  { a: "Acme Robotics", b: "Acme Robotics Europe", sim: 0.86, sameEntity: false },
];

const EntityResolutionDemo = () => {
  const [threshold, setThreshold] = useState(0.82);

  const results = PAIRS.map((p) => {
    const wouldMerge = p.sim >= threshold;
    const correct = wouldMerge === p.sameEntity;
    return { ...p, wouldMerge, correct };
  });
  const mistakes = results.filter((r) => !r.correct).length;

  return (
    <DemoCard
      title="Merge, or don't?"
      caption="Real pipelines add more than string similarity — shared properties, co-occurring context, sometimes an LLM verification pass — but the fundamental tension is the same at every threshold: too low fragments one person into three nodes, too high conflates two different people into one."
    >
      <div className="mb-3">
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span>Merge threshold (cosine similarity of name + context embedding)</span>
          <span className="font-mono">{threshold.toFixed(2)}</span>
        </div>
        <input
          type="range" min="0.75" max="1.0" step="0.01"
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="range range-xs range-primary w-full"
        />
      </div>

      {results.map((r, i) => (
        <div
          key={i}
          className={`flex items-center justify-between p-2 mb-1.5 rounded-lg border text-[12px] ${
            r.correct
              ? "border-success/40 bg-success/5"
              : "border-error/50 bg-error/10"
          }`}
        >
          <div className="font-mono">
            "{r.a}" ↔ "{r.b}" <span className="text-base-content/40">sim={r.sim.toFixed(2)}</span>
          </div>
          <div className="text-right">
            <div className="font-bold">{r.wouldMerge ? "merge" : "keep separate"}</div>
            <div className="text-[10px] text-base-content/50">
              {r.correct
                ? "✓ correct"
                : r.wouldMerge
                ? "✗ false merge — different entities"
                : "✗ missed merge — same entity"}
            </div>
          </div>
        </div>
      ))}

      <div className="text-sm font-bold mt-2">
        {mistakes}/{PAIRS.length} pairs wrong at this threshold
        <span className="font-normal text-xs text-base-content/50">
          {" "}
          — no setting gets all five right; the "same entity" pair at 0.84
          and the "different entity" pair at 0.86 straddle every threshold.
        </span>
      </div>
    </DemoCard>
  );
};

export default EntityResolutionDemo;
