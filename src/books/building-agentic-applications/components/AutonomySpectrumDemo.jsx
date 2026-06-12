import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Slide along the autonomy spectrum — from a single LLM call to a full
// agent — and watch the trade-offs move: predictability falls as
// flexibility rises, and so do cost and latency.
const LEVELS = [
  {
    name: "Single LLM call",
    who: "Your code decides everything",
    example: "Summarize this support ticket.",
    predictability: 0.95,
    flexibility: 0.15,
    cost: 0.05,
    desc: "One prompt in, one answer out. The model never chooses what happens next — there is no next.",
  },
  {
    name: "Workflow (chain / router)",
    who: "Your code picks the path; the model fills in steps",
    example: "Classify the ticket, then run the matching template pipeline.",
    predictability: 0.8,
    flexibility: 0.4,
    cost: 0.2,
    desc: "LLM calls arranged along predefined code paths. Branches exist, but you wrote all of them in advance.",
  },
  {
    name: "Agent on rails",
    who: "The model picks tools; the harness constrains them",
    example: "Resolve the ticket using these 5 tools; ask before refunds.",
    predictability: 0.55,
    flexibility: 0.75,
    cost: 0.5,
    desc: "The model directs its own tool use inside guardrails: limited tools, permission gates, capped turns.",
  },
  {
    name: "Full agent",
    who: "The model decides what to do, in what order, until done",
    example: "“The invoice total looks wrong — fix it.” (Claude Code)",
    predictability: 0.35,
    flexibility: 0.95,
    cost: 0.85,
    desc: "Open-ended loop: the model plans, acts, reads feedback, and recovers from surprises. You buy capability with unpredictability, tokens, and time.",
  },
];

const Bar = ({ label, value, cls }) => (
  <div className="mb-2">
    <div className="flex justify-between text-xs font-semibold mb-0.5">
      <span>{label}</span>
      <span className="font-mono text-base-content/60">{Math.round(value * 100)}%</span>
    </div>
    <div className="h-2 rounded-full bg-base-200 overflow-hidden">
      <div className={`h-full rounded-full ${cls}`} style={{ width: `${value * 100}%` }} />
    </div>
  </div>
);

const AutonomySpectrumDemo = () => {
  const [idx, setIdx] = useState(3);
  const lvl = LEVELS[idx];

  return (
    <DemoCard
      title="The autonomy spectrum"
      caption="“Agent” isn't a binary — it's the far end of a dial. The engineering question is never “should I build an agent?” but “how much of this dial does my problem actually need?” Most production systems live in the middle."
    >
      <input
        type="range"
        min="0"
        max={LEVELS.length - 1}
        step="1"
        value={idx}
        onChange={(e) => setIdx(Number(e.target.value))}
        className="range range-xs range-primary w-full"
      />
      <div className="flex justify-between text-[10px] text-base-content/50 mb-3">
        {LEVELS.map((l, i) => (
          <span key={i} className={i === idx ? "font-bold text-primary" : ""}>
            {l.name.split(" ")[0]}
          </span>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50 mb-3">
        <div className="font-bold text-sm">{lvl.name}</div>
        <div className="text-xs text-base-content/60 mb-1">{lvl.who}</div>
        <div className="text-sm font-mono text-[13px] p-2 rounded bg-base-100 my-2">
          {lvl.example}
        </div>
        <p className="text-xs text-base-content/70">{lvl.desc}</p>
      </div>

      <Bar label="Predictability" value={lvl.predictability} cls="bg-info" />
      <Bar label="Flexibility on novel inputs" value={lvl.flexibility} cls="bg-success" />
      <Bar label="Cost & latency" value={lvl.cost} cls="bg-warning" />
    </DemoCard>
  );
};

export default AutonomySpectrumDemo;
