import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The same two facts, represented two ways. The interesting difference
// isn't the data — it's where relationship-level metadata (like "since
// 2023") is allowed to live.
const TABS = {
  pg: {
    label: "Property graph",
    engines: "Neo4j, Kùzu, NebulaGraph, FalkorDB",
  },
  rdf: {
    label: "RDF triple store",
    engines: "Blazegraph, GraphDB, Amazon Neptune (RDF mode)",
  },
};

const PropertyGraphVsRDFDemo = () => {
  const [tab, setTab] = useState("pg");

  return (
    <DemoCard
      title="Same facts, two representations"
      caption="Facts: Elena Vasquez, title Senior Engineering Manager, has led the Payments team since 2023. Both models can store this — the difference is where 'since 2023' is allowed to attach."
    >
      <div className="flex gap-2 mb-3">
        {Object.entries(TABS).map(([k, t]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`btn btn-xs ${tab === k ? "btn-primary" : "btn-outline"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "pg" ? (
        <div className="rounded-lg border border-base-300 p-3 bg-base-200/30">
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="rounded-lg border-2 border-primary bg-primary/10 p-2 text-center">
              <div className="font-bold text-sm">Elena Vasquez</div>
              <div className="text-[10px] font-mono text-base-content/60 mt-1">
                {"{ title: \"Sr. Eng. Manager\" }"}
              </div>
            </div>
            <div className="rounded-lg border-2 border-primary bg-primary/10 p-2 text-center">
              <div className="font-bold text-sm">Payments team</div>
            </div>
          </div>
          <div className="text-center text-[11px] font-mono mb-1">
            —LEADS <span className="text-base-content/50">{"{ since: 2023 }"}</span>→
          </div>
          <p className="text-xs text-base-content/70 mt-2">
            The edge <code>LEADS</code> carries its own property, <code>since: 2023</code>,
            directly. Nodes and edges are both first-class things with their own
            key-value properties — closer to how you'd model this in application code.
          </p>
        </div>
      ) : (
        <div className="rounded-lg border border-base-300 p-3 bg-base-200/30">
          <div className="font-mono text-[11px] space-y-1 mb-3">
            <div>:ElenaVasquez :title "Sr. Eng. Manager" .</div>
            <div>:ElenaVasquez :leads :PaymentsTeam .</div>
            <div className="text-warning">
              {"<< :ElenaVasquez :leads :PaymentsTeam >> :since \"2023\" ."}
            </div>
          </div>
          <p className="text-xs text-base-content/70">
            Pure RDF only has <code>(subject, predicate, object)</code> triples — a
            relationship can't natively hold its own properties. Attaching "since
            2023" to the <code>leads</code> fact itself needs <strong>reification</strong>{" "}
            or the RDF-star extension shown in amber: you make a statement{" "}
            <em>about</em> a statement. Powerful for formal reasoning (RDF's native
            query language, SPARQL, and OWL ontologies build on exactly this
            rigor) — but more ceremony for the common case.
          </p>
        </div>
      )}

      <div className="text-[11px] text-base-content/50 mt-2">
        Engines: <span className="font-mono">{TABS[tab].engines}</span>
      </div>
    </DemoCard>
  );
};

export default PropertyGraphVsRDFDemo;
