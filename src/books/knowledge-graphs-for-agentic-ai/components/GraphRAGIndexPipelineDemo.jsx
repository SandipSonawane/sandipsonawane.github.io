import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The GraphRAG indexing pipeline end to end, stage by stage, with the
// scale numbers roughly as they'd land for a modest 50-document corpus.
const STAGES = [
  { title: "Source documents", body: "50 documents, ~1.2M tokens total" },
  { title: "Chunk", body: "≈600 chunks (300 tokens each, small overlap)" },
  {
    title: "Extract entity graph",
    body: "LLM extraction + gleaning per chunk (Chapter 3) → ≈2,400 raw entity mentions, ≈3,900 raw relationships",
  },
  {
    title: "Entity resolution",
    body: "Duplicate mentions merged → 940 canonical entity nodes, 2,600 edges",
    note: "This is the whole-corpus graph the rest of the pipeline builds on.",
  },
  {
    title: "Community detection (Leiden)",
    body: "Hierarchical clustering of the entity graph → Level 0: 156 communities · Level 1: 34 · Level 2: 7",
    note: "Chapter 5 covers how Leiden produces this hierarchy and why it beats the older Louvain algorithm here.",
  },
  {
    title: "Community summarization",
    body: "One LLM call per community, ≈197 calls total, each writing a report: title, summary, key entities, importance rating",
    note: "This is the expensive step — and the one LazyGraphRAG (Chapter 6) skips entirely by deferring it to query time.",
  },
  {
    title: "Index ready",
    body: "Entity graph + hierarchical community summaries, ready to serve Local search, Global search, or DRIFT search",
  },
];

const GraphRAGIndexPipelineDemo = () => {
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="The GraphRAG indexing pipeline"
      caption="Everything through 'community summarization' happens once, offline, before a single user question is asked. That upfront cost is exactly what buys Global search the ability to answer thematic questions in Chapter 1's demo from a precomputed map."
    >
      {STAGES.slice(0, shown).map((s, i) => (
        <div key={i} className="flex gap-2.5 mb-2">
          <div className="flex flex-col items-center">
            <div className="w-5 h-5 rounded-full bg-primary text-primary-content text-[10px] font-bold flex items-center justify-center flex-shrink-0">
              {i + 1}
            </div>
            {i < shown - 1 && <div className="w-px flex-1 bg-base-300 my-0.5" />}
          </div>
          <div className="pb-1">
            <div className="font-bold text-sm">{s.title}</div>
            <div className="text-xs font-mono text-base-content/70">{s.body}</div>
            {s.note && <div className="text-[11px] text-base-content/50 mt-0.5">{s.note}</div>}
          </div>
        </div>
      ))}

      <div className="flex items-center gap-3 mt-1">
        <button
          onClick={() => setShown(Math.min(STAGES.length, shown + 1))}
          disabled={shown >= STAGES.length}
          className="btn btn-xs btn-primary"
        >
          Next stage
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
          Reset
        </button>
        <span className="text-xs text-base-content/50">
          stage {shown}/{STAGES.length}
        </span>
      </div>
    </DemoCard>
  );
};

export default GraphRAGIndexPipelineDemo;
