import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Two encoder pretraining games in one demo: BERT's fill-in-the-blank
// (click a mask to see the model's distribution) and ELECTRA's
// spot-the-fake (click the replaced token).
const MLM_SENTENCE = [
  { t: "The" }, { t: "early" },
  { t: "[MASK]", truth: "bird", dist: [["bird", 0.62], ["riser", 0.15], ["train", 0.09], ["worm", 0.05], ["morning", 0.03]] },
  { t: "catches" }, { t: "the" },
  { t: "[MASK]", truth: "worm", dist: [["worm", 0.71], ["bus", 0.08], ["prize", 0.07], ["eye", 0.05], ["fish", 0.03]] },
  { t: "." },
];

const ELECTRA_SENTENCE = [
  { t: "The" }, { t: "boy" }, { t: "spent" },
  { t: "decades", fake: true, original: "hours" },
  { t: "working" }, { t: "on" }, { t: "toys" }, { t: "." },
];

const MlmDemo = () => {
  const [tab, setTab] = useState("mlm");
  const [openMask, setOpenMask] = useState(null);
  const [guess, setGuess] = useState(null);

  return (
    <DemoCard
      title="Play the encoder's training games"
      caption="Fill-in-the-blank is BERT's masked language modeling — note how the model leans on context from BOTH sides of each blank. Spot-the-fake is ELECTRA's game: every token gets judged, so every token teaches."
    >
      <div className="flex gap-2 mb-4">
        <button onClick={() => { setTab("mlm"); setGuess(null); }}
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            tab === "mlm" ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
          }`}>
          Fill the blank (BERT)
        </button>
        <button onClick={() => { setTab("electra"); setOpenMask(null); }}
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            tab === "electra" ? "bg-primary text-primary-content" : "bg-base-200 text-base-content hover:bg-base-300"
          }`}>
          Spot the fake (ELECTRA)
        </button>
      </div>

      {tab === "mlm" && (
        <>
          <p className="font-mono text-base leading-loose">
            <span className="px-1.5 py-0.5 mr-1 rounded bg-base-300 text-base-content/60 text-xs">[CLS]</span>
            {MLM_SENTENCE.map((w, i) =>
              w.dist ? (
                <button key={i}
                  onClick={() => setOpenMask(openMask === i ? null : i)}
                  className={`px-1.5 py-0.5 mx-0.5 rounded font-bold transition-colors ${
                    openMask === i
                      ? "bg-primary text-primary-content"
                      : "bg-amber-500/20 text-amber-700 dark:text-amber-400 hover:bg-amber-500/40"
                  }`}>
                  {openMask === i ? w.truth : "[MASK]"}
                </button>
              ) : (
                <span key={i} className="mx-0.5">{w.t}</span>
              )
            )}
          </p>
          {openMask !== null ? (
            <div className="mt-3 p-3 rounded-lg bg-base-200">
              <p className="text-xs font-semibold text-base-content mb-2">
                model&apos;s belief for this blank (truth: “{MLM_SENTENCE[openMask].truth}”):
              </p>
              {MLM_SENTENCE[openMask].dist.map(([tok, pr]) => (
                <div key={tok} className="flex items-center gap-2 mb-1">
                  <span className={`w-20 shrink-0 text-right font-mono text-xs ${tok === MLM_SENTENCE[openMask].truth ? "font-bold text-emerald-600" : "text-base-content"}`}>
                    {tok}
                  </span>
                  <div className="flex-1 h-4 rounded bg-base-300 overflow-hidden">
                    <div className={`h-full rounded ${tok === MLM_SENTENCE[openMask].truth ? "bg-emerald-500" : "bg-primary/60"}`}
                      style={{ width: `${pr * 100}%` }} />
                  </div>
                  <span className="w-10 shrink-0 font-mono text-[10px] text-base-content/60">
                    {(pr * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-xs text-base-content/60 italic">
              click a [MASK] to reveal the model&apos;s prediction — and notice the second blank is solvable mostly because of the words *around* it
            </p>
          )}
        </>
      )}

      {tab === "electra" && (
        <>
          <p className="text-xs text-base-content/60 mb-2 italic">
            one word below was swapped in by a small generator model — click the one you think is fake:
          </p>
          <p className="font-mono text-base leading-loose">
            {ELECTRA_SENTENCE.map((w, i) => (
              <button key={i}
                onClick={() => setGuess(i)}
                className={`px-1.5 py-0.5 mx-0.5 rounded transition-colors ${
                  guess === i
                    ? w.fake
                      ? "bg-emerald-500 text-white font-bold"
                      : "bg-rose-500/30 text-rose-600"
                    : guess !== null && w.fake
                      ? "bg-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-bold"
                      : "bg-base-200 hover:bg-base-300 text-base-content"
                }`}>
                {w.t}
              </button>
            ))}
          </p>
          {guess !== null && (
            <p className="mt-3 text-sm">
              {ELECTRA_SENTENCE[guess].fake ? (
                <span className="text-emerald-600 font-semibold">
                  ✓ Correct — the original said “{ELECTRA_SENTENCE[guess].original}”. ELECTRA&apos;s discriminator makes exactly this call for every token of every sentence.
                </span>
              ) : (
                <span className="text-rose-500 font-semibold">
                  ✗ “{ELECTRA_SENTENCE[guess].t}” is original — look for the word that&apos;s plausible but oddly extreme.
                </span>
              )}
            </p>
          )}
        </>
      )}
    </DemoCard>
  );
};

export default MlmDemo;
