import React, { useEffect, useRef, useState } from "react";
import DemoCard from "./DemoCard";

// Streaming latency simulator: animates a token stream with configurable
// TTFT and ITL so the reader can *feel* the difference between the two
// metrics instead of just reading their definitions.
const RESPONSE =
  "Inference is the process of running a trained model on new input — every token you see arrives one forward pass at a time .".split(" ");

const TokenStreamDemo = () => {
  const [ttft, setTtft] = useState(800);
  const [itl, setItl] = useState(50);
  const [shown, setShown] = useState(-1); // -1 = idle, 0..n = streaming
  const [elapsed, setElapsed] = useState(0);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const play = () => {
    clearTimers();
    setShown(0);
    setElapsed(0);
    const t0 = performance.now();
    const tick = setInterval(
      () => setElapsed(Math.round(performance.now() - t0)),
      50
    );
    timers.current.push(tick);
    RESPONSE.forEach((_, i) => {
      const at = ttft + i * itl;
      timers.current.push(
        setTimeout(() => {
          setShown(i + 1);
          if (i === RESPONSE.length - 1) clearInterval(tick);
        }, at)
      );
    });
  };

  const e2e = ttft + (RESPONSE.length - 1) * itl;
  const streaming = shown >= 0 && shown < RESPONSE.length;

  return (
    <DemoCard
      title="Streaming latency simulator"
      caption="Same response, two very different knobs. High TTFT feels like a frozen app; high ITL feels like a slow typist. Try TTFT 2500/ITL 20 vs TTFT 200/ITL 120 — identical total time, completely different experience."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-4">
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            time to first token (TTFT) ={" "}
            <span className="font-mono text-primary">{ttft} ms</span>
          </label>
          <input
            type="range"
            min="100"
            max="4000"
            step="100"
            value={ttft}
            onChange={(e) => setTtft(Number(e.target.value))}
            className="range range-xs range-primary w-full"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-base-content mb-1">
            inter-token latency (ITL) ={" "}
            <span className="font-mono text-primary">{itl} ms</span>
          </label>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={itl}
            onChange={(e) => setItl(Number(e.target.value))}
            className="range range-xs range-primary w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <button
          onClick={play}
          disabled={streaming}
          className="px-4 py-1.5 rounded-full text-xs font-bold bg-primary text-primary-content disabled:opacity-50"
        >
          {streaming ? "streaming…" : "▶ send request"}
        </button>
        <span className="font-mono text-xs text-base-content/70">
          {shown >= 0 ? `${elapsed} ms` : "idle"}
        </span>
      </div>

      <div className="min-h-[7rem] p-3 rounded-lg bg-base-200 text-sm leading-7">
        {shown === -1 && (
          <span className="text-base-content/40 italic">
            Press “send request” to watch the stream arrive…
          </span>
        )}
        {shown === 0 && (
          <span className="inline-flex items-center gap-2 text-base-content/50 italic">
            <span className="loading loading-dots loading-xs" /> waiting for
            first token (prefill running)
          </span>
        )}
        {shown > 0 &&
          RESPONSE.slice(0, shown).map((w, i) => (
            <span
              key={i}
              className="inline-block mr-1 px-1 rounded bg-primary/10 text-base-content"
            >
              {w}
            </span>
          ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">TTFT</div>
          <div className="text-primary font-bold text-sm">{ttft} ms</div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">per-user speed</div>
          <div className="text-primary font-bold text-sm">
            {(1000 / itl).toFixed(0)} tok/s
          </div>
        </div>
        <div className="p-2 rounded-lg bg-base-200">
          <div className="text-base-content/60">
            e2e ({RESPONSE.length} tokens)
          </div>
          <div className="text-primary font-bold text-sm">
            {(e2e / 1000).toFixed(2)} s
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default TokenStreamDemo;
