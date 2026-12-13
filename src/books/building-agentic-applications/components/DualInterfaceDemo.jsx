import React, { useState } from "react";
import DemoCard from "./DemoCard";

// One app, one actions layer, two callers. A human clicks a button; an
// agent runs a CLI command with --json. Both routes hit the same action
// with the same permission check and the same audit log — which is the
// defining property of an agent-native application.
const INITIAL = [
  { id: 1042, customer: "Jane Patel", amount: 490, status: "overdue" },
  { id: 1043, customer: "Acme Corp", amount: 12000, status: "sent" },
  { id: 1044, customer: "Ola Nwosu", amount: 220, status: "paid" },
];

const ROLE_CAN = { billing: true, viewer: false };

const DualInterfaceDemo = () => {
  const [invoices, setInvoices] = useState(INITIAL);
  const [mode, setMode] = useState("agent");
  const [role, setRole] = useState("billing");
  const [log, setLog] = useState([]);

  // THE actions layer — the only place business logic lives.
  const markPaid = (id, via) => {
    const allowed = ROLE_CAN[role];
    const inv = invoices.find((x) => x.id === id);
    let result;
    if (!allowed) result = { ok: false, error: "permission denied: role 'viewer' cannot mark_paid" };
    else if (!inv) result = { ok: false, error: `invoice ${id} not found` };
    else if (inv.status === "paid") result = { ok: false, error: `invoice ${id} is already paid` };
    else {
      setInvoices(invoices.map((x) => (x.id === id ? { ...x, status: "paid" } : x)));
      result = { ok: true, invoice: id, status: "sent/overdue → paid" };
    }
    setLog((l) => [{ via, action: `mark_paid(${id})`, role, result }, ...l].slice(0, 5));
  };

  const reset = () => { setInvoices(INITIAL); setLog([]); };

  return (
    <DemoCard
      title="One action, two interfaces"
      caption="The button and the CLI don't each implement 'mark paid' — they both call the same action, under the same permission check, into the same audit log. Switch the role to 'viewer' and both callers get the same refusal. That symmetry is what 'anything the UI can do, an agent can do' means in code."
    >
      <div className="flex gap-2 mb-3 flex-wrap items-center">
        <button onClick={() => setMode("human")}
          className={`btn btn-xs ${mode === "human" ? "btn-primary" : "btn-outline"}`}>
          Human UI
        </button>
        <button onClick={() => setMode("agent")}
          className={`btn btn-xs ${mode === "agent" ? "btn-primary" : "btn-outline"}`}>
          Agent via CLI
        </button>
        <span className="text-xs ml-2">role:</span>
        <select value={role} onChange={(e) => setRole(e.target.value)}
          className="select select-xs select-bordered">
          <option value="billing">billing</option>
          <option value="viewer">viewer</option>
        </select>
        <button onClick={reset} className="btn btn-xs btn-ghost ml-auto">Reset</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-lg border border-base-300 p-3">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-2">
            {mode === "human" ? "invoices — web app" : "$ invoices list --json"}
          </div>
          {mode === "human" ? (
            invoices.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between text-xs py-1.5 border-b border-base-200 last:border-0">
                <span>#{inv.id} · {inv.customer} · ${inv.amount.toLocaleString()}</span>
                <span className="flex items-center gap-2">
                  <span className={`badge badge-xs ${inv.status === "paid" ? "badge-success" : inv.status === "overdue" ? "badge-error" : "badge-warning"}`}>
                    {inv.status}
                  </span>
                  <button onClick={() => markPaid(inv.id, "ui:click")} disabled={inv.status === "paid"}
                    className="btn btn-xs btn-outline">Mark paid</button>
                </span>
              </div>
            ))
          ) : (
            <div>
              <pre className="text-[10.5px] font-mono bg-base-200 rounded p-2 mb-2 whitespace-pre overflow-x-auto">
{JSON.stringify(invoices.map(({ id, status }) => ({ id, status })), null, 1).replace(/\n\s*/g, " ")}
              </pre>
              <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-1">agent's next command</div>
              {invoices.filter((i) => i.status !== "paid").slice(0, 2).map((inv) => (
                <div key={inv.id} className="flex items-center gap-2 mb-1.5">
                  <code className="text-[10.5px] font-mono bg-base-200 rounded px-2 py-1 flex-1">
                    invoices mark-paid --id {inv.id} --json
                  </code>
                  <button onClick={() => markPaid(inv.id, "cli:agent")} className="btn btn-xs btn-primary">Run</button>
                </div>
              ))}
              {invoices.every((i) => i.status === "paid") && (
                <div className="text-xs text-base-content/50">nothing left to pay — reset to try again</div>
              )}
            </div>
          )}
        </div>

        <div className="rounded-lg border border-base-300 p-3">
          <div className="text-[10px] uppercase tracking-wider font-bold text-base-content/50 mb-2">
            actions layer · audit log
          </div>
          {log.length === 0 && <div className="text-xs text-base-content/40">no actions yet</div>}
          {log.map((e, i) => (
            <div key={i} className={`text-[11px] font-mono rounded px-2 py-1.5 mb-1 border ${e.result.ok ? "border-success/40 bg-success/5" : "border-error/40 bg-error/5"}`}>
              <div><span className="opacity-50">via</span> {e.via} <span className="opacity-50">as</span> {e.role}</div>
              <div>{e.action} → {e.result.ok ? e.result.status : e.result.error}</div>
            </div>
          ))}
        </div>
      </div>
    </DemoCard>
  );
};

export default DualInterfaceDemo;
