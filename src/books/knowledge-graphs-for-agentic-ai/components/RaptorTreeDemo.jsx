import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Build RAPTOR's tree bottom-up: cluster leaf chunks, summarize, cluster
// the summaries, summarize again — then retrieve from every level at
// once ("collapsed tree" retrieval), not just the leaves.
const STEPS = [
  {
    level: "level 0",
    title: "Leaf chunks",
    body: "6 chunks from a long document: intro, background, method-A, method-B, results, limitations.",
  },
  {
    level: "level 0 → 1",
    title: "Cluster the leaves",
    body: "Embedding-based soft clustering (RAPTOR uses Gaussian Mixture Models, so a chunk can belong to more than one cluster) groups them: {intro, background} and {method-A, method-B, results, limitations}.",
  },
  {
    level: "level 1",
    title: "Summarize each cluster",
    body: "An LLM writes one summary per cluster → 2 new nodes: \"Motivation & background\" and \"Method and results\".",
  },
  {
    level: "level 1 → 2",
    title: "Cluster the level-1 summaries",
    body: "Both level-1 nodes cluster into one group — the whole document is now one theme at this altitude.",
  },
  {
    level: "level 2 (root)",
    title: "Summarize again",
    body: "One more LLM call produces the root: a single whole-document summary.",
  },
  {
    level: "query time",
    title: "Collapsed-tree retrieval",
    body: "Every node from every level — 6 leaves, 2 level-1 summaries, 1 root — is treated as one flat pool and ranked by similarity to the query together.",
    note: "RAPTOR's paper found this \"collapsed tree\" retrieval outperformed retrieving level-by-level: a specific question pulls leaf chunks, a broad question pulls the root or a level-1 summary, and nothing forces a choice between them.",
  },
];

const RaptorTreeDemo = () => {
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="Building and querying a RAPTOR tree"
      caption="No entity graph anywhere in this process — RAPTOR's structure comes entirely from recursively clustering and summarizing chunks. It's the book's clearest example that 'beyond flat RAG' doesn't have to mean 'knowledge graph.'"
    >
      {STEPS.slice(0, shown).map((s, i) => (
        <div key={i} className="p-2.5 mb-2 rounded-lg border border-base-300 bg-base-200/40 text-sm">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
            {s.level} · {s.title}
          </div>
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

export default RaptorTreeDemo;
