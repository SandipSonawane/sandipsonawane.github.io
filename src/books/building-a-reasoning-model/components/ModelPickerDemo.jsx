import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Three questions in, one deployment recommendation out.
const Q = [
  {
    key: "task",
    label: "What is the task?",
    opts: [
      { id: "lookup", label: "Lookup / extraction / classification" },
      { id: "writing", label: "Writing & transformation" },
      { id: "verifiable", label: "Multi-step, checkable (math, code, data)" },
      { id: "open", label: "Open-ended analysis & planning" },
    ],
  },
  {
    key: "latency",
    label: "Latency & volume profile?",
    opts: [
      { id: "interactive", label: "Interactive (user waits)" },
      { id: "batch", label: "High-volume batch" },
      { id: "critical", label: "Latency-critical (<1s)" },
    ],
  },
  {
    key: "stakes",
    label: "Cost of a wrong answer?",
    opts: [
      { id: "low", label: "Low (easily caught / cheap)" },
      { id: "high", label: "High (money, safety, trust)" },
    ],
  },
];

const recommend = (a) => {
  if (a.latency === "critical")
    return {
      pick: "Standard model, thinking off",
      why: "Sub-second budgets rule out deliberation. Use a fast non-reasoning model (or a hybrid with thinking disabled); buy reliability with retrieval, templates, and validation outside the model.",
    };
  if (a.task === "lookup")
    return {
      pick: "Standard model" + (a.stakes === "high" ? " + output validation" : ""),
      why: "Recall-shaped work gains nothing from chains of thought (Chapter 3's flat row). Spend your error budget on retrieval quality and schema validation, not thinking tokens.",
    };
  if (a.task === "verifiable")
    return {
      pick:
        a.stakes === "high"
          ? "Reasoning model + tools + verifier, high effort"
          : "Reasoning model, medium effort" + (a.latency === "batch" ? ", batched off-peak" : ""),
      why:
        a.stakes === "high"
          ? "Checkable + high stakes is the home game: let it think, give it a code interpreter, verify every output mechanically, and consider best-of-N on the hardest items."
          : "Checkable domains love deliberation. Medium effort captures most of the curve; add verification as a cheap safety net.",
    };
  if (a.task === "open")
    return {
      pick: a.stakes === "high" ? "Reasoning model, high effort + human review" : "Hybrid model, router or medium effort",
      why:
        a.stakes === "high"
          ? "No verifier exists for strategy memos — deliberation raises quality but can't guarantee it. Keep a human in the loop; treat the chain as a draft, not an audit trail (Chapter 11)."
          : "Mixed-depth queries suit a hybrid: route easy ones to fast mode, let hard ones think. Watch the overthinking tax on your easy traffic.",
    };
  return {
    pick: "Standard model" + (a.stakes === "high" ? " + reasoning fallback" : ", thinking off"),
    why: "Fluency tasks are pattern work — a non-reasoning model is cheaper and just as good. For high stakes, escalate flagged cases to a reasoning pass instead of paying for thinking on every request.",
  };
};

const ModelPickerDemo = () => {
  const [ans, setAns] = useState({ task: "verifiable", latency: "interactive", stakes: "low" });
  const rec = recommend(ans);

  return (
    <DemoCard
      title="Which model, how much thinking?"
      caption="A decision procedure distilled from the whole book: match deliberation to task shape (does it decompose? can it be checked?), latency budget, and error cost. The most common production mistake in 2026 is not too little reasoning — it's paying the thinking tax on traffic that never needed it."
    >
      <div className="space-y-3 mb-4">
        {Q.map((q) => (
          <div key={q.key}>
            <div className="text-xs font-semibold mb-1.5">{q.label}</div>
            <div className="flex gap-1.5 flex-wrap">
              {q.opts.map((o) => (
                <button key={o.id}
                  onClick={() => setAns({ ...ans, [q.key]: o.id })}
                  className={`btn btn-xs ${ans[q.key] === o.id ? "btn-primary" : "btn-outline"}`}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-lg border-l-4 border-success bg-success/5">
        <div className="text-[10px] uppercase tracking-widest font-bold text-success mb-1">
          Recommendation
        </div>
        <div className="font-bold text-sm mb-1">{rec.pick}</div>
        <p className="text-xs text-base-content/75 m-0">{rec.why}</p>
      </div>
    </DemoCard>
  );
};

export default ModelPickerDemo;
