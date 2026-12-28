import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The classic exam computation: dimensions of a tf-idf matrix with
// unigrams and bigrams over a tiny corpus.
const CORPUS = [
  "the dog chased the cat",
  "the cat climbed a tree",
];

const tokenize = (s) => s.split(" ");

const TfidfDemo = () => {
  const [useBigrams, setUseBigrams] = useState(true);

  const uniSet = new Set();
  const biSet = new Set();
  CORPUS.forEach((doc) => {
    const toks = tokenize(doc);
    toks.forEach((t) => uniSet.add(t));
    for (let i = 0; i < toks.length - 1; i++) biSet.add(`${toks[i]} ${toks[i + 1]}`);
  });

  const unis = [...uniSet];
  const bis = [...biSet];
  const cols = useBigrams ? unis.length + bis.length : unis.length;

  return (
    <DemoCard
      title="Size the TF-IDF matrix"
      caption="The exam asks exactly this: given D documents and an (1,2) n-gram range, the matrix is D × (unique unigrams + unique bigrams). Count them — duplicates like the repeated ‘the’ count once."
    >
      <div className="grid gap-1.5 mb-3">
        {CORPUS.map((d, i) => (
          <div key={i} className="p-2 rounded bg-base-200/60 font-mono text-sm">
            doc {i + 1}: “{d}”
          </div>
        ))}
      </div>

      <label className="flex items-center gap-2 mb-3 cursor-pointer">
        <input
          type="checkbox"
          className="toggle toggle-primary toggle-sm"
          checked={useBigrams}
          onChange={(e) => setUseBigrams(e.target.checked)}
        />
        <span className="text-sm">
          Include bigrams — n-gram range (1, 2)
        </span>
      </label>

      <div className="mb-3">
        <div className="text-xs font-bold mb-1">
          Unique unigrams ({unis.length}):
        </div>
        <div className="flex flex-wrap gap-1 mb-2">
          {unis.map((u) => (
            <span key={u} className="text-[11px] px-2 py-0.5 rounded-full bg-primary/15 border border-primary/30 font-mono">
              {u}
            </span>
          ))}
        </div>
        {useBigrams && (
          <>
            <div className="text-xs font-bold mb-1">
              Unique bigrams ({bis.length}):
            </div>
            <div className="flex flex-wrap gap-1">
              {bis.map((b) => (
                <span key={b} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary/15 border border-secondary/30 font-mono">
                  {b}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-3 rounded-lg border border-success/40 bg-success/10 text-sm font-mono text-center">
        matrix = {CORPUS.length} docs × {useBigrams ? `(${unis.length} + ${bis.length})` : unis.length} terms ={" "}
        <span className="font-bold">
          ({CORPUS.length}, {cols})
        </span>
      </div>
    </DemoCard>
  );
};

export default TfidfDemo;
