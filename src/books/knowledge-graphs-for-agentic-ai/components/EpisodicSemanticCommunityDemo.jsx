import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Graphiti's three subgraphs, mirroring episodic vs. semantic memory in
// humans: raw episodes in, distilled entity facts in the middle,
// higher-level community summaries on top — all kept live, not indexed once.
const STEPS = [
  {
    lane: "episode",
    title: "Episode subgraph: raw input, verbatim",
    body: '"Hey, quick update — I just moved from NimbleParts to lead the Payments team at Acme after the acquisition closed."',
    note: "Stored as-is, timestamped. Nothing is interpreted yet — this is the agent's equivalent of an episodic memory of the exact conversation.",
  },
  {
    lane: "semantic",
    title: "Extraction into the semantic entity subgraph",
    body: "New edges: (Elena Vasquez)-WORKS_AT{t_valid: today}->(Acme Robotics), (Elena Vasquez)-LEADS->(Payments team)",
    note: "This is Chapter 3's extraction pipeline, run continuously instead of once over a fixed corpus.",
  },
  {
    lane: "semantic",
    title: "The old fact isn't deleted — it's invalidated",
    body: "The prior (Elena Vasquez)-WORKS_AT->(NimbleParts) edge gets t_invalid set to today, exactly like the bi-temporal model in the previous demo.",
    note: "Nothing is overwritten. \"Where did she work before the move?\" stays answerable.",
  },
  {
    lane: "community",
    title: "Community subgraph refreshes",
    body: 'The "Acme Corporate Development & Team Leads" community summary is regenerated to include Elena\'s new role — the same community-detection idea from Chapter 5, but re-run incrementally as facts change rather than computed once.',
  },
  {
    lane: "final",
    title: "Three views, one question each",
    body: "\"What exactly did they tell us?\" → episode. \"Who leads Payments right now?\" → semantic. \"What's the shape of the org overall?\" → community.",
    note: "This three-layer split is Graphiti's structural answer to a problem static RAG never has to face: memory that's simultaneously precise, current, and summarizable — while constantly being written to.",
  },
];

const LANE_STYLE = {
  episode: "border-base-300 bg-base-200/40",
  semantic: "border-info/50 bg-info/10",
  community: "border-secondary/50 bg-secondary/10",
  final: "border-success/50 bg-success/10",
};

const EpisodicSemanticCommunityDemo = () => {
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="One conversation turn, three subgraphs"
      caption="Graphiti mirrors the classic split between episodic memory (what happened) and semantic memory (what's true) from human memory research, then adds a community layer on top for the same reason Chapter 5's communities exist: some questions need the big picture, not a fact."
    >
      {STEPS.slice(0, shown).map((s, i) => (
        <div key={i} className={`p-2.5 mb-2 rounded-lg border text-sm ${LANE_STYLE[s.lane]}`}>
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
            {s.lane} · {s.title}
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

export default EpisodicSemanticCommunityDemo;
