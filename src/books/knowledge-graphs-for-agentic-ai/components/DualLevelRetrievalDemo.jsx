import React, { useState } from "react";
import DemoCard from "./DemoCard";

// LightRAG doesn't make you pick a mode the way GraphRAG's Local/Global
// split does — every query is decomposed into low-level and high-level
// keywords, and both retrieval branches run together, then get fused.
const QUERIES = {
  q1: {
    text: "What did NimbleParts' Q3 2024 supply contract with Acme Robotics specify?",
    low: ["NimbleParts", "Acme Robotics", "Q3 2024 supply contract"],
    high: ["supplier agreements", "contract terms"],
    lowHit: "Direct entity match: the NimbleParts↔Acme Robotics edge, contract chunk attached.",
    highHit: "Weak match: a handful of loosely related contract-themed nodes, low relevance score.",
    dominant: "low",
  },
  q2: {
    text: "How has Acme Robotics' supply chain strategy evolved over the past two years?",
    low: ["Acme Robotics"],
    high: ["supply chain strategy", "vertical integration", "acquisition pattern"],
    lowHit: "Direct entity match: just the Acme Robotics node itself — thin on its own.",
    highHit: "Strong match: entities and relationships across many documents sharing the \"vertical integration\" and \"acquisition\" theme.",
    dominant: "high",
  },
};

const DualLevelRetrievalDemo = () => {
  const [key, setKey] = useState("q2");
  const q = QUERIES[key];

  return (
    <DemoCard
      title="Two retrieval branches, one query"
      caption="Both branches run on every query — LightRAG never asks you to choose Local vs. Global up front. The branch that turns out to matter more depends on whether the question's keywords are concrete entities or abstract themes."
    >
      <div className="flex gap-2 mb-3">
        {Object.entries(QUERIES).map(([k, cfg]) => (
          <button key={k} onClick={() => setKey(k)} className={`btn btn-xs ${key === k ? "btn-primary" : "btn-outline"}`}>
            {k === "q1" ? "Specific question" : "Thematic question"}
          </button>
        ))}
      </div>

      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">"{q.text}"</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
        <div className={`rounded-lg border p-2.5 text-[12px] ${q.dominant === "low" ? "border-success/50 bg-success/10" : "border-base-300 bg-base-200/40"}`}>
          <div className="font-bold text-[11px] uppercase tracking-wide mb-1">Low-level (entities)</div>
          <div className="font-mono text-[11px] mb-1">{q.low.join(", ")}</div>
          <p className="text-base-content/60">{q.lowHit}</p>
        </div>
        <div className={`rounded-lg border p-2.5 text-[12px] ${q.dominant === "high" ? "border-success/50 bg-success/10" : "border-base-300 bg-base-200/40"}`}>
          <div className="font-bold text-[11px] uppercase tracking-wide mb-1">High-level (themes)</div>
          <div className="font-mono text-[11px] mb-1">{q.high.join(", ")}</div>
          <p className="text-base-content/60">{q.highHit}</p>
        </div>
      </div>

      <div className="text-xs text-center p-2 rounded-lg bg-base-200/60">
        Both branches' results are fused into one context window before generation — no mode
        selection, just two keyword sets extracted from the same query and retrieved in parallel.
      </div>
    </DemoCard>
  );
};

export default DualLevelRetrievalDemo;
