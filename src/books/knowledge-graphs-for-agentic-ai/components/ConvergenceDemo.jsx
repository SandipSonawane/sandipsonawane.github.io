import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Reported numbers from "Do We Still Need GraphRAG? Benchmarking RAG and
// GraphRAG for Agentic Search Systems" (NYU Shanghai, April 2026). Each
// value is the average points GraphRAG gains over dense retrieval in that
// setting — the advantage, not the score.
const SCENARIOS = [
  {
    id: "general",
    label: "General QA · single-shot",
    gain: 0.47,
    verdict: "negligible",
    note: "On general question answering the margin nearly vanishes. The paper's own conclusion: dense RAG paired with a well-designed agentic workflow remains a practical and competitive alternative. Most questions are this shape.",
  },
  {
    id: "multihop",
    label: "Multi-hop · single-shot",
    gain: 27.23,
    verdict: "decisive",
    note: "This is Chapter 1's argument, measured. Where the answer requires connecting facts across documents, explicit graph structure delivers a gap no amount of embedding quality closes.",
  },
  {
    id: "rl3b",
    label: "Multi-hop · RL-trained agent, 3B model",
    gain: 14.7,
    verdict: "large",
    note: "Train the agent to search with reinforcement learning and the graph advantage roughly halves — the agent is now doing some of the work the graph used to do, by learning to issue better follow-up queries.",
  },
  {
    id: "rl7b",
    label: "Multi-hop · RL-trained agent, 7B model",
    gain: 9.75,
    verdict: "shrinking",
    note: "Same setup, a bigger model. The advantage drops again, from 14.70 to 9.75. The paper's framing: agentic search introduces implicit structure through interaction, partially offsetting the need for an explicit graph.",
  },
];

const MAX = 30;

const ConvergenceDemo = () => {
  const [sel, setSel] = useState("multihop");
  const current = SCENARIOS.find((s) => s.id === sel);

  return (
    <DemoCard
      title="How much does the graph actually buy you?"
      caption='Points of improvement over dense retrieval, as reported in "Do We Still Need GraphRAG?" (NYU Shanghai, April 2026). Higher bars mean the graph mattered more.'
    >
      <div className="space-y-2 mb-3">
        {SCENARIOS.map((s) => {
          const active = s.id === sel;
          return (
            <button
              key={s.id}
              onClick={() => setSel(s.id)}
              className="w-full text-left"
            >
              <div className="flex justify-between text-xs font-semibold mb-0.5">
                <span className={active ? "text-primary" : ""}>{s.label}</span>
                <span className="font-mono">+{s.gain.toFixed(2)}</span>
              </div>
              <div className="h-3 rounded-full bg-base-200 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    s.gain > 20
                      ? "bg-success"
                      : s.gain > 5
                      ? "bg-warning"
                      : "bg-error"
                  } ${active ? "" : "opacity-40"}`}
                  style={{ width: `${Math.max(1, (s.gain / MAX) * 100)}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-base-300 bg-base-200/40 p-2.5">
        <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
          {current.label} · graph advantage {current.verdict}
        </div>
        <p className="text-xs text-base-content/80 mt-1">{current.note}</p>
      </div>

      <p className="text-xs text-base-content/60 mt-3">
        Read top to bottom and the whole debate is in four bars. The graph's value
        depends entirely on question shape — near zero on general QA, decisive on
        multi-hop — and on multi-hop it <em>erodes as the agent and the model get
        better</em>. It does not reach zero: even at 7B with RL training, the graph is
        still worth nearly 10 points. Both halves of that sentence matter.
      </p>
    </DemoCard>
  );
};

export default ConvergenceDemo;
