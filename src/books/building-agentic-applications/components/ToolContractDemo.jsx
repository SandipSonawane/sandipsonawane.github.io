import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Three facets of one tool (description, result, error), each toggleable
// between a "written for developers" and a "written for agents" version.
// A success meter responds to how many facets are agent-friendly.
const FACETS = [
  {
    key: "desc",
    label: "Description",
    bad: {
      title: "Written like internal docs",
      code: `search_cust(q, t, lim)
"Searches customers. q: query string,
t: type flag, lim: max rows."`,
      why: "What's a 'type flag'? When should the agent use this vs. some other search? Ambiguity here becomes wrong calls at runtime.",
    },
    good: {
      title: "Written like an onboarding doc",
      code: `customers_search(query, status="active", limit=20)
"Search customers by name or email.
Use when you need a customer's id or
plan. Returns at most 'limit' matches;
prefer a specific query over paging."`,
      why: "States when to use it, what comes back, and how to use it well. The description is a tiny prompt — treat it like one.",
    },
  },
  {
    key: "result",
    label: "Result format",
    bad: {
      title: "Raw API dump",
      code: `{"d":[{"uuid":"c81f-...","ts":1718031600,
"st":2,"pl_id":7,"mrr_c":4900, ...}],
"meta":{"q_ms":41,"shard":"eu-3"}}`,
      why: "Opaque codes, unix timestamps, irrelevant metadata. The model must guess that st:2 means 'active' — and every guess is a chance to be wrong.",
    },
    good: {
      title: "Curated for reasoning",
      code: `Found 1 customer:
• Jane Patel (id c81f) — Pro plan,
  $49/mo, active since Jun 2024`,
      why: "Names, plans, dates — the things the next reasoning step actually needs, in ~20 tokens instead of ~200.",
    },
  },
  {
    key: "error",
    label: "Error message",
    bad: {
      title: "Stack trace",
      code: `Traceback (most recent call last):
  File "db.py", line 212, in fetch
    ...
psycopg.errors.QueryCanceled`,
      why: "47 tokens of noise, zero guidance. The model retries the identical call — and fails identically.",
    },
    good: {
      title: "Steers the next attempt",
      code: `Error: query timed out (>5s).
Broad searches scan all rows — add a
status filter or a more specific
query, e.g. customers_search(
  query="patel", status="active")`,
      why: "Says what failed, why, and what to do instead — with a copyable example. Errors are prompts too.",
    },
  },
];

const ToolContractDemo = () => {
  const [goodOn, setGoodOn] = useState({ desc: false, result: false, error: false });
  const nGood = Object.values(goodOn).filter(Boolean).length;
  const success = [38, 57, 76, 92][nGood];

  return (
    <DemoCard
      title="One tool, two audiences"
      caption="The same backend function, documented for humans vs. designed for agents. Flip each facet and watch simulated task success: most 'dumb agent' problems are actually tool-contract problems."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {FACETS.map((f) => {
          const v = goodOn[f.key] ? f.good : f.bad;
          return (
            <div
              key={f.key}
              className={`rounded-lg border p-3 ${
                goodOn[f.key] ? "border-success/50 bg-success/5" : "border-error/40 bg-error/5"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
                  {f.label}
                </span>
                <input
                  type="checkbox"
                  className="toggle toggle-xs toggle-success"
                  checked={goodOn[f.key]}
                  onChange={() => setGoodOn({ ...goodOn, [f.key]: !goodOn[f.key] })}
                />
              </div>
              <div className="text-xs font-bold mb-1">{v.title}</div>
              <pre className="text-[10px] leading-snug font-mono bg-base-200 rounded p-2 overflow-x-auto whitespace-pre mb-1">
                {v.code}
              </pre>
              <p className="text-[11px] text-base-content/60">{v.why}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-3">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Simulated multi-step task success</span>
          <span className="font-mono">{success}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-base-200 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              success > 75 ? "bg-success" : success > 55 ? "bg-warning" : "bg-error"
            }`}
            style={{ width: `${success}%` }}
          />
        </div>
        <p className="text-[11px] text-base-content/50 mt-1">
          Toggle all three "for agents" — same model, same backend, ~2.4× the
          end-to-end success. (Illustrative numbers; the direction matches
          published tool-optimization results.)
        </p>
      </div>
    </DemoCard>
  );
};

export default ToolContractDemo;
