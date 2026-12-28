import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Graphiti's bi-temporal edges: t_valid/t_invalid track when a fact was
// true in the world; a separate ingestion timestamp tracks when the
// agent learned it. Querying "as of" a date returns the fact that was
// true then, without deleting or contradicting the fact that replaced it.
const EDGES = [
  { to: "NimbleParts", t_valid: "2021-06-01", t_invalid: "2024-03-15", ingested: "2021-06-03" },
  { to: "Acme Robotics", t_valid: "2024-03-15", t_invalid: null, ingested: "2024-03-20" },
];

const CHECKPOINTS = ["2022-01-01", "2023-09-01", "2024-03-10", "2024-03-18", "2025-06-01", "2026-07-23"];

const BiTemporalEdgeDemo = () => {
  const [idx, setIdx] = useState(2);
  const asOf = CHECKPOINTS[idx];
  const active = EDGES.find((e) => e.t_valid <= asOf && (e.t_invalid === null || asOf < e.t_invalid));

  return (
    <DemoCard
      title="Query the graph as of a date"
      caption="Fact: Elena Vasquez WORKS_AT. Neither edge is deleted when the other becomes true — both stay in the graph, each with its own validity window. That's what lets the agent answer 'where did she work in 2023?' correctly, not just 'where does she work now?'"
    >
      <div className="mb-3">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Query as of</span>
          <span className="font-mono">{asOf}</span>
        </div>
        <input type="range" min="0" max={CHECKPOINTS.length - 1} step="1" value={idx} onChange={(e) => setIdx(Number(e.target.value))} className="range range-xs range-primary w-full" />
      </div>

      {EDGES.map((e, i) => {
        const isActive = e === active;
        return (
          <div key={i} className={`p-2.5 mb-2 rounded-lg border text-[12px] ${isActive ? "border-success/50 bg-success/10" : "border-base-300 bg-base-200/30 opacity-60"}`}>
            <div className="font-mono font-bold">
              Elena Vasquez —WORKS_AT→ {e.to} {isActive && <span className="text-success">✓ true as of {asOf}</span>}
            </div>
            <div className="text-base-content/60 mt-1">
              t_valid: {e.t_valid} · t_invalid: {e.t_invalid ?? "still open"} · ingested by the agent: {e.ingested}
            </div>
          </div>
        );
      })}

      <p className="text-xs text-base-content/60 mt-1">
        Notice the ingestion timestamps lag t_valid slightly — the agent learned about the
        March 15 job change on March 20, five days later. That gap is the second half of
        "bi-temporal": the graph separately tracks when something became true in the world
        and when the agent found out, which matters any time information arrives late or
        needs correcting after the fact.
      </p>
    </DemoCard>
  );
};

export default BiTemporalEdgeDemo;
