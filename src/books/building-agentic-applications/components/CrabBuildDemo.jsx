import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The seven milestones of building "Crab". Each adds a layer from the
// book; selecting one shows what it adds, the book chapter, and the
// capability the agent gains. A cumulative "capability" bar grows.
const MILESTONES = [
  {
    n: 1,
    name: "The loop + one tool",
    ch: "Ch 2–3",
    adds: "A while-loop around the Messages API, plus a single bash tool. ~30 lines.",
    gains: "Crab can take a task, run commands, read results, and keep going until it stops calling tools.",
    code: `def crab(task):
    messages = [{"role": "user", "content": task}]
    while True:
        reply = client.messages.create(
            model="claude-fable-5", tools=TOOLS,
            system=SYSTEM, messages=messages, max_tokens=4096)
        messages.append({"role": "assistant", "content": reply.content})
        if reply.stop_reason != "tool_use":
            return reply
        messages.append({"role": "user",
            "content": [run(b) for b in reply.content
                        if b.type == "tool_use"]})`,
  },
  {
    n: 2,
    name: "Real tools, designed well",
    ch: "Ch 4",
    adds: "read_file, edit_file, grep, run_tests — each with a clear description, truncated output, and errors that coach the retry.",
    gains: "Crab edits surgically instead of sed-ing through bash, and its results stay token-frugal.",
    code: `TOOLS = [read_file, edit_file, grep, run_tests, bash]
def edit_file(path, old, new):
    text = open(path).read()
    if old not in text:
        return f"Error: text not found in {path}. " \\
               f"Re-read the file; it may have changed."
    if text.count(old) > 1:
        return "Error: 'old' matches 2+ places — " \\
               "add surrounding lines to disambiguate."
    open(path, "w").write(text.replace(old, new, 1))
    return f"Edited {path}: 1 replacement."`,
  },
  {
    n: 3,
    name: "The permission gate",
    ch: "Ch 5",
    adds: "Every tool call is classified allow / ask / deny before it runs. Reads flow; writes ask; egress denies.",
    gains: "Crab is safe to point at a real repo — the execution gap is now governed, not trusted.",
    code: `def gate(name, args):
    if name in ("read_file", "grep", "run_tests"):
        return "allow"
    if name == "bash" and EGRESS_RE.search(args["command"]):
        return "deny"     # no outbound network
    return "ask"          # writes & shell: confirm
def run(block):
    decision = gate(block.name, block.input)
    if decision == "deny":  return "Denied by policy."
    if decision == "ask" and not confirm(block):
        return "User declined this action."
    return TOOL_FNS[block.name](**block.input)`,
  },
  {
    n: 4,
    name: "Compaction",
    ch: "Ch 6",
    adds: "When the transcript nears the window limit, summarize it (keep task, decisions, state; drop re-readable results) and restart.",
    gains: "Crab survives long sessions instead of crashing into the context wall.",
    code: `def maybe_compact(messages):
    if tokens(messages) < 0.8 * WINDOW:
        return messages
    summary = client.messages.create(
        model="claude-fable-5", max_tokens=1024,
        system=COMPACT_PROMPT,   # keep decisions+state,
        messages=messages)       # drop re-readable bulk
    return [{"role": "user",
             "content": f"[prior session summary]\\n{summary}"}]`,
  },
  {
    n: 5,
    name: "A skill",
    ch: "Ch 8",
    adds: "A skills/ folder; Crab loads name+description at boot, reads the full SKILL.md only when a task matches.",
    gains: "Crab gains project-specific know-how (e.g. 'how we write migrations') for the cost of a sentence at boot.",
    code: `def load_skill_index():    # level 1: cheap
    return [parse_frontmatter(f)          # name + desc
            for f in glob("skills/*/SKILL.md")]
# injected into SYSTEM. When the model decides a skill
# is relevant, it calls read_file on that SKILL.md
# (level 2) — and any reference files it names (level 3).`,
  },
  {
    n: 6,
    name: "A subagent",
    ch: "Ch 9",
    adds: "A 'task' tool that recursively calls crab() with a restricted toolset and a fresh window, returning only a summary.",
    gains: "Crab can fan out a noisy exploration into its own context and keep its main window clean.",
    code: `def spawn(prompt, allowed=("read_file","grep")):
    sub_tools = [t for t in TOOLS if t.name in allowed]
    result = crab(prompt, tools=sub_tools,    # fresh
                  system=EXPLORE_SYSTEM)       # window
    return result.text   # only the summary comes back
# exposed as a tool, so the gate + budget govern it too.`,
  },
  {
    n: 7,
    name: "Memory",
    ch: "Ch 10",
    adds: "A PROGRESS.md the agent reads at boot and updates before exit, plus commit-per-task. Crab can now resume.",
    gains: "Crab works across sessions: stop it, start it tomorrow, it picks up where it left off.",
    code: `def crab_session(task=None):
    boot = read_if_exists("PROGRESS.md")     # baton in
    task = task or "Continue per PROGRESS.md"
    reply = crab(f"{boot}\\n\\nTask: {task}")
    update_progress_file(reply)              # baton out
    sh("git add -A && git commit -m 'crab: session'")
    return reply`,
  },
];

const CrabBuildDemo = () => {
  const [sel, setSel] = useState(1);
  const m = MILESTONES[sel - 1];
  const capability = Math.round((sel / 7) * 100);

  return (
    <DemoCard
      title="Building Crab, milestone by milestone"
      caption="Seven milestones, each one a chapter of this book made concrete. Notice the shape of the work: the loop (milestone 1) barely changes after this point — everything else is the harness, the context discipline, and the extensions wrapped around it. That is the whole thesis of the book, in one build."
    >
      <div className="flex gap-1 mb-3 flex-wrap">
        {MILESTONES.map((mil) => (
          <button
            key={mil.n}
            onClick={() => setSel(mil.n)}
            className={`btn btn-xs ${sel === mil.n ? "btn-primary" : "btn-outline"}`}
          >
            {mil.n}
          </button>
        ))}
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs font-semibold mb-0.5">
          <span>Crab's capability (layers wired in)</span>
          <span className="font-mono">{sel}/7 milestones</span>
        </div>
        <div className="h-2.5 rounded-full bg-base-200 overflow-hidden">
          <div className="h-full bg-primary transition-all duration-500" style={{ width: `${capability}%` }} />
        </div>
      </div>

      <div className="rounded-lg border border-base-300 p-3" style={{ borderLeft: "4px solid var(--fallback-p, oklch(var(--p)))" }}>
        <div className="flex items-baseline justify-between mb-1">
          <span className="font-bold text-sm">
            Milestone {m.n} · {m.name}
          </span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-primary">{m.ch}</span>
        </div>
        <p className="text-xs text-base-content/80 mb-1"><span className="font-bold">Adds: </span>{m.adds}</p>
        <p className="text-xs text-base-content/80 mb-2"><span className="font-bold">Crab can now: </span>{m.gains}</p>
        <pre className="text-[10.5px] leading-snug font-mono bg-base-200 rounded p-2.5 overflow-x-auto whitespace-pre">
          {m.code}
        </pre>
      </div>

      <div className="flex items-center gap-3 mt-3">
        <button
          onClick={() => setSel(Math.min(7, sel + 1))}
          disabled={sel >= 7}
          className="btn btn-xs btn-primary"
        >
          Next milestone
        </button>
        <button onClick={() => setSel(1)} className="btn btn-xs btn-ghost">
          Back to start
        </button>
        <span className="text-xs text-base-content/50">
          {sel === 7 ? "Crab is complete — a real coding agent in ~250 lines" : `${7 - sel} milestones to a complete agent`}
        </span>
      </div>
    </DemoCard>
  );
};

export default CrabBuildDemo;
