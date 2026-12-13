import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Semantic search in miniature: pick a query, documents re-rank by cosine
// similarity of their (hand-crafted) embeddings — the encoder's day job.
const QUERIES = [
  "how do I reset my password",
  "refund for a damaged item",
  "do you deliver to other countries",
];

const DOCS = [
  { title: "Account security: changing and recovering your password", sims: [0.91, 0.14, 0.07] },
  { title: "Setting up two-factor authentication", sims: [0.58, 0.09, 0.06] },
  { title: "Returns & refunds: what qualifies and how long it takes", sims: [0.11, 0.88, 0.16] },
  { title: "Shipping zones, customs, and delivery timelines", sims: [0.05, 0.21, 0.86] },
  { title: "Warranty claims for defective products", sims: [0.09, 0.64, 0.12] },
  { title: "Our story: hand-made furniture since 1972", sims: [0.03, 0.07, 0.09] },
];

const RetrievalDemo = () => {
  const [q, setQ] = useState(0);

  const ranked = DOCS
    .map((d) => ({ ...d, sim: d.sims[q] }))
    .sort((a, b) => b.sim - a.sim);

  return (
    <DemoCard
      title="Semantic search with a bi-encoder"
      caption="Every document was embedded once, offline; only the query gets embedded at search time, and ranking is just cosine similarity. Note the second query: “refund for a damaged item” also surfaces the warranty doc — no shared keywords, pure meaning. This is the retrieval half of every RAG system."
    >
      <p className="text-xs font-semibold text-base-content mb-2">query:</p>
      <div className="flex gap-2 flex-wrap mb-4">
        {QUERIES.map((query, i) => (
          <button key={i} onClick={() => setQ(i)}
            className={`px-3 py-1 rounded-full text-xs transition-colors ${
              q === i ? "bg-primary text-primary-content font-semibold" : "bg-base-200 text-base-content hover:bg-base-300"
            }`}>
            “{query}”
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {ranked.map((d, rank) => (
          <div key={d.title}
            className={`flex items-center gap-3 p-2 rounded-lg border transition-all duration-300 ${
              rank === 0 ? "border-primary bg-primary/5" : "border-base-300"
            } ${d.sim < 0.15 ? "opacity-45" : ""}`}>
            <span className={`font-mono text-xs w-6 shrink-0 text-center ${rank === 0 ? "text-primary font-bold" : "text-base-content/50"}`}>
              {rank + 1}
            </span>
            <span className="flex-1 text-sm text-base-content">{d.title}</span>
            <div className="w-24 shrink-0 h-3 rounded bg-base-200 overflow-hidden hidden sm:block">
              <div className={`h-full rounded ${rank === 0 ? "bg-primary" : "bg-primary/40"}`}
                style={{ width: `${d.sim * 100}%` }} />
            </div>
            <span className="font-mono text-xs w-10 shrink-0 text-base-content/60">
              {d.sim.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </DemoCard>
  );
};

export default RetrievalDemo;
