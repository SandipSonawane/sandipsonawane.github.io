import React, { useState } from "react";
import DemoCard from "./DemoCard";

// One MCP tool call, two protocol generations. 2025-11-25 needed a
// stateful handshake and a session id; 2026-07-28 made the protocol
// stateless — every request is self-describing via _meta, so any server
// instance behind a plain load balancer can answer it.
const OLD = [
  {
    dir: "client → server", method: "initialize", color: "border-info/50 bg-info/10",
    code: `{ "jsonrpc": "2.0", "id": 1,
  "method": "initialize",
  "params": { "protocolVersion": "2025-11-25",
    "clientInfo": { "name": "claude-code" },
    "capabilities": { ... } } }`,
    note: "A handshake opens a SESSION. Everything after this depends on the server remembering who you are.",
  },
  {
    dir: "server → client", method: "initialize (response) + Mcp-Session-Id", color: "border-success/50 bg-success/10",
    code: `HTTP 200   Mcp-Session-Id: 7f3a…
{ "result": { "serverInfo": { "name": "github-mcp" },
    "capabilities": { "tools": {}, ... } } }`,
    note: "The server mints a session id. Every later request must carry it — and must reach the SAME instance that holds that session's state.",
  },
  {
    dir: "client → server", method: "notifications/initialized", color: "border-info/50 bg-info/10",
    code: `{ "jsonrpc": "2.0",
  "method": "notifications/initialized" }`,
    note: "A second handshake message before real work can begin. Three round trips of ceremony per connection.",
  },
  {
    dir: "client → server", method: "tools/list  (Mcp-Session-Id: 7f3a…)", color: "border-info/50 bg-info/10",
    code: `{ "jsonrpc": "2.0", "id": 2,
  "method": "tools/list" }`,
    note: "The catalog could vary per session — so clients couldn't safely cache it, and neither could the model's prompt cache.",
  },
  {
    dir: "client → server", method: "tools/call  (Mcp-Session-Id: 7f3a…)", color: "border-warning/50 bg-warning/10",
    code: `{ "jsonrpc": "2.0", "id": 3,
  "method": "tools/call",
  "params": { "name": "create_issue",
    "arguments": { "repo": "acme/billing",
      "title": "Invoice total omits tax" } } }`,
    note: "If the session's instance died, this request is lost with it. Sticky sessions or shared state were the operator's problem.",
  },
  {
    dir: "server → client", method: "tools/call (response)", color: "border-success/50 bg-success/10",
    code: `{ "result": { "content": [{ "type": "text",
    "text": "Created issue #482" }] } }`,
    note: "Six messages, one of them work. Fine on a laptop over stdio; painful for a fleet of remote servers.",
  },
];

const NEW = [
  {
    dir: "client → server (optional)", method: "server/discover", color: "border-info/50 bg-info/10",
    code: `{ "jsonrpc": "2.0", "id": 1,
  "method": "server/discover" }
→ { "result": { "protocolVersions": ["2026-07-28", "2025-11-25"],
    "capabilities": { "tools": {}, "extensions": [
      "io.modelcontextprotocol/tasks" ] },
    "serverInfo": { "name": "github-mcp" } } }`,
    note: "No handshake. A client MAY ask what the server supports up front (or use this as a compatibility probe) — but nothing is opened, nothing must be remembered.",
  },
  {
    dir: "client → server", method: "tools/list  (self-describing)", color: "border-info/50 bg-info/10",
    code: `{ "jsonrpc": "2.0", "id": 2,
  "method": "tools/list",
  "params": { "_meta": {
    "io.modelcontextprotocol/protocolVersion": "2026-07-28",
    "io.modelcontextprotocol/clientCapabilities": { … },
    "io.modelcontextprotocol/clientInfo": { "name": "claude-code" },
    "traceparent": "00-4bf9…-01" } } }`,
    note: "Every request carries its own version, capabilities, identity — and an OpenTelemetry trace context. Any instance can answer it.",
  },
  {
    dir: "server → client", method: "tools/list (response) · cacheable", color: "border-success/50 bg-success/10",
    code: `{ "result": { "resultType": "complete",
    "tools": [ { "name": "create_issue", … }, … ],   // deterministic order
    "ttlMs": 300000, "cacheScope": "public",
    "_meta": { "io.modelcontextprotocol/serverInfo": { … } } } }`,
    note: "Lists no longer vary per connection, come in a stable order, and carry a TTL — so clients cache them and the model's prompt cache stays warm across turns.",
  },
  {
    dir: "client → server", method: "tools/call", color: "border-warning/50 bg-warning/10",
    code: `{ "jsonrpc": "2.0", "id": 3,
  "method": "tools/call",
  "params": { "name": "create_issue",
    "arguments": { "repo": "acme/billing",
      "title": "Invoice total omits tax" },
    "_meta": { "io.modelcontextprotocol/protocolVersion": "2026-07-28", … } } }`,
    note: "Same shape as before, minus the session header. Servers that need cross-call state hand back explicit handles as ordinary tool arguments.",
  },
  {
    dir: "server → client", method: "tools/call (response) — or input_required", color: "border-success/50 bg-success/10",
    code: `{ "result": { "resultType": "complete",
    "content": [{ "type": "text",
      "text": "Created issue #482" }] } }

// if the server needed more from the user first:
{ "result": { "resultType": "input_required",
    "inputRequests": [ { "type": "elicitation", … } ],
    "requestState": "…" } }    // client retries WITH answers`,
    note: "Results declare their type. 'Multi round-trip requests' replace server-initiated calls: the server asks for what it needs, the client retries the same request with the answers. No open channel required.",
  },
];

const McpStatelessDemo = () => {
  const [gen, setGen] = useState("new");
  const [i, setI] = useState(0);
  const msgs = gen === "old" ? OLD : NEW;
  const m = msgs[Math.min(i, msgs.length - 1)];

  const switchGen = (g) => { setGen(g); setI(0); };

  return (
      <DemoCard
        title="One tool call, two protocol generations"
        caption="The 2026-07-28 revision removed sessions and the initialize handshake: each request is self-describing, so servers scale like any stateless web service — behind a round-robin load balancer, no shared state. Fewer messages, cacheable catalogs, and a trace id on every call."
      >
      <div className="flex gap-2 mb-3 flex-wrap items-center">
        <button onClick={() => switchGen("old")}
          className={`btn btn-xs ${gen === "old" ? "btn-primary" : "btn-outline"}`}>
          2025-11-25 · stateful
        </button>
        <button onClick={() => switchGen("new")}
          className={`btn btn-xs ${gen === "new" ? "btn-primary" : "btn-outline"}`}>
          2026-07-28 · stateless
        </button>
        <span className="text-xs text-base-content/50 ml-1">
          {msgs.length} messages · {gen === "old" ? "3 of ceremony" : "0 of ceremony"}
        </span>
      </div>

      <div className="flex gap-1 mb-3 flex-wrap">
        {msgs.map((_, j) => (
          <button key={j} onClick={() => setI(j)}
            className={`btn btn-xs ${j === i ? "btn-primary" : "btn-outline"}`}>
            {j + 1}
          </button>
        ))}
      </div>

      <div className={`rounded-lg border p-3 ${m.color}`}>
        <div className="flex justify-between items-baseline mb-2 gap-2 flex-wrap">
          <span className="font-bold text-sm font-mono">{m.method}</span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">{m.dir}</span>
        </div>
        <pre className="text-[10.5px] leading-snug font-mono bg-base-200 rounded p-2.5 overflow-x-auto whitespace-pre">
          {m.code}
        </pre>
        <p className="text-xs text-base-content/70 mt-2">{m.note}</p>
      </div>

      <div className="flex items-center gap-3 mt-3">
        <button onClick={() => setI(Math.min(msgs.length - 1, i + 1))} disabled={i >= msgs.length - 1}
          className="btn btn-xs btn-primary">
          Next message
        </button>
        <button onClick={() => setI(0)} className="btn btn-xs btn-ghost">Restart</button>
      </div>
    </DemoCard>
  );
};

export default McpStatelessDemo;
