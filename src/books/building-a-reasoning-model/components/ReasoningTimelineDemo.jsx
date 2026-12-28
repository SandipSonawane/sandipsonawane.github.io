import React, { useState } from "react";
import DemoCard from "./DemoCard";

const EVENTS = [
  {
    year: "Jan 2022",
    title: "Chain-of-thought prompting",
    color: "#3b82f6",
    text: "Wei et al. show that adding worked examples with intermediate steps to the prompt makes large models dramatically better at math word problems — and that the effect only appears at scale. Reasoning becomes a prompting technique.",
  },
  {
    year: "May 2022",
    title: '"Let\'s think step by step"',
    color: "#3b82f6",
    text: "Kojima et al. discover zero-shot CoT: a single magic sentence appended to the question elicits step-by-step reasoning with no examples at all. GSM8K accuracy of GPT-3 jumps from ~11% to ~41%.",
  },
  {
    year: "Mar 2023",
    title: "Self-consistency & tree search",
    color: "#8b5cf6",
    text: "Sample many chains and take a majority vote (self-consistency); explore alternative steps with lookahead (Tree of Thoughts); score each step with process reward models. Inference-time compute becomes a dial you can turn.",
  },
  {
    year: "Sep 2024",
    title: "OpenAI o1",
    color: "#f59e0b",
    text: '"Trained to think before responding." The first production model with a long private chain of thought learned via reinforcement learning. AIME accuracy goes from 12% (GPT-4o) to 74% — and keeps climbing with more thinking time.',
  },
  {
    year: "Jan 2025",
    title: "DeepSeek-R1",
    color: "#ef4444",
    text: "An open model matching o1, with a published recipe: GRPO reinforcement learning on verifiable rewards. R1-Zero shows reflection and self-correction emerging from RL alone — no examples of thinking were ever shown to it.",
  },
  {
    year: "2025",
    title: "Distillation & tiny thinkers",
    color: "#10b981",
    text: "R1's traces fine-tune small open models that outperform much larger ones (R1-Distill). The s1 paper reaches o1-preview-level math with just 1,000 curated examples plus budget forcing. Reasoning becomes affordable.",
  },
  {
    year: "2025–26",
    title: "Hybrid & adaptive thinking",
    color: "#06b6d4",
    text: "Qwen3 toggles thinking on/off per request; Claude exposes extended-thinking budgets; GPT-5 routes between fast and deliberate modes; gpt-oss ships low/medium/high reasoning effort. Research shifts to when and how much to think (DAPO, Dr. GRPO, GSPO refine the training math).",
  },
];

const ReasoningTimelineDemo = () => {
  const [sel, setSel] = useState(3);
  const ev = EVENTS[sel];

  return (
    <DemoCard
      title="Four years from prompt trick to product"
      caption="Click each milestone. Notice the arc: a prompting discovery (blue) becomes an inference-time method (purple), then a training objective (orange/red), then a commodity (green/cyan)."
    >
      <div className="flex flex-wrap gap-1.5 mb-4">
        {EVENTS.map((e, i) => (
          <button
            key={i}
            onClick={() => setSel(i)}
            className={`px-2 py-1 rounded-md text-xs font-semibold border transition-all ${
              sel === i
                ? "text-white border-transparent"
                : "border-base-300 text-base-content/70 hover:border-base-content/40"
            }`}
            style={sel === i ? { backgroundColor: e.color } : {}}
          >
            {e.year}
          </button>
        ))}
      </div>
      <div
        className="p-4 rounded-lg border-l-4 bg-base-200/50"
        style={{ borderLeftColor: ev.color }}
      >
        <div className="font-bold text-base-content mb-1">
          {ev.year} — {ev.title}
        </div>
        <p className="text-sm text-base-content/80 m-0">{ev.text}</p>
      </div>
    </DemoCard>
  );
};

export default ReasoningTimelineDemo;
