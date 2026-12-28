import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A hand-crafted next-token tree: at each step the "model" offers a
// probability distribution over candidate continuations. Clicking a word
// commits it and reveals the next distribution — generation, one token
// at a time.
const TREE = {
  prompt: "The cat sat on the",
  options: [
    { token: "mat", p: 0.42 },
    { token: "sofa", p: 0.21 },
    { token: "windowsill", p: 0.14 },
    { token: "keyboard", p: 0.09 },
    { token: "moon", p: 0.02 },
  ],
  next: {
    mat: {
      options: [
        { token: ",", p: 0.38 },
        { token: "and", p: 0.27 },
        { token: "all", p: 0.12 },
        { token: "purring", p: 0.08 },
      ],
      next: {
        and: {
          options: [
            { token: "purred", p: 0.34 },
            { token: "fell", p: 0.28 },
            { token: "watched", p: 0.17 },
            { token: "refused", p: 0.06 },
          ],
        },
        ",": {
          options: [
            { token: "watching", p: 0.31 },
            { token: "ignoring", p: 0.22 },
            { token: "waiting", p: 0.19 },
            { token: "plotting", p: 0.07 },
          ],
        },
        all: {
          options: [
            { token: "day", p: 0.55 },
            { token: "morning", p: 0.24 },
            { token: "afternoon", p: 0.13 },
          ],
        },
        purring: {
          options: [
            { token: "softly", p: 0.46 },
            { token: "loudly", p: 0.27 },
            { token: "contentedly", p: 0.18 },
          ],
        },
      },
    },
    sofa: {
      options: [
        { token: "cushion", p: 0.33 },
        { token: "and", p: 0.29 },
        { token: "again", p: 0.15 },
        { token: "armrest", p: 0.11 },
      ],
    },
    windowsill: {
      options: [
        { token: "watching", p: 0.41 },
        { token: "in", p: 0.25 },
        { token: "and", p: 0.18 },
      ],
    },
    keyboard: {
      options: [
        { token: "and", p: 0.36 },
        { token: "while", p: 0.24 },
        { token: "deleting", p: 0.16 },
      ],
    },
    moon: {
      options: [
        { token: "?", p: 0.44 },
        { token: "...", p: 0.31 },
        { token: "somehow", p: 0.12 },
      ],
    },
  },
};

const Bar = ({ token, p, onPick }) => (
  <button
    onClick={onPick}
    className="flex items-center gap-3 w-full group"
    title={`Pr("${token}") = ${p.toFixed(2)}`}
  >
    <span className="w-28 shrink-0 text-right font-mono text-sm text-base-content group-hover:text-primary group-hover:font-bold truncate">
      {token}
    </span>
    <span className="flex-1 h-6 rounded bg-base-200 overflow-hidden">
      <span
        className="block h-full rounded bg-primary/70 group-hover:bg-primary transition-all duration-300"
        style={{ width: `${p * 100}%` }}
      />
    </span>
    <span className="w-12 shrink-0 font-mono text-xs text-base-content/60">
      {(p * 100).toFixed(0)}%
    </span>
  </button>
);

const NextTokenDemo = () => {
  const [picked, setPicked] = useState([]);

  // Walk the tree along the picked tokens to find the current node.
  let node = TREE;
  for (const tok of picked) {
    node = node.next?.[tok];
  }
  const finished = !node?.options;

  return (
    <DemoCard
      title="A language model is a next-word guesser"
      caption="Click a word to commit it. The model re-reads the longer context and produces a fresh distribution — that loop is all text generation is."
    >
      <p className="font-mono text-base sm:text-lg mb-4 leading-relaxed text-base-content">
        <span className="opacity-60">{TREE.prompt}</span>
        {picked.map((t, i) => (
          <span key={i} className="text-primary font-bold">
            {" "}
            {t}
          </span>
        ))}
        <span className="inline-block w-2.5 h-5 ml-1 bg-primary animate-pulse align-middle" />
      </p>

      {finished ? (
        <p className="text-sm text-base-content/70 italic">
          End of this demo&apos;s tiny tree — a real model never runs out of
          options.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {node.options.map(({ token, p }) => (
            <Bar
              key={token}
              token={token}
              p={p}
              onPick={() => setPicked([...picked, token])}
            />
          ))}
        </div>
      )}

      {picked.length > 0 && (
        <button
          onClick={() => setPicked([])}
          className="mt-4 px-4 py-1.5 text-xs font-semibold rounded-full bg-base-200 hover:bg-base-300 text-base-content"
        >
          ↺ Reset
        </button>
      )}
    </DemoCard>
  );
};

export default NextTokenDemo;
