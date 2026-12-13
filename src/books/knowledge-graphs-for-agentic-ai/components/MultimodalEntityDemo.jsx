import React, { useState } from "react";
import DemoCard from "./DemoCard";

// RAG-Anything's core reframing: a table, an image, and an equation
// aren't attachments to the text around them — they become graph
// entities in their own right, connected to the same entities the
// surrounding text mentions.
const STEPS = [
  {
    title: "Source page",
    body: 'A financial report page: a paragraph about APAC growth, a table "Q3 2024 Revenue by Region", a bar chart image, and a CAGR formula.',
  },
  {
    title: "Modality-specific parsing",
    body: "Text → NER as usual (Chapter 3). Table → parsed into structured rows/columns. Image → captioned and OCR'd. Equation → parsed into LaTeX plus its variable definitions.",
    note: "Four different extraction paths, because a table and a photo need fundamentally different processing — this is RAG-Anything's actual engineering surface area.",
  },
  {
    title: "Each modality becomes a graph entity",
    body: "TableEntity(\"Q3 2024 Revenue by Region\"), ImageEntity(\"Regional growth chart\"), EquationEntity(\"CAGR formula\") — inserted into the same graph as the text entities, not stored separately as attachments.",
    note: "This is the reframing the RAG-Anything paper describes explicitly: content as interconnected knowledge entities, not isolated data types bolted onto text.",
  },
  {
    title: "Connected to the surrounding text entities",
    body: "TableEntity —DESCRIBES→ \"APAC region\", TableEntity —FOR_PERIOD→ \"Q3 2024\", EquationEntity —PROJECTS_GROWTH_FOR→ \"APAC region\"",
  },
  {
    title: "A query that needs two modalities at once",
    body: '"What was APAC\'s Q3 revenue, and how does it compare to the CAGR formula\'s projected growth?" — answerable in one retrieval pass, because both the table and the equation are one hop from the same "APAC region" entity.',
    note: "A text-only pipeline would need the table's number and the equation's formula to somehow land in the same chunk. Here they don't have to — they're connected by the graph instead.",
  },
];

const MultimodalEntityDemo = () => {
  const [shown, setShown] = useState(1);

  return (
    <DemoCard
      title="A table and an equation join the graph"
      caption="Every framework through Chapter 10 assumed the corpus was text. RAG-Anything's contribution is treating non-text content as first-class graph entities instead of quietly dropping it or reducing it to a caption."
    >
      {STEPS.slice(0, shown).map((s, i) => (
        <div key={i} className="p-2.5 mb-2 rounded-lg border border-base-300 bg-base-200/40 text-sm">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">{s.title}</div>
          <div className="text-[12.5px]">{s.body}</div>
          {s.note && <div className="text-xs text-base-content/60 mt-1">{s.note}</div>}
        </div>
      ))}
      <div className="flex items-center gap-3 mt-2">
        <button onClick={() => setShown(Math.min(STEPS.length, shown + 1))} disabled={shown >= STEPS.length} className="btn btn-xs btn-primary">
          Next step
        </button>
        <button onClick={() => setShown(1)} className="btn btn-xs btn-ghost">Reset</button>
        <span className="text-xs text-base-content/50">step {shown}/{STEPS.length}</span>
      </div>
    </DemoCard>
  );
};

export default MultimodalEntityDemo;
