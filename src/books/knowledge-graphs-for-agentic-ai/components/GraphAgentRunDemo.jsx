import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The finished Loom answering a realistic mixed question — part thematic,
// part multi-hop, part "as of now" — with each event tagged by the
// milestone/layer responsible.
const EVENTS = [
  { text: '$ loom.ask("Why did our Q3 payments incidents spike, and does Elena Vasquez\'s team still own orders-db?")', layer: "Routing agent", note: "A mixed question: one thematic half, one entity-and-time half. No single search mode covers both.", cls: "text-success" },
  { text: "[boot] 940 entities extracted from 500 source docs at ingest time", layer: "Extraction", note: "Milestone 1 already ran, offline, before this question ever arrived.", cls: "text-base-content/70" },
  { text: "[boot] duplicate mentions merged → canonical graph", layer: "Entity resolution", note: "Milestone 2 — also already done at ingest time.", cls: "text-base-content/70" },
  { text: "[boot] 156 communities detected and summarized", layer: "Communities", note: "Milestone 3 — this is what makes the thematic half of the question answerable at all.", cls: "text-base-content/70" },
  { text: "● This question has two shapes: a corpus-wide \"why\" and an entity-specific \"does X still hold.\" I'll split it.", layer: "Routing agent", note: "The router reasons about question shape before picking tools — the same judgment call from Chapter 5, now automated.", cls: "text-base-content" },
  { text: "⚙ global_search(\"Q3 payments incidents spike\") → community report: 3 causes (cache/concurrency, deploy gaps, 3rd-party APIs); spike traced to a Redis lock regression shipped Sept 12", layer: "Retrieval tools", note: "Map-reduce over community summaries (Chapter 4) — no single document says this.", cls: "text-info" },
  { text: '⚙ local_search("orders-db") → OWNS edge traced back to Payments team, LEADS edge traced to Elena Vasquez', layer: "Retrieval tools", note: "A 2-hop entity traversal (Chapter 1's multi-hop pattern) — but this only tells us the graph's current state, not whether it's still current.", cls: "text-info" },
  { text: "⚙ temporal_check(\"Elena Vasquez\", \"LEADS\", as_of=now) → edge valid, t_invalid: none", layer: "Temporal memory", note: "Confirms the fact hasn't been closed off since it was recorded — the bi-temporal check from Chapter 9.", cls: "text-secondary" },
  { text: "● Synthesizing: incident cause (from the community layer) + current ownership (from the graph, confirmed current).", layer: "Routing agent", note: "Both branches' results are combined into one answer, the same fusion LightRAG's dual-level retrieval does (Chapter 7).", cls: "text-base-content" },
  { text: "⚙ cite(answer, used_edges) → 3 source chunks attached: POSTMORTEM-0231, POSTMORTEM-0244, org-chart-2026-07.md", layer: "Citations", note: "Every claim in the final answer traces back to the chunk that produced it.", cls: "text-warning" },
  { text: '● "The Q3 spike traces to a Redis lock regression from Sept 12 (3 recurring causes overall). Yes — Elena Vasquez still leads Payments, confirmed as of today." [3 sources]', layer: "Routing agent", note: "No further tool call → the loop ends.", cls: "text-base-content" },
];

const LAYERS = ["Extraction", "Entity resolution", "Communities", "Retrieval tools", "Temporal memory", "Routing agent", "Citations"];

const GraphAgentRunDemo = () => {
  const [shown, setShown] = useState(1);
  const done = shown >= EVENTS.length;
  const touched = new Set(EVENTS.slice(0, shown).map((e) => e.layer));

  return (
    <DemoCard
      title="Loom, running the whole book at once"
      caption="One realistic mixed question, end to end. By the last line, all seven milestones have fired — this is what the twelve chapters were building toward: a graph, indexed once, and an agent that decides how to use it."
    >
      <div className="flex flex-wrap gap-1 mb-3">
        {LAYERS.map((l) => (
          <span key={l} className={`text-[9.5px] uppercase tracking-wide font-bold px-1.5 py-0.5 rounded-full border ${touched.has(l) ? "border-primary bg-primary/15 text-primary" : "border-base-300 text-base-content/30"}`}>
            {l}
          </span>
        ))}
      </div>

      <div className="rounded-lg bg-neutral text-neutral-content p-3 font-mono text-[11px] leading-relaxed min-h-[200px] mb-2">
        {EVENTS.slice(0, shown).map((e, i) => (
          <div key={i} className={`mb-1 ${e.cls}`}>{e.text}</div>
        ))}
        {!done && <span className="opacity-50 animate-pulse">▌</span>}
      </div>

      {shown > 0 && shown <= EVENTS.length && (
        <div className="rounded-lg border border-base-300 bg-base-200/40 px-3 py-2 mb-2 text-xs">
          <span className="text-[10px] uppercase tracking-wider font-bold text-primary">{EVENTS[shown - 1].layer}</span>
          <span className="text-base-content/70"> — {EVENTS[shown - 1].note}</span>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button onClick={() => setShown(Math.min(EVENTS.length, shown + 1))} disabled={done} className="btn btn-xs btn-primary">
          Next event
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">Reset</button>
        <span className="text-xs text-base-content/50">
          {done ? "answer complete · all 7 milestones fired" : `${EVENTS.length - shown} events to go`}
        </span>
      </div>
    </DemoCard>
  );
};

export default GraphAgentRunDemo;
