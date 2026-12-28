import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The DeepSeek-R1 four-stage pipeline as a clickable stepper.
const STAGES = [
  {
    name: "Cold-start SFT",
    color: "#3b82f6",
    in: "DeepSeek-V3-Base + thousands of curated long-CoT examples (cleaned R1-Zero outputs, few-shot prompting, human polishing)",
    out: "A model that thinks in a readable, consistent format",
    why: "R1-Zero proved pure RL works but produces unruly thinking — mixed languages, chaotic formatting. A small SFT primer fixes the FORMAT before RL scales the SKILL, and gives RL a stable starting point.",
    without: "Skip it and you get R1-Zero: strong scores, unreadable thoughts, slower early RL.",
  },
  {
    name: "Reasoning RL",
    color: "#ef4444",
    in: "Cold-started model + math/code problems with verifiable answers",
    out: "A checkpoint with strong reasoning (the accuracy and length curves of Chapter 8)",
    why: "GRPO with rule-based rewards: correctness + format, plus a language-consistency reward to stop multilingual drift inside the chain of thought.",
    without: "This stage IS the capability. Everything else is packaging.",
  },
  {
    name: "Rejection-sampling SFT",
    color: "#10b981",
    in: "~600k verified reasoning chains sampled from the RL checkpoint + ~200k general (non-reasoning) examples",
    out: "A fresh fine-tune of the BASE model on the combined corpus",
    why: "Curious detail: they restart from base rather than continuing the RL checkpoint — the RL model is a great data generator but a quirky initialization. The general data restores writing, QA, and chat quality that pure reasoning training erodes.",
    without: "A brilliant mathematician that writes emails like proofs.",
  },
  {
    name: "All-scenario RL",
    color: "#8b5cf6",
    in: "The re-fine-tuned model + mixed rewards: verifiers for math/code, reward models for helpfulness & harmlessness",
    out: "DeepSeek-R1",
    why: "A second RL pass aligns the model across ALL use cases — verifiable rewards where checkers exist, learned preference rewards where they don't. The two reward types coexist in one run.",
    without: "Strong but unaligned: great at AIME, unreliable as an assistant.",
  },
];

const PipelineExplorerDemo = () => {
  const [sel, setSel] = useState(0);
  const s = STAGES[sel];

  return (
    <DemoCard
      title="The R1 pipeline, stage by stage"
      caption="SFT → RL → SFT → RL. The alternation is the lesson: supervised learning sets the format and breadth, reinforcement learning grows the capability, and each stage repairs the side effects of the one before it."
    >
      <div className="flex items-stretch gap-1 mb-3">
        <div className="flex items-center px-2 rounded-lg bg-base-200 text-[10px] font-bold text-base-content/50">
          V3-Base
        </div>
        {STAGES.map((st, i) => (
          <React.Fragment key={st.name}>
            <span className="self-center text-base-content/30 text-xs">→</span>
            <button onClick={() => setSel(i)}
              className={`flex-1 px-1.5 py-2 rounded-lg border text-[11px] font-semibold leading-tight transition-all ${
                sel === i ? "text-white border-transparent" : "border-base-300 text-base-content/70 hover:border-base-content/40"
              }`}
              style={sel === i ? { backgroundColor: st.color } : {}}>
              {i + 1}. {st.name}
            </button>
          </React.Fragment>
        ))}
        <span className="self-center text-base-content/30 text-xs">→</span>
        <div className="flex items-center px-2 rounded-lg bg-base-200 text-[10px] font-bold text-base-content/50">
          R1
        </div>
      </div>

      <div className="p-3 rounded-lg border-l-4 bg-base-200/50 space-y-2" style={{ borderLeftColor: s.color }}>
        <div className="text-xs"><span className="font-bold text-base-content/60">IN&nbsp;&nbsp;</span>{s.in}</div>
        <div className="text-xs"><span className="font-bold text-base-content/60">OUT&nbsp;</span>{s.out}</div>
        <div className="text-xs text-base-content/80">{s.why}</div>
        <div className="text-xs italic text-base-content/60">Without this stage: {s.without}</div>
      </div>
    </DemoCard>
  );
};

export default PipelineExplorerDemo;
