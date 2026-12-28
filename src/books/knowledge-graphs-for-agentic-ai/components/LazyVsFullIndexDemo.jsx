import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Illustrative economics, scaled to match the ratios Microsoft Research
// reported for LazyGraphRAG: indexing at ~0.1% of full GraphRAG's cost,
// global-shaped queries at ~700x cheaper. Dollar figures are toy numbers
// chosen to hit those ratios, not measured prices.
const FULL_INDEX_PER_DOC = 2.0;
const LAZY_INDEX_PER_DOC = 0.002; // ~0.1% of full — matches "same as vector RAG"
const FULL_GLOBAL_QUERY = 1.4;
const LAZY_GLOBAL_QUERY = 0.002; // ~700x cheaper

const fmt = (n) => (n < 1 ? `$${n.toFixed(3)}` : `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`);

const LazyVsFullIndexDemo = () => {
  const [docs, setDocs] = useState(500);
  const [queries, setQueries] = useState(50);

  const fullTotal = docs * FULL_INDEX_PER_DOC + queries * FULL_GLOBAL_QUERY;
  const lazyTotal = docs * LAZY_INDEX_PER_DOC + queries * LAZY_GLOBAL_QUERY;
  const maxTotal = Math.max(fullTotal, lazyTotal, 1);

  return (
    <DemoCard
      title="Precompute everything vs. compute on demand"
      caption="Full GraphRAG's cost is almost entirely the one-time index, paid whether or not anyone ever asks a global question. LazyGraphRAG's cost tracks usage instead — cheap indexing, a small per-query cost, no bill for documents nobody ever asks about."
    >
      <div className="mb-2">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Corpus size</span>
          <span className="font-mono">{docs.toLocaleString()} documents</span>
        </div>
        <input type="range" min="10" max="2000" step="10" value={docs} onChange={(e) => setDocs(Number(e.target.value))} className="range range-xs range-primary w-full" />
      </div>
      <div className="mb-3">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Global-shaped queries run against it</span>
          <span className="font-mono">{queries}</span>
        </div>
        <input type="range" min="0" max="500" step="5" value={queries} onChange={(e) => setQueries(Number(e.target.value))} className="range range-xs range-secondary w-full" />
      </div>

      {[
        { label: "Full GraphRAG", total: fullTotal, index: docs * FULL_INDEX_PER_DOC, query: queries * FULL_GLOBAL_QUERY, cls: "bg-error" },
        { label: "LazyGraphRAG", total: lazyTotal, index: docs * LAZY_INDEX_PER_DOC, query: queries * LAZY_GLOBAL_QUERY, cls: "bg-success" },
      ].map((r) => (
        <div key={r.label} className="mb-2">
          <div className="flex justify-between text-xs font-semibold mb-0.5">
            <span>{r.label}</span>
            <span className="font-mono">{fmt(r.total)} total</span>
          </div>
          <div className="h-3 rounded-full bg-base-200 overflow-hidden">
            <div className={`h-full ${r.cls}`} style={{ width: `${Math.max(1, (r.total / maxTotal) * 100)}%` }} />
          </div>
          <div className="text-[10px] text-base-content/50 mt-0.5">
            indexing {fmt(r.index)} + queries {fmt(r.query)}
          </div>
        </div>
      ))}

      <p className="text-xs text-base-content/60 mt-2">
        Drag the query slider to 0 and Full GraphRAG's cost doesn't move — it already paid for
        every community summary whether anyone reads it or not. LazyGraphRAG's index cost stays
        near the cost of a plain vector index; the difference only shows up when a question arrives.
      </p>
    </DemoCard>
  );
};

export default LazyVsFullIndexDemo;
