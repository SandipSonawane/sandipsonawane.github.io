import React, { useState } from "react";
import DemoCard from "./DemoCard";

// Step through the JSON-RPC conversation between an MCP client (inside
// the host app) and an MCP server: initialize → tools/list → tools/call.
const MSGS = [
  {
    dir: "client → server",
    method: "initialize",
    color: "border-info/50 bg-info/10",
    code: `{ "jsonrpc": "2.0", "id": 1,
  "method": "initialize",
  "params": {
    "protocolVersion": "2025-11-25",
    "clientInfo": { "name": "claude-code" },
    "capabilities": { ... } } }`,
    note: "First contact: the client introduces itself and proposes a protocol version. This is capability negotiation — both sides learn what the other supports.",
  },
  {
    dir: "server → client",
    method: "initialize (response)",
    color: "border-success/50 bg-success/10",
    code: `{ "jsonrpc": "2.0", "id": 1, "result": {
    "serverInfo": { "name": "github-mcp" },
    "capabilities": {
      "tools": {}, "resources": {},
      "prompts": {} } } }`,
    note: "The server declares what it offers: tools (actions), resources (readable data), prompts (templates). The handshake is done; the session is live.",
  },
  {
    dir: "client → server",
    method: "tools/list",
    color: "border-info/50 bg-info/10",
    code: `{ "jsonrpc": "2.0", "id": 2,
  "method": "tools/list" }`,
    note: "The client asks for the tool catalog. What comes back are ordinary tool definitions — name, description, input schema — exactly the shape from Chapter 2.",
  },
  {
    dir: "server → client",
    method: "tools/list (response)",
    color: "border-success/50 bg-success/10",
    code: `{ "result": { "tools": [
    { "name": "create_issue",
      "description": "Create a GitHub issue…",
      "inputSchema": { … } },
    { "name": "search_issues", … },
    ...12 more
] } }`,
    note: "These definitions go into the model's context like any local tool. The model can't tell MCP tools from built-ins — that uniformity is the whole point.",
  },
  {
    dir: "client → server",
    method: "tools/call",
    color: "border-warning/50 bg-warning/10",
    code: `{ "jsonrpc": "2.0", "id": 3,
  "method": "tools/call",
  "params": {
    "name": "create_issue",
    "arguments": {
      "repo": "acme/billing",
      "title": "Invoice total omits tax" } } }`,
    note: "Mid-task, the model emitted a tool_use for create_issue; the host routed it through this client to the server — after the permission gate approved it.",
  },
  {
    dir: "server → client",
    method: "tools/call (response)",
    color: "border-success/50 bg-success/10",
    code: `{ "result": { "content": [{
    "type": "text",
    "text": "Created issue #482:
      acme/billing 'Invoice total
      omits tax'" }] } }`,
    note: "The result flows back to the host, into the transcript, and the loop continues. One protocol, any server: GitHub today, your internal CRM tomorrow.",
  },
];

const McpHandshakeDemo = () => {
  const [i, setI] = useState(0);
  const m = MSGS[i];

  return (
    <DemoCard
      title="An MCP session, message by message"
      caption="MCP is 'just' JSON-RPC with conventions — but the conventions are the value: any host that speaks them can use any server that speaks them, no N×M custom integrations."
    >
      <div className="flex gap-1 mb-3 flex-wrap">
        {MSGS.map((msg, j) => (
          <button
            key={j}
            onClick={() => setI(j)}
            className={`btn btn-xs ${j === i ? "btn-primary" : "btn-outline"}`}
          >
            {j + 1}
          </button>
        ))}
      </div>

      <div className={`rounded-lg border p-3 ${m.color}`}>
        <div className="flex justify-between items-baseline mb-2">
          <span className="font-bold text-sm font-mono">{m.method}</span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-base-content/50">
            {m.dir}
          </span>
        </div>
        <pre className="text-[11px] leading-snug font-mono bg-base-200 rounded p-2.5 overflow-x-auto whitespace-pre">
          {m.code}
        </pre>
        <p className="text-xs text-base-content/70 mt-2">{m.note}</p>
      </div>

      <div className="flex items-center gap-3 mt-3">
        <button
          onClick={() => setI(Math.min(MSGS.length - 1, i + 1))}
          disabled={i >= MSGS.length - 1}
          className="btn btn-xs btn-primary"
        >
          Next message
        </button>
        <button onClick={() => setI(0)} className="btn btn-xs btn-ghost">
          Restart
        </button>
        <span className="text-xs text-base-content/50">
          {i < 2 ? "handshake" : i < 4 ? "discovery" : "invocation"}
        </span>
      </div>
    </DemoCard>
  );
};

export default McpHandshakeDemo;
