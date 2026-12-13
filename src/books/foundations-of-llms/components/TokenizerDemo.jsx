import React, { useState } from "react";
import DemoCard from "./DemoCard";

// A toy subword vocabulary in priority order (longest-ish, most "merged"
// first) — enough to make greedy longest-match splitting feel like BPE.
const SUBWORDS = [
  "tokenization", "transformer", "attention", "language", "learning",
  "embedding", "model", "token", "ization", "ation", "tion", "sion",
  "ing", "ness", "ment", "able", "ible", "ize", "ise", "est", "ers",
  "er", "ed", "ly", "un", "re", "pre", "dis", "over", "under", "out",
  "the", "and", "cat", "sat", "low", "old", "fine", "new", "play",
  "work", "read", "write", "run", "walk", "talk", "build", "learn",
  "teach", "train", "predict", "word", "text", "data", "deep",
];

const PALETTE = [
  "bg-blue-500", "bg-emerald-500", "bg-violet-500", "bg-amber-500",
  "bg-rose-500", "bg-cyan-600", "bg-fuchsia-500", "bg-lime-600",
];

// Greedy longest-match split of a single word into subword pieces,
// falling back to single characters (exactly the BPE fallback story).
const splitSubword = (word) => {
  const pieces = [];
  let rest = word.toLowerCase();
  while (rest.length > 0) {
    let matched = null;
    for (const sw of SUBWORDS) {
      if (rest.startsWith(sw) && (matched === null || sw.length > matched.length)) {
        matched = sw;
      }
    }
    if (matched) {
      pieces.push(matched);
      rest = rest.slice(matched.length);
    } else {
      pieces.push(rest[0]);
      rest = rest.slice(1);
    }
  }
  return pieces;
};

const tokenize = (text, mode) => {
  const words = text.split(/\s+/).filter(Boolean);
  if (mode === "word") return words;
  if (mode === "char") return [...text.replace(/\s+/g, " ")].map((c) => (c === " " ? "␣" : c));
  return words.flatMap(splitSubword);
};

const MODES = [
  { id: "word", label: "Word" },
  { id: "subword", label: "Subword (BPE-style)" },
  { id: "char", label: "Character" },
];

const TokenizerDemo = () => {
  const [text, setText] = useState("The transformer is learning tokenization");
  const [mode, setMode] = useState("subword");

  const tokens = tokenize(text, mode);

  return (
    <DemoCard
      title="Tokenizer playground"
      caption="Each colored chip is one token — one row in the embedding table, one unit of cost. Try a made-up word like “untokenizable” and watch subword mode break it into familiar pieces."
    >
      <input
        type="text"
        value={text}
        maxLength={80}
        onChange={(e) => setText(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border border-base-300 bg-base-200 text-base-content font-mono text-sm focus:outline-none focus:border-primary"
        placeholder="Type something..."
      />

      <div className="flex gap-2 my-4 flex-wrap">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
              mode === m.id
                ? "bg-primary text-primary-content"
                : "bg-base-200 text-base-content hover:bg-base-300"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 min-h-12 p-3 rounded-lg bg-base-200">
        {tokens.map((t, i) => (
          <span
            key={i}
            className={`px-2 py-0.5 rounded text-white font-mono text-sm ${PALETTE[i % PALETTE.length]}`}
          >
            {t}
          </span>
        ))}
      </div>

      <p className="mt-3 text-sm font-semibold text-base-content">
        {tokens.length} token{tokens.length === 1 ? "" : "s"}
        <span className="font-normal text-base-content/60">
          {" "}— {mode === "word" && "compact, but every new word needs its own vocabulary entry"}
          {mode === "subword" && "the balance modern LLMs use: common chunks stay whole, rare words decompose"}
          {mode === "char" && "tiny vocabulary, but sequences get long and letters carry no meaning"}
        </span>
      </p>
    </DemoCard>
  );
};

export default TokenizerDemo;
