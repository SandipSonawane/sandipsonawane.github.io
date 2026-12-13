import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Step through GraphRAG-style extraction: an LLM pulls entities and
// relations from a chunk, then "gleans" — is asked whether it missed
// anything — for one or more extra passes before the graph is finalized.
const STEPS = [
  {
    tag: "chunk",
    title: "Source chunk",
    body: '"NimbleParts, a robotics parts supplier founded in 2018, was acquired by Acme Robotics in March 2024. The deal was led by Acme\'s VP of Corporate Development, Raj Patel."',
  },
  {
    tag: "extract",
    title: "Extraction pass 1",
    body: "entities: NimbleParts (Org), Acme Robotics (Org), Raj Patel (Person, title: VP Corporate Development)\nrelations: (Acme Robotics)-ACQUIRED{date: Mar 2024}->(NimbleParts), (Raj Patel)-WORKS_AT->(Acme Robotics)",
  },
  {
    tag: "gleam",
    title: "Gleaning check",
    body: 'Prompt: "MANY entities and relations were missed in the last extraction. Answer YES or NO." → model answers YES',
    note: "This is GraphRAG's actual technique for improving recall on dense chunks: re-ask rather than trust one pass.",
  },
  {
    tag: "extract",
    title: "Extraction pass 2",
    body: "additional relation found: (NimbleParts)-FOUNDED_IN->(2018)",
  },
  {
    tag: "gleam",
    title: "Gleaning check",
    body: 'Same prompt again → model answers NO',
    note: "Passes stop here — either the model says nothing's left, or a max-gleanings cap (usually 1–2) is hit regardless.",
  },
  {
    tag: "final",
    title: "Graph fragment for this chunk",
    body: "3 nodes, 3 edges — ready to merge into the running graph. Entity resolution (next section) happens after every chunk in the corpus has gone through this same loop.",
  },
];

const TAG_STYLE = {
  chunk: "border-base-300 bg-base-200/40",
  extract: "border-info/50 bg-info/10",
  gleam: "border-warning/50 bg-warning/10",
  final: "border-success/50 bg-success/10",
};

const ExtractionPipelineDemo = () => {
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="Chunk to graph, one pass at a time"
      caption="One chunk, run through extraction plus gleaning. Multiply this loop by every chunk in the corpus and you have the raw, unresolved graph GraphRAG and LightRAG both start from."
    >
      {STEPS.slice(0, shown).map((s, i) => (
        <div key={i} className={`p-2.5 mb-2 rounded-lg border text-sm ${TAG_STYLE[s.tag]}`}>
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
            {s.title}
          </div>
          <div className="text-[12.5px] font-mono whitespace-pre-line">{s.body}</div>
          {s.note && <div className="text-xs text-base-content/60 mt-1">{s.note}</div>}
        </div>
      ))}

      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={() => setShown(Math.min(STEPS.length, shown + 1))}
          disabled={shown >= STEPS.length}
          className="btn btn-xs btn-primary"
        >
          Next step
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">
          Reset
        </button>
        <span className="text-xs text-base-content/50">
          step {shown}/{STEPS.length}
        </span>
      </div>
    </DemoCard>
  );
};

export default ExtractionPipelineDemo;
