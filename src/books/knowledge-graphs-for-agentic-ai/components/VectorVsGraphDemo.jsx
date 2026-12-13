import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Same corpus, two question shapes. A specific question is a fair fight —
// vector search wins on latency. A thematic question exposes the actual
// failure mode: there is no chunk "similar to" a question about everything.
const CORPUS = "50 internal engineering postmortems (Jan–Dec 2025)";

const MODES = {
  specific: {
    label: "Specific question",
    query: "Which postmortem describes a stale Redis lock causing double-charging?",
    vector: {
      verdict: "win",
      text: "Top-1 chunk: \"POSTMORTEM-0231 — stale Redis lock on the checkout key allowed two workers to both mark the order paid, double-charging the customer.\"",
      note: "The query and the answer share vocabulary — \"Redis lock\", \"double-charg-\". Cosine similarity does exactly its job.",
    },
    graph: {
      verdict: "also works, more overhead",
      text: "Local search fans out from the \"Redis lock\" entity, finds the same postmortem plus its linked \"checkout-service\" and \"payments-worker\" nodes.",
      note: "Correct, but you paid for a graph traversal to answer a question a plain index already had covered.",
    },
  },
  thematic: {
    label: "Thematic question",
    query: "What are the recurring root causes across all our postmortems this year?",
    vector: {
      verdict: "fail",
      text: "Top-5 chunks: five postmortems that happen to contain the literal words \"root cause\" near the top of the doc.",
      note: "No chunk is \"similar to\" a question about the whole corpus — because the answer isn't in any one chunk. Vector search returns a plausible-looking but arbitrary sample.",
    },
    graph: {
      verdict: "win",
      text: "Community summary (pre-computed over all 50 docs): \"3 clusters dominate — cache/concurrency bugs (19), deploy & rollback gaps (14), third-party API failures (11).\"",
      note: "The community summary was built by reading everything once, offline. The question is answered from a map, not a search.",
    },
  },
};

const VectorVsGraphDemo = () => {
  const [mode, setMode] = useState("thematic");
  const m = MODES[mode];

  return (
    <DemoCard
      title="Same corpus, two question shapes"
      caption={`Corpus: ${CORPUS}. Vector search retrieves what's similar to the question; a graph can retrieve what's connected to the answer, at the cost of an index built ahead of time.`}
    >
      <div className="flex gap-2 mb-3">
        {Object.entries(MODES).map(([key, cfg]) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`btn btn-xs ${mode === key ? "btn-primary" : "btn-outline"}`}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      <div className="text-sm font-mono p-3 rounded-lg bg-base-200 mb-3">
        <span className="font-bold">Q:</span> "{m.query}"
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {[
          { key: "vector", label: "Vector search (top-k chunks)", data: m.vector },
          { key: "graph", label: "Graph (local / community)", data: m.graph },
        ].map(({ key, label, data }) => (
          <div
            key={key}
            className={`rounded-lg border p-2.5 text-[12px] ${
              data.verdict === "win"
                ? "border-success/50 bg-success/10"
                : data.verdict === "fail"
                ? "border-error/50 bg-error/10"
                : "border-warning/50 bg-warning/10"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-[11px] uppercase tracking-wide">{label}</span>
              <span className="text-[10px] font-bold uppercase">
                {data.verdict === "win" ? "✓ works" : data.verdict === "fail" ? "✗ fails" : "~ overkill"}
              </span>
            </div>
            <div className="font-mono text-[11px] mb-1.5">{data.text}</div>
            <p className="text-base-content/60">{data.note}</p>
          </div>
        ))}
      </div>
    </DemoCard>
  );
};

export default VectorVsGraphDemo;
