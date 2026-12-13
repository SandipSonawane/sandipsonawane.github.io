import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The Text2Cypher pattern: schema retrieval narrows an enormous graph
// schema down to what's relevant, few-shot examples steer the LLM, and
// the generated query is only as good as both of those inputs.
const STEPS = [
  { title: "Question", body: '"Who leads the team that owns orders-db?"' },
  {
    title: "Schema retrieval",
    body: "Vector search over the graph's schema descriptions (not the data) narrows a large schema down to what's relevant: Person, Team, Database, LEADS, OWNS.",
    note: "This step exists because a real graph's full schema — hundreds of node and edge types — won't fit in a prompt, and most of it is irrelevant to any given question.",
  },
  {
    title: "Few-shot prompting",
    body: "2–3 example (question → Cypher) pairs retrieved for similar prior questions are added to the prompt, steering the model toward this graph's actual query conventions.",
  },
  {
    title: "Generated Cypher",
    body: 'MATCH (p:Person)-[:LEADS]->(t:Team)-[:OWNS]->(d:Database {name: "orders-db"})\nRETURN p.name',
  },
  {
    title: "Execute against the graph",
    body: 'Result: p.name = "Elena Vasquez"',
  },
  {
    title: "Answer",
    body: '"Elena Vasquez leads the Payments team, which owns orders-db."',
    note: "The raw query result gets one more LLM pass to read back naturally — the same shape as every other search mode in this book.",
  },
];

const Text2CypherDemo = () => {
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="Text2Cypher, end to end"
      caption="Text2Cypher's accuracy lives or dies on the schema-retrieval step. Skip it and hand the model your full schema (or none of it) and query accuracy drops fast — this is the same 'what context does the model actually need' problem from context engineering, applied to a database schema instead of a codebase."
    >
      {STEPS.slice(0, shown).map((s, i) => (
        <div key={i} className="p-2.5 mb-2 rounded-lg border border-base-300 bg-base-200/40 text-sm">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">{s.title}</div>
          <div className="text-[12.5px] font-mono whitespace-pre-line">{s.body}</div>
          {s.note && <div className="text-xs text-base-content/60 mt-1 font-sans">{s.note}</div>}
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

export default Text2CypherDemo;
