import React, { useEffect, useRef, useState } from "react";
import DemoCard from "./DemoCard";

// Prefill vs decode animation: prompt tokens light up in a single parallel
// pass, then output tokens appear strictly one forward pass at a time.
const PROMPT = ["Explain", "why", "the", "sky", "is", "blue", "in", "one", "line", ":"];
const OUTPUT = ["Sunlight", "scatters", "off", "air", "molecules,", "and", "blue", "scatters", "most", "."];

const PrefillDecodeDemo = () => {
  const [phase, setPhase] = useState("idle"); // idle | prefill | decode | done
  const [decoded, setDecoded] = useState(0);
  const [passes, setPasses] = useState(0);
  const timers = useRef([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const play = () => {
    clear();
    setPhase("prefill");
    setDecoded(0);
    setPasses(0);
    // one parallel pass over the whole prompt
    timers.current.push(
      setTimeout(() => {
        setPasses(1);
        setPhase("decode");
        OUTPUT.forEach((_, i) => {
          timers.current.push(
            setTimeout(() => {
              setDecoded(i + 1);
              setPasses(2 + i);
              if (i === OUTPUT.length - 1) setPhase("done");
            }, 600 * (i + 1))
          );
        });
      }, 1200)
    );
  };

  return (
    <DemoCard
      title="Prefill vs decode"
      caption="The ten prompt tokens cost ONE forward pass (they're all known, so they run in parallel). The ten output tokens cost TEN passes — each must wait for the previous token to be chosen. Same token count, 10× the passes."
    >
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={play}
          disabled={phase === "prefill" || phase === "decode"}
          className="px-4 py-1.5 rounded-full text-xs font-bold bg-primary text-primary-content disabled:opacity-50"
        >
          ▶ run
        </button>
        <span className="font-mono text-xs text-base-content/70">
          forward passes: <span className="text-primary font-bold">{passes}</span>
        </span>
        <span
          className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
            phase === "prefill"
              ? "bg-emerald-500 text-white"
              : phase === "decode"
              ? "bg-amber-500 text-white"
              : "bg-base-200 text-base-content/60"
          }`}
        >
          {phase === "idle" ? "ready" : phase}
        </span>
      </div>

      <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
        prompt — prefill (parallel)
      </div>
      <div className="flex flex-wrap gap-1 mb-4">
        {PROMPT.map((w, i) => (
          <span
            key={i}
            className={`px-2 py-1 rounded font-mono text-xs transition-all duration-500 ${
              phase === "idle"
                ? "bg-base-200 text-base-content/50"
                : "bg-emerald-500/20 text-base-content border border-emerald-500/50"
            }`}
          >
            {w}
          </span>
        ))}
      </div>

      <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-amber-600">
        response — decode (one pass per token)
      </div>
      <div className="flex flex-wrap gap-1 min-h-[2.2rem]">
        {OUTPUT.slice(0, decoded).map((w, i) => (
          <span
            key={i}
            className="px-2 py-1 rounded font-mono text-xs bg-amber-500/20 text-base-content border border-amber-500/50"
          >
            {w}
          </span>
        ))}
        {phase === "decode" && (
          <span className="px-2 py-1 rounded font-mono text-xs bg-base-200 text-base-content/40 animate-pulse">
            …
          </span>
        )}
      </div>
    </DemoCard>
  );
};

export default PrefillDecodeDemo;
