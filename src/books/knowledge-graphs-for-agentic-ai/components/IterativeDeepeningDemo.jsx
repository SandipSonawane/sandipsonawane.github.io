import React, { useState } from "react";
import DemoCard from "./DemoCard";

// LazyGraphRAG's query-time process, conceptually: no pre-written
// community summaries to map over, so relevance ranking and expansion
// both happen after the question arrives.
const STEPS = [
  {
    title: "Question arrives",
    body: '"What are the recurring root causes across all our postmortems?"',
  },
  {
    title: "No summaries exist yet",
    body: "Unlike full GraphRAG (Chapter 4), no community has been pre-summarized. LazyGraphRAG works from the entity graph's structure and the raw source text directly.",
  },
  {
    title: "Best-first: rank and expand the likeliest branches",
    body: "Score every community by a cheap relevance heuristic against the question, then expand the top-ranked ones first — pulling their actual source text and extracting claims on demand.",
    note: "This is where most of the useful signal comes from, fast — but a purely best-first search can get stuck exploiting one promising branch and miss another.",
  },
  {
    title: "Breadth-first: sample the branches ranked lower",
    body: "Periodically also expand a slice of lower-ranked communities, so one that scored poorly on the cheap heuristic — but is actually relevant — doesn't get silently dropped.",
    note: "This is the second half of \"iterative deepening\": alternating a greedy pass with a broad safety-net pass.",
  },
  {
    title: "Deepen and repeat until the budget runs out",
    body: "Go one level deeper into the most promising branches, re-rank, repeat — until a token or time budget is exhausted.",
  },
  {
    title: "Assemble the answer",
    body: "Claims gathered from every expanded branch are combined into one response — comparable quality to a full Global search map-reduce, without ever pre-summarizing a single community.",
  },
];

const IterativeDeepeningDemo = () => {
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="Iterative deepening, query time only"
      caption="Full GraphRAG does the expensive work once, up front, for every community whether it's ever queried or not. LazyGraphRAG does a smaller amount of work, but only for the branches a given question actually needs — repeated on every query instead of paid once."
    >
      {STEPS.slice(0, shown).map((s, i) => (
        <div key={i} className="p-2.5 mb-2 rounded-lg border border-base-300 bg-base-200/40 text-sm">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">{s.title}</div>
          <div className="text-[12.5px]">{s.body}</div>
          {s.note && <div className="text-xs text-base-content/60 mt-1">{s.note}</div>}
        </div>
      ))}
      <div className="flex items-center gap-3 mt-2">
        <button onClick={() => setShown(Math.min(STEPS.length, shown + 1))} disabled={shown >= STEPS.length} className="btn btn-xs btn-primary">
          Next step
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">Reset</button>
        <span className="text-xs text-base-content/50">step {shown}/{STEPS.length}</span>
      </div>
    </DemoCard>
  );
};

export default IterativeDeepeningDemo;
