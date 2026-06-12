import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Exact Shapley values on a 3-token game: toggle coalitions to read the
// value function, then step through all 6 orderings and watch the average
// of marginal contributions become each token's Shapley value.
const PLAYERS = ["born in", "Paris", "fluent"];

// v(S): p("French") when only that subset of context is present.
// Key = sorted indices joined, "" = empty context.
const V = {
  "": 0.02,
  "0": 0.05, "1": 0.45, "2": 0.30,
  "01": 0.62, "02": 0.38, "12": 0.70,
  "012": 0.78,
};
const v = (set) => V[[...set].sort().join("")];

const ORDERINGS = [
  [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0],
];

// Marginal contribution of each player in one ordering.
const marginals = (order) => {
  const m = {};
  const have = [];
  for (const p of order) {
    const before = v(have);
    have.push(p);
    m[p] = v(have) - before;
  }
  return m;
};

const shapley = PLAYERS.map((_, i) =>
  ORDERINGS.reduce((acc, o) => acc + marginals(o)[i], 0) / ORDERINGS.length
);

const ShapleyDemo = () => {
  const [coalition, setCoalition] = useState(new Set([1]));
  const [shown, setShown] = useState(0); // how many orderings revealed

  const toggle = (i) =>
    setCoalition((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const revealed = ORDERINGS.slice(0, shown);
  const partial = PLAYERS.map((_, i) =>
    revealed.length ? revealed.reduce((a, o) => a + marginals(o)[i], 0) / revealed.length : 0
  );

  return (
    <DemoCard
      title="Shapley values: pay each token what it earned"
      caption="Three context fragments “play” for the prediction p(French). Top: build any coalition and read its value — notice “Paris” and “fluent” overlap (together they add less than their solo sums). Bottom: reveal the six arrival orders; each token's Shapley value is its marginal contribution AVERAGED over every order — the only division that's fair on all of them at once."
    >
      <p className="text-xs font-semibold text-base-content mb-2">
        1 · the value function — toggle tokens in/out of the context:
      </p>
      <div className="flex items-center gap-2 flex-wrap mb-1">
        {PLAYERS.map((p, i) => (
          <button key={p} onClick={() => toggle(i)}
            className={`px-3 py-1 rounded-full font-mono text-sm transition-colors ${
              coalition.has(i)
                ? "bg-primary text-primary-content"
                : "bg-base-200 text-base-content/50 line-through hover:bg-base-300"
            }`}>
            {p}
          </button>
        ))}
        <span className="font-mono text-sm text-base-content ml-2">
          → v(S) = p(French) = <span className="font-bold text-primary">{(v([...coalition]) * 100).toFixed(0)}%</span>
        </span>
      </div>
      <p className="text-[10px] text-base-content/50 mb-4">
        all 2³ = 8 coalition values are precomputed model runs — this is why exact Shapley costs 2ᵀ for T tokens
      </p>

      <p className="text-xs font-semibold text-base-content mb-2">
        2 · average over arrival orders:
      </p>
      <div className="flex items-center gap-2 mb-2">
        <button
          onClick={() => setShown((s) => Math.min(s + 1, ORDERINGS.length))}
          disabled={shown >= ORDERINGS.length}
          className={`px-3 py-1 rounded-full text-xs font-bold ${
            shown >= ORDERINGS.length ? "bg-base-200 text-base-content/40" : "bg-primary text-primary-content hover:opacity-90"
          }`}>
          Reveal ordering {Math.min(shown + 1, 6)} / 6
        </button>
        {shown > 0 && (
          <button onClick={() => setShown(0)}
            className="px-3 py-1 rounded-full text-xs font-semibold bg-base-200 hover:bg-base-300 text-base-content">
            ↺ Reset
          </button>
        )}
      </div>

      {shown > 0 && (
        <div className="overflow-x-auto mb-3">
          <table className="text-xs font-mono w-full">
            <thead>
              <tr className="text-base-content/60">
                <th className="text-left pr-3 pb-1 font-normal">arrival order</th>
                {PLAYERS.map((p) => (
                  <th key={p} className="text-right px-2 pb-1 font-normal">Δ {p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {revealed.map((o, r) => {
                const m = marginals(o);
                return (
                  <tr key={r} className="border-t border-base-300">
                    <td className="pr-3 py-1 text-base-content/70">{o.map((i) => PLAYERS[i]).join(" → ")}</td>
                    {PLAYERS.map((_, i) => (
                      <td key={i} className="text-right px-2 py-1 text-base-content">
                        +{(m[i] * 100).toFixed(0)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        {PLAYERS.map((p, i) => {
          const val = shown === ORDERINGS.length ? shapley[i] : partial[i];
          return (
            <div key={p} className="flex items-center gap-2">
              <span className="w-16 shrink-0 text-right font-mono text-sm text-base-content">{p}</span>
              <div className="flex-1 h-5 rounded bg-base-200 overflow-hidden">
                <div className={`h-full rounded transition-all duration-300 ${shown === ORDERINGS.length ? "bg-emerald-500" : "bg-primary/50"}`}
                  style={{ width: `${val * 130}%`, maxWidth: "100%" }} />
              </div>
              <span className="w-24 shrink-0 font-mono text-xs text-base-content/60">
                {shown === 0 ? "—" : `φ ${shown === ORDERINGS.length ? "=" : "≈"} ${(val * 100).toFixed(1)}pp`}
              </span>
            </div>
          );
        })}
      </div>

      {shown === ORDERINGS.length && (
        <p className="mt-2 text-xs text-emerald-600 font-semibold">
          ✓ efficiency check: {shapley.map((s) => (s * 100).toFixed(1)).join(" + ")} ={" "}
          {(shapley.reduce((a, b) => a + b, 0) * 100).toFixed(0)}pp — exactly v(everyone) − v(nobody) = 78 − 2. Every
          percentage point of the prediction is accounted for.
        </p>
      )}
    </DemoCard>
  );
};

export default ShapleyDemo;
