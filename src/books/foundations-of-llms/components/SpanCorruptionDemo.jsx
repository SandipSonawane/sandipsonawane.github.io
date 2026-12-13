import React, { useState } from "react";
import DemoCard from "./DemoCard";

// T5's span-corruption objective, re-rolled live: random spans get replaced
// by sentinel tokens in the encoder input, and the decoder must emit the
// sentinels with the missing words.
const WORDS = ["Thank", "you", "for", "inviting", "me", "to", "your", "party", "last", "week"];
const SENTINELS = ["<X>", "<Y>", "<Z>"];

// Deterministic spans for a given roll.
const pickSpans = (seed) => {
  let s = seed * 7919 + 1;
  const rand = (n) => {
    s = (s * 9301 + 49297) % 233280;
    return Math.floor((s / 233280) * n);
  };
  const start1 = 1 + rand(3);
  const len1 = 1 + rand(2);
  const start2 = start1 + len1 + 1 + rand(Math.max(1, WORDS.length - (start1 + len1 + 2) - 1));
  const len2 = Math.min(1 + rand(2), WORDS.length - start2 - 1);
  return [
    { start: start1, len: len1 },
    { start: start2, len: Math.max(1, len2) },
  ];
};

const SpanCorruptionDemo = () => {
  const [roll, setRoll] = useState(0);

  const spans = pickSpans(roll);
  const inSpan = (i) => spans.findIndex((sp) => i >= sp.start && i < sp.start + sp.len);

  // Encoder input: words with each span collapsed to one sentinel.
  const input = [];
  for (let i = 0; i < WORDS.length; i++) {
    const k = inSpan(i);
    if (k === -1) input.push({ w: WORDS[i] });
    else if (i === spans[k].start) input.push({ w: SENTINELS[k], sentinel: true });
  }
  // Decoder target: sentinel, then the words it hid, for each span.
  const target = [];
  spans.forEach((sp, k) => {
    target.push({ w: SENTINELS[k], sentinel: true });
    for (let i = sp.start; i < sp.start + sp.len; i++) target.push({ w: WORDS[i], hidden: true });
  });
  target.push({ w: SENTINELS[2], sentinel: true });

  const chip = (t, i) => (
    <span
      key={i}
      className={`px-1.5 py-0.5 rounded font-mono text-sm ${
        t.sentinel
          ? "bg-amber-500/25 text-amber-700 dark:text-amber-400 font-bold"
          : t.hidden
            ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400"
            : "bg-base-200 text-base-content"
      }`}
    >
      {t.w}
    </span>
  );

  return (
    <DemoCard
      title="T5's training game: span corruption"
      caption="Random spans vanish from the encoder's input, each replaced by one sentinel token; the decoder must produce each sentinel followed by exactly the words it hid. Re-roll to see how every sentence yields many different training examples — masked language modeling's idea, adapted for a model that writes."
    >
      <div className="flex flex-col gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-base-content/50 mb-1.5">
            original sentence
          </p>
          <div className="flex flex-wrap gap-1">
            {WORDS.map((w, i) => (
              <span key={i} className={`px-1.5 py-0.5 rounded font-mono text-sm ${
                inSpan(i) !== -1 ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 line-through decoration-emerald-700/40" : "bg-base-200 text-base-content"
              }`}>
                {w}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-base-content/50 mb-1.5">
            encoder input (corrupted)
          </p>
          <div className="flex flex-wrap gap-1">{input.map(chip)}</div>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-base-content/50 mb-1.5">
            decoder target (what training demands)
          </p>
          <div className="flex flex-wrap gap-1">{target.map(chip)}</div>
        </div>
      </div>

      <button
        onClick={() => setRoll((r) => r + 1)}
        className="mt-4 px-4 py-1.5 text-xs font-bold rounded-full bg-primary text-primary-content hover:opacity-90"
      >
        🎲 Re-roll the spans
      </button>
    </DemoCard>
  );
};

export default SpanCorruptionDemo;
