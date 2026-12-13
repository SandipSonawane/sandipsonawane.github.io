import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Toggle priorities on, watch the ranking change. Every framework here
// was covered in an earlier chapter — this is a recap, not new claims.
const PRIORITIES = [
  { key: "global", label: "Thematic / corpus-wide questions" },
  { key: "cheap", label: "Low indexing cost" },
  { key: "incremental", label: "Frequent document updates" },
  { key: "multimodal", label: "Tables, images, equations" },
  { key: "domainStrict", label: "Domain-critical, low hallucination tolerance" },
];

const FRAMEWORKS = [
  { name: "Plain vector search (baseline)", chapter: 1, global: false, cheap: true, incremental: true, multimodal: false, domainStrict: false, complexity: 0 },
  { name: "LightRAG", chapter: 7, note: "absorbed RAG-Anything in May 2026 — multimodal is now built in", global: true, cheap: true, incremental: true, multimodal: true, domainStrict: false, complexity: 2 },
  { name: "HippoRAG", chapter: 8, global: false, cheap: true, incremental: true, multimodal: false, domainStrict: false, complexity: 2 },
  { name: "LazyGraphRAG", chapter: 6, note: "never shipped in the open-source library — Microsoft Discovery only", global: true, cheap: true, incremental: false, multimodal: false, domainStrict: false, complexity: 3 },
  { name: "GraphRAG", chapter: 4, note: "in maintenance mode: bug fixes and CVEs only, no new features", global: true, cheap: false, incremental: false, multimodal: false, domainStrict: false, complexity: 4 },
  { name: "KAG", chapter: 8, global: false, cheap: false, incremental: false, multimodal: false, domainStrict: true, complexity: 4 },
];

const FrameworkCompareDemo = () => {
  const [active, setActive] = useState(["multimodal"]);

  const toggle = (key) =>
    setActive((a) => (a.includes(key) ? a.filter((k) => k !== key) : [...a, key]));

  const ranked = [...FRAMEWORKS]
    .map((f) => ({ ...f, score: active.filter((k) => f[k]).length }))
    .sort((a, b) => b.score - a.score || a.complexity - b.complexity);
  const topScore = ranked[0]?.score ?? 0;

  return (
    <DemoCard
      title="Which framework fits your constraints?"
      caption="Toggle the priorities that matter for your corpus. Ties break toward the simpler option — including the vector-search baseline, on purpose: Chapter 11's 'Is GraphRAG even needed?' is the reminder to measure against it before reaching for anything below. Status notes are current as of September 2026."
    >
      <div className="flex gap-1.5 flex-wrap mb-3">
        {PRIORITIES.map((p) => (
          <button
            key={p.key}
            onClick={() => toggle(p.key)}
            className={`btn btn-xs ${active.includes(p.key) ? "btn-primary" : "btn-outline"}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {ranked.map((f) => (
        <div
          key={f.name}
          className={`flex items-center justify-between p-2 mb-1.5 rounded-lg border text-[12px] ${
            active.length > 0 && f.score === topScore && topScore > 0
              ? "border-success/50 bg-success/10"
              : "border-base-300 bg-base-200/30"
          }`}
        >
          <div>
            <span className="font-bold">{f.name}</span>{" "}
            <span className="text-base-content/40">— Ch. {f.chapter}</span>
            {f.note && (
              <div className="text-[10px] text-base-content/50 mt-0.5">{f.note}</div>
            )}
          </div>
          <div className="font-mono text-base-content/60">
            {active.length > 0 ? `${f.score}/${active.length} matched` : "—"}
          </div>
        </div>
      ))}
    </DemoCard>
  );
};

export default FrameworkCompareDemo;
