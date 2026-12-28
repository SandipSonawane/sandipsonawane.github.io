import React from "react";
import FigureFrame from "./FigureFrame";

// The Manager Tools 10/10/10 split of the 30 minutes, plus Horowitz's
// 90/10 listening ratio — the two most-cited structural rules for 1:1s.
const SEGMENTS = [
  { min: 10, title: "Their 10", desc: "their agenda — whatever they brought", opacity: 1 },
  { min: 10, title: "Your 10", desc: "feedback, coaching, context", opacity: 0.6 },
  { min: 10, title: "The future 10", desc: "growth, career, development", opacity: 0.3 },
];

const TALK = [
  { who: "They talk", pct: 90, cls: "bg-secondary" },
  { who: "You", pct: 10, cls: "bg-secondary/40" },
];

const AgendaAnatomy = () => (
  <FigureFrame caption="Two structural rules worth stealing: the Manager Tools 10/10/10 split — their agenda first, yours second, the future third — and Ben Horowitz's rule that the manager does 10% of the talking and 90% of the listening.">
    <div className="text-xs font-semibold text-base-content/60 mb-1.5">
      The 30 minutes (Manager Tools' 10/10/10)
    </div>
    <div className="flex w-full h-9 gap-0.5 rounded-lg overflow-hidden">
      {SEGMENTS.map((s) => (
        <div
          key={s.title}
          className="bg-primary h-full first:rounded-l-lg last:rounded-r-lg"
          style={{ width: `${(s.min / 30) * 100}%`, opacity: s.opacity }}
        />
      ))}
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-2 mt-3">
      {SEGMENTS.map((s, i) => (
        <div key={s.title} className="flex items-start gap-1.5 min-w-0">
          <span
            className="mt-1 h-2.5 w-2.5 rounded-sm bg-primary shrink-0"
            style={{ opacity: s.opacity }}
          />
          <div className="leading-tight">
            <div className="text-xs font-semibold text-base-content/80">
              {i + 1}. {s.title}{" "}
              <span className="font-mono text-base-content/50">~{s.min}m</span>
            </div>
            <div className="text-[10px] text-base-content/60">{s.desc}</div>
          </div>
        </div>
      ))}
    </div>

    <div className="text-xs font-semibold text-base-content/60 mt-5 mb-1.5">
      Who should be talking (Horowitz's 90/10)
    </div>
    <div className="flex w-full h-3 gap-0.5 rounded-lg overflow-hidden">
      {TALK.map((t) => (
        <div
          key={t.who}
          className={`${t.cls} h-full first:rounded-l-lg last:rounded-r-lg`}
          style={{ width: `${t.pct}%` }}
        />
      ))}
    </div>
    <div className="flex justify-between mt-1">
      {TALK.map((t) => (
        <div key={t.who} className="text-[10px] font-semibold text-base-content/70">
          {t.who} · {t.pct}%
        </div>
      ))}
    </div>
  </FigureFrame>
);

export default AgendaAnatomy;
