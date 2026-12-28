import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A classification head on top of a frozen LLM: pick a task and an input,
// watch the pooled hidden vector feed a tiny linear head. The freeze-level
// toggle shows what's actually trainable in each regime (8B base model).
const TASKS = {
  sentiment: {
    label: "Sentiment",
    labels: ["positive", "negative", "neutral"],
    examples: [
      { text: "This product exceeded every expectation!", probs: [0.91, 0.03, 0.06] },
      { text: "Arrived broken and support never replied.", probs: [0.02, 0.93, 0.05] },
      { text: "It does what the box says.", probs: [0.21, 0.08, 0.71] },
    ],
  },
  reward: {
    label: "Reward model",
    labels: ["score"],
    examples: [
      { text: "Q: capital of France? A: Paris — happy to explain more.", score: 0.87 },
      { text: "Q: capital of France? A: idk google it", score: -1.42 },
      { text: "Q: capital of France? A: The capital is Paris.", score: 0.41 },
    ],
  },
  topic: {
    label: "Ticket routing",
    labels: ["billing", "bug report", "feature request"],
    examples: [
      { text: "I was charged twice this month.", probs: [0.94, 0.04, 0.02] },
      { text: "App crashes when I open settings.", probs: [0.03, 0.92, 0.05] },
      { text: "Please add a dark mode!", probs: [0.02, 0.07, 0.91] },
    ],
  },
};

const FREEZE = {
  head: { label: "head only (linear probe)", trainable: "~12K", note: "backbone frozen ❄ — minutes to train, no forgetting possible" },
  lora: { label: "head + LoRA", trainable: "~40M", note: "backbone edited via adapters — the usual production recipe" },
  full: { label: "full fine-tune", trainable: "8B", note: "every weight moves — best ceiling, biggest cost and forgetting risk" },
};

// Deterministic pseudo hidden-vector for display.
const hVec = (seed) =>
  Array.from({ length: 12 }, (_, k) => Math.sin(seed * 3.1 + k * 1.27));

const heat = (v) => {
  const t = Math.max(0, Math.min(1, (v + 1) / 2));
  return `rgb(${Math.round(59 + t * 180)},${Math.round(130 - t * 62)},${Math.round(246 - t * 178)})`;
};

const ClassificationHeadDemo = () => {
  const [task, setTask] = useState("sentiment");
  const [ex, setEx] = useState(0);
  const [freeze, setFreeze] = useState("head");

  const t = TASKS[task];
  const example = t.examples[ex];
  const vec = hVec(ex + task.length);

  return (
    <DemoCard
      title="A head on frozen shoulders"
      caption="The whole 8-billion-parameter tower runs as a frozen feature extractor; only the highlighted pieces train. The head reads the LAST token's hidden vector (causal models pool there — it's the only position that has seen everything; encoders use [CLS] instead). A reward model is exactly this with one output: a scalar score."
    >
      <div className="flex gap-x-5 gap-y-2 flex-wrap mb-3">
        <div className="flex gap-1.5">
          {Object.entries(TASKS).map(([k, v]) => (
            <button key={k} onClick={() => { setTask(k); setEx(0); }}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                task === k ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
              }`}>
              {v.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {Object.entries(FREEZE).map(([k, v]) => (
            <button key={k} onClick={() => setFreeze(k)}
              className={`px-3 py-1 rounded-full text-xs ${
                freeze === k ? "bg-secondary text-secondary-content font-semibold" : "bg-base-200 text-base-content hover:bg-base-300"
              }`}>
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-semibold text-base-content mb-1.5">input:</p>
      <div className="flex flex-col gap-1.5 mb-4">
        {t.examples.map((e, i) => (
          <button key={i} onClick={() => setEx(i)}
            className={`text-left px-3 py-1.5 rounded-lg border font-mono text-xs transition-colors ${
              ex === i ? "border-primary bg-primary/10 text-base-content" : "border-base-300 text-base-content/60 hover:border-base-content/40"
            }`}>
            “{e.text}”
          </button>
        ))}
      </div>

      {/* pipeline */}
      <div className="flex items-center gap-2 flex-wrap mb-4">
        <div className={`px-3 py-2 rounded-lg border text-center ${freeze === "head" ? "border-base-300 opacity-60" : "border-secondary"}`}>
          <div className="font-mono text-xs text-base-content">8B transformer</div>
          <div className="text-[9px] text-base-content/60">
            {freeze === "head" ? "❄ frozen" : freeze === "lora" ? "❄ + 🔥 LoRA adapters" : "🔥 all trainable"}
          </div>
        </div>
        <span className="text-base-content/40">→</span>
        <div className="flex flex-col items-center">
          <div className="flex gap-px">
            {vec.map((v, i) => (
              <div key={i} className="w-3 h-5 rounded-sm" style={{ backgroundColor: heat(v) }} title={v.toFixed(2)} />
            ))}
          </div>
          <span className="text-[9px] text-base-content/60 mt-0.5">last-token vector (12 of 4096 dims)</span>
        </div>
        <span className="text-base-content/40">→</span>
        <div className="px-3 py-2 rounded-lg border border-emerald-500 text-center">
          <div className="font-mono text-xs text-emerald-600 font-bold">🔥 head W</div>
          <div className="text-[9px] text-base-content/60">[4096 × {t.labels.length}]</div>
        </div>
        <span className="text-base-content/40">→</span>

        {task === "reward" ? (
          <div className="font-mono text-sm">
            score ={" "}
            <span className={`font-bold text-lg ${example.score > 0.5 ? "text-emerald-600" : example.score > 0 ? "text-amber-600" : "text-rose-500"}`}>
              {example.score.toFixed(2)}
            </span>
          </div>
        ) : (
          <div className="flex flex-col gap-1 min-w-36">
            {t.labels.map((lab, i) => (
              <div key={lab} className="flex items-center gap-1.5">
                <span className="w-24 text-right font-mono text-[10px] text-base-content">{lab}</span>
                <div className="w-20 h-3.5 rounded bg-base-200 overflow-hidden">
                  <div className={`h-full rounded ${example.probs[i] === Math.max(...example.probs) ? "bg-emerald-500" : "bg-primary/50"}`}
                    style={{ width: `${example.probs[i] * 100}%` }} />
                </div>
                <span className="font-mono text-[9px] text-base-content/60">{(example.probs[i] * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-base-content/70">
        trainable parameters: <span className="font-mono font-bold text-primary">{FREEZE[freeze].trainable}</span>
        <span className="text-base-content/50"> — {FREEZE[freeze].note}</span>
      </p>
    </DemoCard>
  );
};

export default ClassificationHeadDemo;
