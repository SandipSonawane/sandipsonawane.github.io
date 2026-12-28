import React, { useState } from "react";
import DemoCard from "./DemoCard";

// An early-2026 support-desk harness to audit line by line. The measured
// deltas are from Anthropic's "Unhobbling agent harnesses" (Dec 8, 2026),
// each pattern injected on its own, so they must not be summed.
const LINES = [
  {
    where: "system prompt",
    text: "You handle refunds and order questions for Acme. A ticket is done when the customer's request is resolved or escalated with a reason.",
    cut: false,
    why: "A goal and a completion criterion. This is what the rest of the harness should be built around.",
  },
  {
    where: "system prompt",
    text: "After any refund or escalation, look the order up again to confirm it went through.",
    cut: true,
    measured: "+23% cost per ticket, no gain",
    why: "A verification ritual. Current models already check their work, so this only adds lookups.",
  },
  {
    where: "system prompt",
    text: "IMPORTANT: be extra careful on EVERY ticket.",
    cut: true,
    measured: "+11% cost per ticket",
    why: "A booster is an uncalibrated effort signal. Set the effort parameter instead.",
  },
  {
    where: "harness code",
    text: "before_tool_call: send the call to a reviewer model and wait for approval",
    cut: true,
    measured: "+89% cost per ticket, accuracy unchanged",
    why: "Review finished work once against clear criteria. A reviewer on every step pays for the same judgment over and over.",
  },
  {
    where: "harness code",
    text: "deny: refund(amount > 200) without a human approval",
    cut: false,
    why: "This constrains the world rather than compensating for the model. A smarter model does not make a wrong $5,000 refund cheaper.",
  },
  {
    where: "system prompt",
    text: "Always send fact-finding to the order-specialist subagent.",
    cut: true,
    measured: "+55% cost per ticket",
    why: "Offer the specialist and say when it is worth using. When delegation is mandatory, the lead often looks the order up anyway.",
  },
  {
    where: "harness code",
    text: "token_budget = 6_000 per 12-ticket shift, countdown shown to the agent",
    cut: true,
    measured: "41% of late tickets resolved, against 100% with a 40,000 budget",
    why: "Showing the agent its limit is right. This limit is just too small for the task. Resize it and keep a hard cap as a backstop.",
  },
  {
    where: "system prompt",
    text: "Orders from before March live in legacy_orders. The API does not return them.",
    cut: false,
    why: "A fact the model cannot discover by looking. This is exactly what standing instructions are for.",
  },
];

const HarnessAuditDemo = () => {
  const [picks, setPicks] = useState({});
  const [graded, setGraded] = useState(false);
  const answered = Object.keys(picks).length;
  const right = LINES.filter((l, i) => picks[i] === (l.cut ? "cut" : "keep")).length;

  const choose = (i, v) => {
    if (graded) return;
    setPicks((p) => ({ ...p, [i]: v }));
  };

  return (
    <DemoCard
      title="Audit this harness"
      caption="Costs are Anthropic's measurements on a small support-desk benchmark with Claude Opus 5.5. Each pattern was tested on its own, so the percentages don't add up. The lines marked keep are this book's judgment, not measurements."
    >
      {LINES.map((l, i) => {
        const answer = l.cut ? "cut" : "keep";
        const ok = picks[i] === answer;
        return (
          <div key={i} className={`mb-2 p-2.5 rounded-lg border ${
            graded ? (ok ? "border-success/50 bg-success/5" : "border-error/40 bg-error/5") : "border-base-300 bg-base-200/40"
          }`}>
            <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-0.5">{l.where}</div>
            <div className="font-mono text-[12px] mb-1.5 break-words">{l.text}</div>
            <div className="flex gap-1.5 flex-wrap items-center">
              {["keep", "cut"].map((v) => (
                <button key={v} onClick={() => choose(i, v)} aria-pressed={picks[i] === v}
                  className={`btn btn-xs ${picks[i] === v ? "btn-primary" : "btn-outline"}`}>
                  {v === "cut" ? "Cut or change" : "Keep"}
                </button>
              ))}
              {graded && l.measured && (
                <span className="text-[11px] font-mono font-bold text-error">{l.measured}</span>
              )}
            </div>
            {graded && (
              <p className="text-[11.5px] text-base-content/70 mt-1.5">
                <span className="font-bold">{ok ? "Agreed. " : l.cut ? "Better to change it. " : "Better to keep it. "}</span>
                {l.why}
              </p>
            )}
          </div>
        );
      })}

      <div className="flex items-center gap-3 mt-2 flex-wrap">
        <button onClick={() => setGraded(true)} disabled={graded || answered < LINES.length} className="btn btn-xs btn-primary">
          Check my audit
        </button>
        <button onClick={() => { setPicks({}); setGraded(false); }} className="btn btn-xs btn-ghost">Start over</button>
        <span className="text-xs text-base-content/60">
          {graded ? `${right} of ${LINES.length} match` : `${answered} of ${LINES.length} decided`}
        </span>
      </div>
    </DemoCard>
  );
};

export default HarnessAuditDemo;
