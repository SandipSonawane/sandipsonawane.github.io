import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Illustrative cost, not measured: adding N new documents to a 500-doc
// corpus already indexed. LightRAG's incremental design only touches
// what's new; the original GraphRAG pipeline has no incremental story,
// so incorporating new documents means reindexing everything.
const EXISTING_DOCS = 500;
const PER_DOC_COST = 2.0;

const IncrementalUpdateDemo = () => {
  const [newDocs, setNewDocs] = useState(5);

  const incrementalCost = newDocs * PER_DOC_COST;
  const fullRebuildCost = (EXISTING_DOCS + newDocs) * PER_DOC_COST;
  const maxCost = fullRebuildCost;

  return (
    <DemoCard
      title="Adding documents to an already-indexed corpus"
      caption={`Corpus already indexed: ${EXISTING_DOCS} documents. The gap between these two bars is the entire reason LightRAG's design choice matters for any corpus that changes after day one — support tickets, changelogs, an agent's own memory (Chapter 9).`}
    >
      <div className="mb-3">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>New documents to add</span>
          <span className="font-mono">{newDocs}</span>
        </div>
        <input type="range" min="1" max="50" step="1" value={newDocs} onChange={(e) => setNewDocs(Number(e.target.value))} className="range range-xs range-primary w-full" />
      </div>

      <div className="mb-2">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>LightRAG (incremental merge)</span>
          <span className="font-mono">${incrementalCost.toFixed(2)}</span>
        </div>
        <div className="h-3 rounded-full bg-base-200 overflow-hidden">
          <div className="h-full bg-success" style={{ width: `${Math.max(1, (incrementalCost / maxCost) * 100)}%` }} />
        </div>
        <div className="text-[10px] text-base-content/50 mt-0.5">
          extracts + merges only the {newDocs} new document{newDocs === 1 ? "" : "s"}
        </div>
      </div>

      <div className="mb-1">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Full-rebuild pipeline (no incremental support)</span>
          <span className="font-mono">${fullRebuildCost.toFixed(2)}</span>
        </div>
        <div className="h-3 rounded-full bg-base-200 overflow-hidden">
          <div className="h-full bg-error" style={{ width: `${Math.max(1, (fullRebuildCost / maxCost) * 100)}%` }} />
        </div>
        <div className="text-[10px] text-base-content/50 mt-0.5">
          reprocesses all {EXISTING_DOCS + newDocs} documents — community structure can shift anywhere
        </div>
      </div>

      <p className="text-xs text-base-content/60 mt-2">
        The full-rebuild cost isn't a defect of GraphRAG specifically — it's a consequence of
        community detection (Chapter 5) being a whole-graph optimization. Add one node and,
        in principle, any community's boundary could shift, so a strict rebuild reprocesses
        everything. LightRAG sidesteps this by not requiring communities to stay globally optimal.
      </p>
    </DemoCard>
  );
};

export default IncrementalUpdateDemo;
