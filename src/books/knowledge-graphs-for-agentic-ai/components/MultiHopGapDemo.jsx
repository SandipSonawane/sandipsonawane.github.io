import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A 2-hop question: the answer entity shares zero vocabulary with the
// query. Vector search stops at hop 1 because nothing tells it to keep
// looking; graph traversal keeps going because it follows edges, not words.
const STEPS = [
  {
    lane: "both",
    text: 'Query: "Which region hosts the database that the payments-service outage on Nov 2 depended on?"',
    note: "Both approaches start the same way: embed the query, or land on the entity it names.",
  },
  {
    lane: "both",
    text: 'Hit: "POSTMORTEM-0198 — payments-service outage, Nov 2 2025, root cause traced to orders-db connection pool exhaustion."',
    note: "Strong lexical and semantic overlap with the query — both methods find this chunk immediately.",
  },
  {
    lane: "vector",
    text: "Vector search stops here. Nothing in the query embedding says \"now go look up orders-db's region\" — that's a second, unrelated-looking search the retriever was never told to make.",
    note: "Result: an answer about outages, no region. The model either guesses or admits it doesn't know.",
    dead: true,
  },
  {
    lane: "graph",
    text: "Graph traversal doesn't stop: the \"payments-service outage\" node has an edge DEPENDS_ON → \"orders-db\".",
    note: "This is a structural hop, not a similarity search — it costs one edge lookup, not a second query.",
  },
  {
    lane: "graph",
    text: '"orders-db" has an edge HOSTED_IN → "us-east-2". Chunk: "orders-db provisioned in us-east-2, migrated from us-west-1 in March."',
    note: "This chunk shares almost no words with the original query — \"us-east-2\" would never surface from a vector search over it.",
  },
  {
    lane: "graph",
    text: "Answer: us-east-2 — reached in two edge hops from the entity the query actually named.",
    note: "The graph didn't need to be smarter about language. It just kept a connection vector search throws away at chunking time.",
    win: true,
  },
];

const MultiHopGapDemo = () => {
  const [shown, setShown] = useState(1);
  const visible = STEPS.slice(0, shown);

  return (
    <DemoCard
      title="The hop vector search misses"
      caption="This is the general shape of a multi-hop failure: the final answer is textually unrelated to the question. A graph reaches it by walking edges; a pure retriever has no mechanism to even try."
    >
      {visible.map((s, i) => (
        <div
          key={i}
          className={`p-2.5 mb-2 rounded-lg border text-sm ${
            s.dead
              ? "border-error/50 bg-error/10"
              : s.win
              ? "border-success/50 bg-success/10"
              : s.lane === "graph"
              ? "border-info/50 bg-info/10"
              : "border-base-300 bg-base-200/40"
          }`}
        >
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
            {s.lane === "both" ? "shared start" : s.lane === "vector" ? "vector search" : "graph traversal"}
          </div>
          <div className="text-[13px]">{s.text}</div>
          <div className="text-xs text-base-content/60 mt-1">{s.note}</div>
        </div>
      ))}

      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={() => setShown(Math.min(STEPS.length, shown + 1))}
          disabled={shown >= STEPS.length}
          className="btn btn-xs btn-primary"
        >
          Next hop
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
          Reset
        </button>
        <span className="text-xs text-base-content/50">
          step {shown}/{STEPS.length}
        </span>
      </div>
    </DemoCard>
  );
};

export default MultiHopGapDemo;
