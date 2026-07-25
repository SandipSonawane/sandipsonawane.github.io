import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Descend the community hierarchy one level at a time, spending context
// only on the branch that matters. Token counts are illustrative, sized
// to the 50-doc / 1.2M-token corpus from Chapter 4's pipeline demo.
const CORPUS_TOKENS = 1200000;
const FLAT_TOPK_TOKENS = 6000;

const STEPS = [
  {
    title: "Question arrives",
    body: '"What are the recurring root causes across all our postmortems?"',
    spend: 0,
    note: "Nothing loaded yet. Every token from here is a deliberate choice.",
  },
  {
    title: "Level 2 — read the 7 root summaries",
    body: "7 top-level community summaries, ~120 tokens each. The agent reads all of them and picks one branch: \"reliability & incidents\".",
    spend: 840,
    note: "This is the whole corpus, at the coarsest possible resolution, for less than a thousand tokens.",
  },
  {
    title: "Level 1 — descend one branch only",
    body: "5 child summaries under \"reliability & incidents\", ~180 tokens each. The other 6 root branches are never opened.",
    spend: 900,
    note: "The savings compound here: 6/7 of the corpus is now permanently out of scope, and it cost 840 tokens to decide that.",
  },
  {
    title: "Level 0 — the leaf communities that matter",
    body: "6 leaf-community summaries, ~150 tokens each: cache/concurrency, deploy gaps, third-party APIs.",
    spend: 900,
    note: "Now the agent has specific, named causes — still without having read a single source document.",
  },
  {
    title: "Source chunks — only for citation",
    body: "3 postmortem chunks pulled to ground and cite the claims, ~300 tokens each.",
    spend: 900,
    note: "Raw text enters the window last, and only where a citation requires it (Chapter 13, milestone 7).",
  },
];

const trim = (s) => s.replace(/\.0$/, "");
const fmt = (n) =>
  n >= 1000000
    ? `${trim((n / 1000000).toFixed(1))}M`
    : n >= 1000
    ? `${trim((n / 1000).toFixed(1))}k`
    : String(n);

const ProgressiveDisclosureDemo = () => {
  const [shown, setShown] = useState(1);
  const visible = STEPS.slice(0, shown);
  const spent = visible.reduce((a, s) => a + s.spend, 0);
  const done = shown === STEPS.length;

  const bars = [
    { label: "Stuff the whole corpus", value: CORPUS_TOKENS, cls: "bg-error" },
    { label: "Flat top-k vector RAG (k=20)", value: FLAT_TOPK_TOKENS, cls: "bg-warning" },
    { label: "Progressive disclosure (this run)", value: Math.max(spent, 1), cls: "bg-success" },
  ];
  const maxBar = Math.max(...bars.map((b) => b.value));

  return (
    <DemoCard
      title="Descending the hierarchy instead of filling the window"
      caption="The community hierarchy from Chapter 5 was built to make Global search affordable. It turns out to be a progressive-disclosure ladder too: each level is a cheap summary the agent reads to decide which single branch is worth opening next."
    >
      {visible.map((s, i) => (
        <div key={i} className="p-2.5 mb-2 rounded-lg border border-base-300 bg-base-200/40 text-sm">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
              {s.title}
            </span>
            <span className="font-mono text-[10px] text-base-content/50">
              {s.spend === 0 ? "—" : `+${s.spend} tok`}
            </span>
          </div>
          <div className="text-[12.5px]">{s.body}</div>
          <div className="text-xs text-base-content/60 mt-1">{s.note}</div>
        </div>
      ))}

      <div className="flex items-center gap-3 mb-3">
        <button
          onClick={() => setShown(Math.min(STEPS.length, shown + 1))}
          disabled={done}
          className="btn btn-xs btn-primary"
        >
          Descend a level
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
          Reset
        </button>
        <span className="text-xs text-base-content/50">
          context spent: <span className="font-mono font-bold">{fmt(spent)}</span> tokens
        </span>
      </div>

      {done && (
        <>
          {bars.map((b) => (
            <div key={b.label} className="mb-2">
              <div className="flex justify-between text-xs font-semibold mb-0.5">
                <span>{b.label}</span>
                <span className="font-mono">{fmt(b.value)} tok</span>
              </div>
              <div className="h-2.5 rounded-full bg-base-200 overflow-hidden">
                <div className={`h-full ${b.cls}`} style={{ width: `${Math.max(0.4, (b.value / maxBar) * 100)}%` }} />
              </div>
            </div>
          ))}
          <p className="text-xs text-base-content/60 mt-2">
            Roughly 340x less context than stuffing the corpus, and about 40%
            less than a flat top-k retrieval — while reasoning over all 50
            documents rather than the 20 chunks that happened to embed near the
            query. The win here isn't only the token count: every token loaded
            was chosen by a decision the agent had already made, so none of it
            is competing for attention with 5,000 tokens of near-miss chunks.
          </p>
        </>
      )}
    </DemoCard>
  );
};

export default ProgressiveDisclosureDemo;
