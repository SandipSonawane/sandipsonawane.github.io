import React, { useState } from "react";
import DemoCard from "./DemoCard";

// HippoRAG's core mechanism: seed Personalized PageRank at the query's
// entities and let mass propagate through the graph. Nodes reached by a
// real path outrank nodes that merely look similar but aren't connected.
const NODES = {
  seed: { label: "HippoRAG paper", desc: "named directly in the query" },
  mid: { label: "OSU NLP Group", desc: "AUTHORED_BY the seed" },
  answer: { label: "NeurIPS 2024", desc: "PRESENTED_AT, 2 hops from the seed" },
  distractor: { label: "ACL 2024", desc: "lexically similar (\"a conference\") but no path from the seed" },
};

// mass at [seed, mid, answer, distractor] after 0, 1, 2 iterations
const ITER_MASS = [
  [1.0, 0, 0, 0],
  [0.55, 0.4, 0, 0],
  [0.4, 0.32, 0.24, 0],
];

const PersonalizedPageRankDemo = () => {
  const [iter, setIter] = useState(0);
  const mass = ITER_MASS[iter];
  const keys = ["seed", "mid", "answer", "distractor"];

  return (
    <DemoCard
      title="Personalized PageRank finds the multi-hop answer"
      caption='Query: "Which conference did the researchers behind the HippoRAG paper present it at?" — reachability beats surface similarity. ACL 2024 "sounds like" a plausible answer to a question about conferences; NeurIPS 2024 actually is one, reached in two hops.'
    >
      <div className="space-y-2 mb-3">
        {keys.map((k) => (
          <div key={k}>
            <div className="flex justify-between text-xs font-semibold mb-0.5">
              <span>
                {NODES[k].label}{" "}
                <span className="font-normal text-base-content/50">— {NODES[k].desc}</span>
              </span>
              <span className="font-mono">{mass[keys.indexOf(k)].toFixed(2)}</span>
            </div>
            <div className="h-2.5 rounded-full bg-base-200 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${k === "distractor" ? "bg-error/60" : k === "answer" ? "bg-success" : "bg-info"}`}
                style={{ width: `${mass[keys.indexOf(k)] * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => setIter(Math.min(2, iter + 1))} disabled={iter >= 2} className="btn btn-xs btn-primary">
          Propagate one hop
        </button>
        <button onClick={() => setIter(0)} className="btn btn-xs btn-ghost">Reset</button>
        <span className="text-xs text-base-content/50">iteration {iter}/2</span>
      </div>

      {iter === 2 && (
        <p className="text-xs text-base-content/70 mt-2">
          After 2 hops, NeurIPS 2024 has real PageRank mass because a path actually
          reaches it. ACL 2024 has none — it never receives any mass, no matter how
          many iterations run, because nothing connects it to the seed. A pure
          embedding-similarity search would have scored ACL 2024 competitively;
          the graph doesn't.
        </p>
      )}
    </DemoCard>
  );
};

export default PersonalizedPageRankDemo;
