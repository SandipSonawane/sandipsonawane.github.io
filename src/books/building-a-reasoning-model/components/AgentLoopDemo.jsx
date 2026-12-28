import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A reasoning agent's think → act → observe loop on a concrete task,
// one click per event. The punchline: the model never does arithmetic
// in its head — it routes computation to tools and keeps the REASONING.
const EVENTS = [
  {
    kind: "think",
    text: "I need NVDA's price on both dates. I shouldn't recall these from memory — prices are exactly the kind of fact I hallucinate. Look them up.",
  },
  {
    kind: "tool",
    text: 'get_stock_price(ticker="NVDA", date="2024-01-02")',
  },
  { kind: "observe", text: "$48.17 (split-adjusted)" },
  {
    kind: "think",
    text: "Got the entry price. Now the exit date.",
  },
  {
    kind: "tool",
    text: 'get_stock_price(ticker="NVDA", date="2025-01-02")',
  },
  { kind: "observe", text: "$138.31" },
  {
    kind: "think",
    text: "Growth factor is 138.31 ⁄ 48.17. Token-space arithmetic on 4-digit decimals is a known weakness — delegate to the calculator.",
  },
  { kind: "tool", text: "calculator(10000 * 138.31 / 48.17)" },
  { kind: "observe", text: "28,712.27" },
  {
    kind: "think",
    text: "Sanity check: ~2.87×. NVDA roughly tripled over 2024 — consistent. Confidence high.",
  },
  {
    kind: "answer",
    text: "$10,000 invested in NVDA on Jan 2, 2024 would be worth about $28,700 on Jan 2, 2025 (≈ +187%).",
  },
];

const STYLE = {
  think: { label: "THINK", cls: "border-primary/40 bg-primary/5", chip: "bg-primary text-primary-content" },
  tool: { label: "ACT", cls: "border-secondary/40 bg-secondary/5 font-mono", chip: "bg-secondary text-secondary-content" },
  observe: { label: "OBSERVE", cls: "border-warning/40 bg-warning/5 font-mono", chip: "bg-warning text-warning-content" },
  answer: { label: "ANSWER", cls: "border-success/50 bg-success/10", chip: "bg-success text-success-content" },
};

const AgentLoopDemo = () => {
  const [shown, setShown] = useState(1);
  const thinks = EVENTS.slice(0, shown).filter((e) => e.kind === "think").length;
  const tools = EVENTS.slice(0, shown).filter((e) => e.kind === "tool").length;

  return (
    <DemoCard
      title="A reasoning agent earns its keep"
      caption="Task: 'What would $10,000 in NVDA bought Jan 2 2024 be worth a year later?' Note what the thinking tokens are spent on — deciding WHAT to look up, WHETHER to trust itself, and HOW to verify — while facts and arithmetic are delegated to tools. Reasoning models make good agents because planning, delegation, and self-checking are exactly what RL trained."
    >
      <div className="space-y-1.5 mb-3 max-h-80 overflow-y-auto pr-1">
        {EVENTS.slice(0, shown).map((e, i) => (
          <div key={i} className={`p-2 rounded-lg border text-xs ${STYLE[e.kind].cls}`}>
            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded mr-2 ${STYLE[e.kind].chip}`}>
              {STYLE[e.kind].label}
            </span>
            {e.text}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <button onClick={() => setShown(Math.min(EVENTS.length, shown + 1))}
          disabled={shown >= EVENTS.length} className="btn btn-xs btn-primary">
          Next event
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">Reset</button>
        <span className="text-xs text-base-content/50 font-mono ml-auto">
          {thinks} thinking segments · {tools} tool calls
        </span>
      </div>
    </DemoCard>
  );
};

export default AgentLoopDemo;
