import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Consolidation done well merges duplicates, resolves contradictions, and
// extracts patterns. Consolidation done again abstracts away the detail a
// later question needs. Zhang et al. (2026) measured exactly this arc:
// memory utility rises, then falls — sometimes below having no memory at all.
const RAW = [
  { id: 1, date: "Mar 3", text: "User prefers TypeScript. Deploy target is Vercel." },
  { id: 2, date: "Mar 10", text: "User switched deploy target to Cloudflare Workers — Vercel cold starts were too slow." },
  { id: 3, date: "Mar 12", text: "User prefers TypeScript. Uses pnpm, not npm." },
  { id: 4, date: "Mar 18", text: "Cloudflare deploy failed on the 1 MB bundle limit; user split the worker into two." },
  { id: 5, date: "Mar 20", text: "User raised the 1 MB limit again while asking about adding an analytics SDK." },
];

const STAGES = [
  {
    label: "Raw episodes",
    tag: "5 entries · verbatim",
    memories: RAW.map((r) => ({ text: `[${r.date}] ${r.text}`, kind: "raw" })),
    answer: {
      ok: true,
      text: "Yes — episodes 4 and 5 give the exact limit (1 MB) and the fact the worker was already split. A 400 KB SDK likely fits, but check the current bundle size.",
    },
    note: "Everything is here, but it's five entries and two of them say the same thing. This is what consolidation is supposed to fix.",
  },
  {
    label: "After one consolidation pass",
    tag: "4 entries · duplicates merged, contradiction resolved, pattern extracted",
    memories: [
      { text: "Tooling: TypeScript, pnpm (not npm).", kind: "merged", src: "merged from ep. 1, 3" },
      { text: "Deploy target: Cloudflare Workers (was Vercel until Mar 10 — cold starts too slow).", kind: "resolved", src: "ep. 2 supersedes ep. 1" },
      { text: "Worker is split into two to stay under Cloudflare's 1 MB bundle limit.", kind: "kept", src: "ep. 4" },
      { text: "Pattern: the 1 MB limit recurs — check bundle size before adding any dependency.", kind: "pattern", src: "extracted from ep. 4, 5" },
    ],
    answer: {
      ok: true,
      text: "Yes — the 1 MB limit and the split are both preserved, and the extracted pattern now flags the check proactively. Strictly better than the raw episodes.",
    },
    note: "This is the good case, and it's real: fewer tokens, no contradiction, a rule the agent didn't have before. Dreaming, SAGE, Memory Bank consolidation, and Auto-Dreamer all target exactly this.",
  },
  {
    label: "After a second pass",
    tag: "2 entries · abstracted for compactness",
    memories: [
      { text: "Tooling: TS + pnpm.", kind: "merged", src: "re-merged" },
      { text: "Deploy: Cloudflare Workers; keep bundles small.", kind: "lossy", src: "re-abstracted from 3 entries" },
    ],
    answer: {
      ok: false,
      text: "Can't say. \"Keep bundles small\" doesn't contain the number. The agent no longer knows the limit is 1 MB, or that the worker was already split — both were abstracted away as redundant detail.",
    },
    note: "Same underlying episodes, one more update. The specific fact a later question needed is gone, and the memory is now worse than the raw episodes were. Zhang et al. found GPT-5.4 failing 54% of ARC-AGI problems it had previously solved without memory, for exactly this reason.",
  },
];

const KIND_STYLE = {
  raw: "border-base-300 bg-base-200/40",
  merged: "border-info/50 bg-info/10",
  resolved: "border-success/50 bg-success/10",
  kept: "border-base-300 bg-base-200/40",
  pattern: "border-secondary/50 bg-secondary/10",
  lossy: "border-error/50 bg-error/10",
};

const MemoryConsolidationDemo = () => {
  const [stage, setStage] = useState(0);
  const s = STAGES[stage];

  return (
    <DemoCard
      title="Consolidation: the arc from useful to faulty"
      caption='Test question at every stage: "Will adding a 400 KB analytics SDK to the worker fit?" Consolidation is not monotonically good — the second pass throws away the only fact that answers it.'
    >
      <div className="flex gap-1.5 flex-wrap mb-3">
        {STAGES.map((st, i) => (
          <button
            key={i}
            onClick={() => setStage(i)}
            className={`btn btn-xs ${stage === i ? "btn-primary" : "btn-outline"}`}
          >
            {st.label}
          </button>
        ))}
      </div>

      <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-1.5">
        memory store · {s.tag}
      </div>
      <div className="space-y-1.5 mb-3">
        {s.memories.map((m, i) => (
          <div key={i} className={`p-2 rounded-lg border text-[12px] ${KIND_STYLE[m.kind]}`}>
            <div>{m.text}</div>
            {m.src && <div className="text-[10px] text-base-content/50 mt-0.5 font-mono">{m.src}</div>}
          </div>
        ))}
      </div>

      <div
        className={`rounded-lg border p-2.5 text-[12px] ${
          s.answer.ok ? "border-success/50 bg-success/10" : "border-error/50 bg-error/10"
        }`}
      >
        <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-0.5">
          can the agent answer the test question? {s.answer.ok ? "✓ yes" : "✗ no"}
        </div>
        {s.answer.text}
      </div>

      <p className="text-xs text-base-content/60 mt-2">{s.note}</p>

      {stage === 2 && (
        <p className="text-xs text-base-content/70 mt-2">
          The fix the paper recommends is not "don't consolidate" — pass one was
          genuinely better. It's: keep the raw episodes as primary evidence rather
          than deleting them, and <em>gate</em> consolidation explicitly instead of
          running it after every interaction. Their episodic-only control doubled the
          accuracy of forced consolidation. That is exactly the bi-temporal rule from
          earlier in this chapter — old facts get closed off, never erased — applied
          to the consolidation step itself.
        </p>
      )}
    </DemoCard>
  );
};

export default MemoryConsolidationDemo;
