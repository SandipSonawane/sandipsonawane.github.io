import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The nine milestones of building "Crab". The listings run in order as one
// Python program, given a client, sandboxed file tools and small helpers
// (confirm, sh, tests_pass, trace, worktree, only_harness_changed).
const MILESTONES = [
  {
    n: 1,
    name: "The loop",
    ch: "Ch 2–3",
    adds: "A while loop around the Messages API and one bash tool.",
    gains: "Crab can take a task, run commands, read the results, and keep going until it stops asking for tools.",
    code: `MODEL = "claude-opus-5-6"
SYSTEM = ("You are Crab, a coding agent working in this repo. "
          "Done means the tests pass and the diff does what was asked.")

def crab(task, tools=None, system=None, seed=()):
    tools = tools or TOOLS
    messages = [*seed, {"role": "user", "content": task}]
    while True:
        reply = client.messages.create(
            model=MODEL, max_tokens=16000,
            system=system or SYSTEM,
            tools=[t["spec"] for t in tools.values()],
            messages=messages)
        messages.append({"role": "assistant", "content": reply.content})
        if reply.stop_reason != "tool_use":
            return "".join(b.text for b in reply.content
                           if b.type == "text")
        messages.append({"role": "user", "content": [
            {"type": "tool_result", "tool_use_id": b.id,
             "content": run(b, tools)}
            for b in reply.content if b.type == "tool_use"]})

def run(block, tools):
    return tools[block.name]["fn"](**block.input)`,
  },
  {
    n: 2,
    name: "Real tools, designed well",
    ch: "Ch 4",
    adds: "A tool registry and a precise edit tool, plus read_file, grep and run_tests with capped output.",
    gains: "Crab edits one exact snippet at a time, and a failed edit tells it what to do next.",
    code: `TOOLS = {}
def tool(description, **params):      # one registry, one shape
    def register(fn):
        TOOLS[fn.__name__] = {"fn": fn, "spec": {
            "name": fn.__name__, "description": description,
            "input_schema": {
                "type": "object", "required": list(params),
                "properties": {p: {"type": "string", "description": d}
                               for p, d in params.items()}}}}
        return fn
    return register

@tool("Replace one exact snippet in a file. Creates the file if it "
      "doesn't exist yet (pass old='').",
      path="File to edit", old="Text to replace", new="New text")
def edit_file(path, old, new):
    f = Path(path)
    if not f.exists():
        f.write_text(new)
        return f"Created {path}."
    n = f.read_text().count(old) if old else 0
    if n != 1:
        return (f"Error: 'old' matches {n} places in {path}; it must "
                "match exactly 1. Re-read the file and add context.")
    f.write_text(f.read_text().replace(old, new))
    return f"Edited {path}: 1 replacement."
# ...plus read_file, grep, run_tests and bash, each capped in length`,
  },
  {
    n: 3,
    name: "The permission gate",
    ch: "Ch 5",
    adds: "Every call is allowed, asked about or denied before it runs, and exceptions become results.",
    gains: "The gap between a request and its execution is governed. The regex is only a tripwire: Python's own networking slips straight past it. Run Crab in a container with the network off.",
    code: `READ_ONLY = {"read_file", "grep", "run_tests"}
EGRESS = re.compile(r"https?://|\\b(curl|wget|ssh|scp|nc)\\b")

def gate(name, args):
    if name in READ_ONLY:
        return "allow"
    if name == "bash" and EGRESS.search(args["command"]):
        return "deny"      # a tripwire. The wall is the sandbox.
    return "ask"

def run(block, tools):                # replaces milestone 1's run()
    if block.name not in tools:
        return f"Error: no tool named {block.name}."
    decision = gate(block.name, block.input)
    if decision == "deny":
        return "Denied by policy: Crab has no network access."
    if decision == "ask" and not confirm(block):
        return "The user declined this action."
    try:
        return tools[block.name]["fn"](**block.input)
    except Exception as e:            # errors are results too
        return f"Error: {type(e).__name__}: {e}"`,
  },
  {
    n: 4,
    name: "Compaction",
    ch: "Ch 6",
    adds: "When the transcript nears the window limit, swap it for a handoff note.",
    gains: "Crab survives long sessions. Claude's API can also do this for you with server-side compaction.",
    code: `COMPACT = ("Write the handoff for whoever continues this work: the "
           "task word for word, decisions and why, current state, "
           "next step. Skip anything re-readable from disk.")

def maybe_compact(messages, usage, tools):
    used = (usage.input_tokens + usage.cache_read_input_tokens
            + usage.cache_creation_input_tokens)
    if used < 0.8 * WINDOW:
        return messages
    note = client.messages.create(
        model=MODEL, max_tokens=8000,
        tools=[t["spec"] for t in tools.values()],
        tool_choice={"type": "none"},
        messages=[*messages, {"role": "user", "content": COMPACT}])
    handoff = "".join(b.text for b in note.content if b.type == "text")
    return [{"role": "user", "content": handoff}]

# The loop gains exactly one line, at the bottom:
#     messages = maybe_compact(messages, reply.usage, tools)`,
  },
  {
    n: 5,
    name: "Skills, and a harness made of files",
    ch: "Ch 8 · 12",
    adds: "Instructions move into harness/system.md and harness/skills. Only names and descriptions load at the start.",
    gains: "Crab picks up project know-how for one line each, and its behavior can now be changed with a pull request.",
    code: `def skill_index():                    # level 1: a line per skill
    lines = []
    for f in sorted(Path("harness/skills").glob("*/SKILL.md")):
        meta = dict(line.split(": ", 1) for line in
                    f.read_text().split("---")[1].strip().splitlines())
        lines.append(f"- {meta['name']} ({f}): {meta['description']}")
    return "Skills. Read the file when one fits:\\n" + "\\n".join(lines)

def system_prompt():                  # the harness lives in files
    return Path("harness/system.md").read_text() + "\\n" + skill_index()

# In crab():  system=system or system_prompt()
# Level 2 is read_file on that SKILL.md. Level 3 is whatever
# reference files or scripts the SKILL.md points at.`,
  },
  {
    n: 6,
    name: "A subagent",
    ch: "Ch 10",
    adds: "A delegate tool that calls crab() again with an empty context and two read-only tools.",
    gains: "A noisy search costs the main context a paragraph. The description says when delegating is worthwhile and never requires it.",
    code: `EXPLORE = ("Search this repo and report conclusions, with file paths "
           "and line numbers. Never paste whole files.")

@tool("Hand a search to a helper with its own context window. Worth "
      "it when finding the answer is noisy and the answer is short.",
      brief="What to find out, and what to report back")
def delegate(brief):
    helper_tools = {k: TOOLS[k] for k in ("read_file", "grep")}
    return crab(brief, tools=helper_tools, system=EXPLORE)

READ_ONLY.add("delegate")             # its tools can't write`,
  },
  {
    n: 7,
    name: "Memory",
    ch: "Ch 11",
    adds: "PROGRESS.md and a memory index, read at the start and updated by the end. Commits happen only when tests pass.",
    gains: "Crab can stop today and pick up tomorrow.",
    code: `def read(path):
    return Path(path).read_text() if Path(path).exists() else ""

def session(task="Continue from PROGRESS.md."):
    result = crab(f"{read('PROGRESS.md')}\\n{read('memory/INDEX.md')}\\n"
                  f"Task: {task}\\n"
                  "Leave PROGRESS.md ready for the next session, and "
                  "add a line to memory/INDEX.md for anything you "
                  "learned that the code doesn't already say.")
    if tests_pass():                  # the ratchet
        sh("git add -A && git commit -qm 'crab: session'")
    return result`,
  },
  {
    n: 8,
    name: "An outcome grader",
    ch: "Ch 10 · 11",
    adds: "A separate model call checks finished work against a rubric, and sees the evidence rather than Crab's account of it.",
    gains: "Crab no longer decides for itself that it's done. One check at the end, not one per step.",
    code: `VERDICT = {"type": "object", "additionalProperties": False,
           "required": ["passed", "gaps"],
           "properties": {"passed": {"type": "boolean"},
                          "gaps": {"type": "array",
                                   "items": {"type": "string"}}}}

def grade(rubric, evidence):          # sees the work, not the story
    reply = client.messages.create(
        model=MODEL, max_tokens=8000,
        system="Grade against the rubric. Cite evidence for each gap.",
        output_config={"format": {"type": "json_schema",
                                  "schema": VERDICT}},
        messages=[{"role": "user", "content":
                   f"RUBRIC\\n{rubric}\\n\\nEVIDENCE\\n{evidence}"}])
    return json.loads(next(b.text for b in reply.content
                           if b.type == "text"))

def crab_until(task, rubric, rounds=3):
    for _ in range(rounds):
        result = session(task)
        verdict = grade(rubric, sh("git show; pytest -q"))
        if verdict["passed"]:
            return result
        task = "Close these gaps: " + "; ".join(verdict["gaps"])
    return "Stopped: out of rounds. Still open: " + task`,
  },
  {
    n: 9,
    name: "A harness that improves itself",
    ch: "Ch 14",
    adds: "One Harness²-style step: propose edits in separate git worktrees, probe them on the same task, compose what visibly helped.",
    gains: "Crab can tune its own files. It can't touch the gate, the grader or the tests, because any edit outside harness/ disqualifies the candidate.",
    code: `SCOPES = {"habit": "a habit that would hurt on any task",
          "domain": "knowledge this kind of task needed"}

def harness_step(task):               # Harness² at k=1, in miniature
    runs = {"reference": trace(task)}
    for name, scope in SCOPES.items():
        with worktree(name):          # propose, then probe
            crab(f"Read this trace. Edit files under harness/ to fix "
                 f"{scope}. Touch nothing else.\\n{runs['reference']}")
            runs[name] = trace(task) if only_harness_changed() else ""
    with worktree("composed"):        # compose from the contrasts
        crab("Compare these runs of one task under different "
             "harnesses. In harness/, keep only edits that visibly "
             f"changed behavior for the better.\\n{json.dumps(runs)}")
        if only_harness_changed():
            runs["composed"] = trace(task)
    crab("Append to harness/EXPERIENCE.md what was tried, when it "
         f"helped, and the evidence.\\n{json.dumps(runs)}")
    return runs`,
  },
];

const CrabBuildDemo = () => {
  const [sel, setSel] = useState(1);
  const m = MILESTONES[sel - 1];
  const capability = Math.round((sel / MILESTONES.length) * 100);

  return (
    <DemoCard
      title="Building Crab, milestone by milestone"
      caption="The loop from milestone 1 changes by two lines, one for compaction and one for the system prompt. Everything else is built around it. Small helpers such as confirm() and sh() are left out of the listings."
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
          <span className="font-mono">{sel}/{MILESTONES.length} milestones</span>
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
          onClick={() => setSel(Math.min(MILESTONES.length, sel + 1))}
          disabled={sel >= MILESTONES.length}
          className="btn btn-xs btn-primary"
        >
          Next milestone
        </button>
        <button onClick={() => setSel(1)} className="btn btn-xs btn-ghost">
          Back to start
        </button>
        <span className="text-xs text-base-content/50">
          {sel === MILESTONES.length ? "Crab is complete" : `${MILESTONES.length - sel} milestones to a complete agent`}
        </span>
      </div>
    </DemoCard>
  );
};

export default CrabBuildDemo;
