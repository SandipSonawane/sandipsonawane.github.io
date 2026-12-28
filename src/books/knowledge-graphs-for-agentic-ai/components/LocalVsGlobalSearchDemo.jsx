import React, { useState } from "react";
import DemoCard from "./DemoCard";

// GraphRAG's two primary query modes, run against the shape of question
// each was built for. Local fans out from an entity; Global map-reduces
// over precomputed community summaries.
const MODES = {
  local: {
    label: "Entity-shaped question",
    query: "How is Acme Robotics connected to NimbleParts?",
    steps: [
      "Locate the \"Acme Robotics\" entity in the graph (via name match or embedding).",
      "Fan out 1–2 hops: NimbleParts, Raj Patel, and their own neighbors.",
      "Pull in the text chunks those entities came from, plus the community report for their local neighborhood.",
      "One LLM call assembles the final answer from that bundle.",
    ],
    cost: "1 targeted LLM call + graph traversal",
    verdict: "Fast, cheap, precise — because the question already names where to start looking.",
  },
  global: {
    label: "Corpus-shaped question",
    query: "What are the major themes across everything in this corpus?",
    steps: [
      "No single entity to start from — the question is about the whole corpus.",
      "Map: send the question to every community summary at the chosen level (e.g. 34 Level-1 summaries), each independently rated for relevance and given a partial answer.",
      "Filter out low-relevance partial answers (most communities have nothing to say about most questions).",
      "Reduce: combine the surviving partial answers into one final response.",
    ],
    cost: "≈34 parallel LLM calls (map) + 1 combining call (reduce)",
    verdict: "Comprehensive and corpus-wide — because it was never trying to find one place to look.",
  },
};

const LocalVsGlobalSearchDemo = () => {
  const [mode, setMode] = useState("global");
  const m = MODES[mode];

  return (
    <DemoCard
      title="Local search vs. Global search"
      caption="Both search modes run against the same index built in the previous demo. Which one answers a question well is decided entirely by the question's shape, not by anything about the data."
    >
      <div className="flex gap-2 mb-3">
        {Object.entries(MODES).map(([k, cfg]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={`btn btn-xs ${mode === k ? "btn-primary" : "btn-outline"}`}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">"{m.query}"</div>

      <div className="space-y-1.5 mb-3">
        {m.steps.map((s, i) => (
          <div key={i} className="flex gap-2 text-[12.5px]">
            <span className="font-mono text-base-content/40 flex-shrink-0">{i + 1}.</span>
            <span>{s}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="rounded-lg bg-base-200/60 p-2">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">cost</div>
          <div className="text-xs font-mono">{m.cost}</div>
        </div>
        <div className="rounded-lg bg-base-200/60 p-2">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">verdict</div>
          <div className="text-xs">{m.verdict}</div>
        </div>
      </div>
    </DemoCard>
  );
};

export default LocalVsGlobalSearchDemo;
