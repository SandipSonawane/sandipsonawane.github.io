import React, { useEffect, useMemo, useRef, useState } from "react";
import DemoCard from "./DemoCard";

// Four ways through the same 64-token answer, measured in the only unit the
// memory floor cares about: weight-streams (one full read of the model).
//   AR        — one token per weight-stream.
//   chain     — EAGLE-style: k sequential draft passes, then one verify.
//   block     — DFlash/DSpark-style: the whole block drafted in ONE cheap
//               pass, then one verify. Draft cost stops growing with k.
//   diffusion — a diffusion LLM: a block of b tokens refined in s denoising
//               passes. Fastest, but a different model — no exactness proof.
const N = 64;
const CHAIN_DRAFT_COST = 0.06; // one light draft layer per drafted token
const BLOCK_DRAFT_COST = 0.12; // one small diffusion drafter pass per block
const STEP_MS = 25; // one weight-stream of a 70B FP8 model, TP=2 (Ch. 12)

const expTokens = (a, k) => (a >= 1 ? k + 1 : (1 - a ** (k + 1)) / (1 - a));

const DecodeRaceDemo = () => {
  const [alpha, setAlpha] = useState(0.75);
  const [k, setK] = useState(4);
  const [b, setB] = useState(16);
  const [s, setS] = useState(4);
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef(null);

  // tokens produced per weight-stream (expected), and whether output is exact
  const lanes = useMemo(() => {
    const chainE = expTokens(alpha, k) / (1 + k * CHAIN_DRAFT_COST);
    const blockE = expTokens(alpha, b) / (1 + BLOCK_DRAFT_COST);
    return [
      { id: "ar", name: "autoregressive", rate: 1, exact: "exact", color: "bg-base-content/50",
        note: "one token per weight-stream — the memory floor, undiluted" },
      { id: "chain", name: `chain draft (k=${k})`, rate: chainE, exact: "lossless",
        color: "bg-amber-500/80",
        note: `E[(1−α^${k + 1})/(1−α)] = ${expTokens(alpha, k).toFixed(2)} tokens per round, paid with ${k} draft passes` },
      { id: "block", name: `block draft (b=${b})`, rate: blockE, exact: "lossless",
        color: "bg-primary/80",
        note: `${expTokens(alpha, b).toFixed(2)} tokens per round; the whole block drafted in one pass, so the draft tax is flat` },
      { id: "diff", name: `diffusion LLM (b=${b}, s=${s})`, rate: b / s, exact: "different model",
        color: "bg-emerald-500/80",
        note: `${b} tokens per ${s} denoising passes — each pass is prefill-shaped, so it rides the compute roof` },
    ];
  }, [alpha, k, b, s]);

  const streamsNeeded = (rate) => Math.ceil(N / rate);
  const maxStreams = Math.max(...lanes.map((l) => streamsNeeded(l.rate)));

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setRunning(false);
  };
  useEffect(() => stop, []);
  useEffect(() => { stop(); setTick(0); }, [alpha, k, b, s]);

  const play = () => {
    stop();
    setTick(0);
    setRunning(true);
    timer.current = setInterval(() => {
      setTick((t) => {
        if (t + 1 >= maxStreams) { stop(); return maxStreams; }
        return t + 1;
      });
    }, 120);
  };

  return (
    <DemoCard
      title="Four ways through 64 tokens"
      caption="Every lane pays the same toll per tick: one weight-stream, the memory floor of Chapter 2. What differs is how many tokens each weight-stream buys. Chain drafts pay a draft pass per drafted token; block drafters (DFlash, DSpark) draft the whole block in one pass, so their optimal k is much larger; a diffusion LLM refines a block in a few passes but is a different model with no lossless guarantee. Drop α to see the drafters fall back toward the floor — and the diffusion lane not care."
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 mb-3">
        <div>
          <label className="block text-[11px] font-semibold mb-1">
            acceptance α = <span className="font-mono text-primary">{alpha.toFixed(2)}</span>
          </label>
          <input type="range" min="0.3" max="0.95" step="0.05" value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-[11px] font-semibold mb-1">
            chain length k = <span className="font-mono text-primary">{k}</span>
          </label>
          <input type="range" min="1" max="8" step="1" value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-[11px] font-semibold mb-1">
            block size b = <span className="font-mono text-primary">{b}</span>
          </label>
          <input type="range" min="4" max="32" step="4" value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
        <div>
          <label className="block text-[11px] font-semibold mb-1">
            denoise passes s = <span className="font-mono text-primary">{s}</span>
          </label>
          <input type="range" min="1" max="8" step="1" value={s}
            onChange={(e) => setS(Number(e.target.value))}
            className="range range-xs range-primary w-full" />
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <button onClick={play} disabled={running}
          className="px-4 py-1.5 rounded-full text-xs font-bold bg-primary text-primary-content disabled:opacity-50">
          ▶ race
        </button>
        <span className="font-mono text-xs text-base-content/70">
          weight-streams: <span className="text-primary font-bold">{tick}</span>
          <span className="text-base-content/40"> · {(tick * STEP_MS).toFixed(0)} ms at {STEP_MS} ms/stream</span>
        </span>
      </div>

      <div className="space-y-2.5">
        {lanes.map((l) => {
          const done = Math.min(N, Math.floor(l.rate * tick));
          const need = streamsNeeded(l.rate);
          return (
            <div key={l.id}>
              <div className="flex justify-between items-baseline mb-0.5">
                <span className="text-xs font-bold">
                  {l.name}{" "}
                  <span className={`text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded ${
                    l.exact === "different model" ? "bg-emerald-500/15 text-emerald-700" : "bg-base-200 text-base-content/60"
                  }`}>{l.exact}</span>
                </span>
                <span className="font-mono text-[10px] text-base-content/60">
                  {l.rate.toFixed(2)} tok/stream · {need} streams · {(1000 / (STEP_MS * need / N)).toFixed(0)} tok/s per user
                </span>
              </div>
              <div className="flex gap-px h-4">
                {Array.from({ length: N }, (_, i) => (
                  <div key={i}
                    className={`flex-1 rounded-sm transition-colors duration-150 ${i < done ? l.color : "bg-base-200"}`} />
                ))}
              </div>
              <div className="text-[10px] text-base-content/55 leading-4 mt-0.5">{l.note}</div>
            </div>
          );
        })}
      </div>
    </DemoCard>
  );
};

export default DecodeRaceDemo;
