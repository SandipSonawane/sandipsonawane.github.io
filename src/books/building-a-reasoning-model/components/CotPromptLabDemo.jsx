import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Strategy × task-difficulty grid with representative accuracies and
// token costs (stylized from the CoT prompting literature).
const STRATEGIES = [
  {
    name: "Direct answer",
    prompt: "Q: {question}\nA: The answer is",
    tokens: 15,
    acc: { fact: 92, math: 34, puzzle: 8 },
    note: "Cheapest and fine for recall — collapses on multi-step problems.",
  },
  {
    name: "Zero-shot CoT",
    prompt: "Q: {question}\nA: Let's think step by step.",
    tokens: 180,
    acc: { fact: 91, math: 68, puzzle: 31 },
    note: "One magic sentence buys most of the gain. No examples needed.",
  },
  {
    name: "Few-shot CoT",
    prompt: "Q: <example 1>\nA: <worked steps…> ✓\nQ: <example 2>\nA: <worked steps…> ✓\nQ: {question}\nA:",
    tokens: 220,
    acc: { fact: 92, math: 78, puzzle: 42 },
    note: "Worked examples also teach the FORMAT — easier answer extraction.",
  },
  {
    name: "Plan, then solve",
    prompt: "Q: {question}\nA: First, devise a plan. Then carry it out step by step, and verify the result.",
    tokens: 260,
    acc: { fact: 90, math: 75, puzzle: 48 },
    note: "Explicit plan-execute-verify structure helps most on deep problems.",
  },
];

const TASKS = [
  { id: "fact", label: "Recall (1 step)", q: "What is the capital of Australia?" },
  { id: "math", label: "Word problem (~3 steps)", q: "A shirt costs $25 and is 20% off, plus 8% tax. Final price?" },
  { id: "puzzle", label: "Logic puzzle (~8 steps)", q: "Four friends, four houses, five clues — who lives where?" },
];

const CotPromptLabDemo = () => {
  const [task, setTask] = useState("math");
  const [sel, setSel] = useState(1);
  const t = TASKS.find((x) => x.id === task);

  return (
    <DemoCard
      title="The prompting lab"
      caption="Stylized accuracies in the spirit of the CoT literature. Two lessons: on recall tasks every strategy ties (thinking buys nothing but tokens), and on multi-step tasks the gap between direct answering and any CoT variant dwarfs the gaps among CoT variants."
    >
      <div className="flex gap-1.5 flex-wrap mb-3">
        {TASKS.map((x) => (
          <button key={x.id} onClick={() => setTask(x.id)}
            className={`btn btn-xs ${task === x.id ? "btn-primary" : "btn-outline"}`}>
            {x.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5 mb-3">
        {STRATEGIES.map((s, i) => (
          <button key={s.name} onClick={() => setSel(i)}
            className={`w-full flex items-center gap-2 p-1 rounded-lg border text-left transition-all ${
              sel === i ? "border-primary bg-primary/5" : "border-transparent hover:border-base-300"
            }`}>
            <span className="w-32 shrink-0 text-xs font-semibold">{s.name}</span>
            <div className="flex-1 h-4 bg-base-200 rounded overflow-hidden">
              <div className="h-full rounded transition-all duration-300"
                style={{ width: `${s.acc[task]}%`, backgroundColor: i === 0 ? "#9ca3af" : "#3b82f6" }} />
            </div>
            <span className="w-10 font-mono text-xs">{s.acc[task]}%</span>
            <span className="w-20 font-mono text-[10px] text-base-content/50 text-right">
              ~{s.tokens} tok
            </span>
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg bg-base-200/60 text-xs">
        <div className="font-bold mb-1">{STRATEGIES[sel].name}</div>
        <pre className="whitespace-pre-wrap font-mono text-[11px] bg-base-100 p-2 rounded border border-base-300 mb-1.5">
          {STRATEGIES[sel].prompt.replace("{question}", t.q)}
        </pre>
        <p className="m-0 text-base-content/70">{STRATEGIES[sel].note}</p>
      </div>
    </DemoCard>
  );
};

export default CotPromptLabDemo;
