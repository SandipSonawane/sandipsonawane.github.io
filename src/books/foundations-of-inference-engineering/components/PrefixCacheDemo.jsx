import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Prefix caching: four requests sharing a system prompt (and some sharing
// chat history). Toggle the cache and watch prefill work and TTFT collapse.
const SYSTEM = 1200; // tokens
const HISTORY = 2400;
const REQS = [
  { name: "user A, turn 1", parts: [SYSTEM, 0, 180] },
  { name: "user A, turn 2", parts: [SYSTEM, HISTORY, 95] },
  { name: "user B, turn 1", parts: [SYSTEM, 0, 240] },
  { name: "user A, turn 3", parts: [SYSTEM, HISTORY + 600, 60] },
];

// prefill speed assumption for TTFT estimate
const TOKS_PER_MS = 12; // ~12k prompt tokens/sec on one H100 for a 70B

const PrefixCacheDemo = () => {
  const [cached, setCached] = useState(false);

  // with caching: system prompt computed once; each user's history reused
  // from earlier turns. We mark which spans are cache hits per request.
  const seen = new Set();
  const rows = REQS.map((r) => {
    const [sys, hist, fresh] = r.parts;
    let hit = 0;
    let miss = 0;
    if (cached) {
      hit += seen.has("sys") ? sys : 0;
      miss += seen.has("sys") ? 0 : sys;
      seen.add("sys");
      // history: longest previously-seen prefix counts as hit
      const seenHist = [...seen]
        .filter((k) => k.startsWith("h"))
        .map((k) => Number(k.slice(1)))
        .reduce((a, b) => Math.max(a, b), 0);
      hit += Math.min(hist, seenHist);
      miss += Math.max(0, hist - seenHist);
      if (hist) seen.add(`h${hist}`);
    } else {
      miss = sys + hist;
    }
    miss += fresh;
    return { ...r, hit, miss, ttft: miss / TOKS_PER_MS };
  });

  const totalMiss = rows.reduce((a, r) => a + r.miss, 0);
  const totalAll = REQS.reduce((a, r) => a + r.parts[0] + r.parts[1] + r.parts[2], 0);
  const maxTokens = Math.max(...REQS.map((r) => r.parts[0] + r.parts[1] + r.parts[2]));

  return (
    <DemoCard
      title="Prefix caching"
      caption="Four requests against the same assistant: a 1,200-token system prompt plus growing chat history. Green spans are KV-cache hits — tokens whose keys and values already sit in GPU memory and cost zero prefill. Multi-turn chat is ~90% re-reading; caching makes it ~90% free."
    >
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setCached((c) => !c)}
          className={`px-4 py-1.5 rounded-full text-xs font-bold ${
            cached ? "bg-emerald-600 text-white" : "bg-base-300 text-base-content"
          }`}
        >
          prefix cache: {cached ? "ON" : "OFF"}
        </button>
        <span className="font-mono text-xs text-base-content/70">
          prefill computed: {totalMiss.toLocaleString()} /{" "}
          {totalAll.toLocaleString()} tokens
        </span>
      </div>

      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="flex justify-between text-[10px] font-mono text-base-content/60 mb-0.5">
              <span>{r.name}</span>
              <span>
                TTFT ≈{" "}
                <span className={r.ttft < 100 ? "text-emerald-600 font-bold" : "text-base-content"}>
                  {r.ttft.toFixed(0)} ms
                </span>
              </span>
            </div>
            <div
              className="flex h-4 rounded overflow-hidden bg-base-200"
              style={{ width: `${((r.hit + r.miss) / maxTokens) * 100}%` }}
            >
              {r.hit > 0 && (
                <div
                  className="bg-emerald-500/70 h-4"
                  style={{ width: `${(r.hit / (r.hit + r.miss)) * 100}%` }}
                />
              )}
              <div
                className="bg-rose-500/70 h-4"
                style={{ width: `${(r.miss / (r.hit + r.miss)) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex gap-4 text-[10px] font-mono text-base-content/60">
        <span>
          <span className="text-emerald-600 font-bold">■</span> cache hit (free)
        </span>
        <span>
          <span className="text-rose-500 font-bold">■</span> must prefill
        </span>
      </div>
    </DemoCard>
  );
};

export default PrefixCacheDemo;
