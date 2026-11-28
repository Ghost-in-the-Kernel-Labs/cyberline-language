# Navigation log: what agents found hard to find

Each new task goes to a fresh agent of the grade it is placed at (C-026, C-036; `docs/when/grades.md`). At the end of its task the agent
debriefs here: one entry, its complaints and suggestions about finding its way (routing rows,
documents, names, rules that were unclear), not about the task's code. "none" is an answer.

**The review is part of every tune-up** (steps 4 and 5 of `docs/when/tune-up.md`; C-024, C-025;
`scripts/commit.sh` says when one is due): read the entries for what agents who did not see each other converge on; wipe the entries
(git keeps them); check each item against the code and act on the valid ones; take an open question
to the ruling grade; record the review in the journal; set the line below to the commit the
review ran at (`git rev-parse --short HEAD`, not the tune-up's own, which does not exist yet). Each entry's **Opened** list, read against the routing row its task matched, is the measure
of whether a fresh agent found its way: files, in order; `CLAUDE.md` does not count.

Last review: 0000000 (2026-11-26, stamped; set by the first tune-up)

## Entries

An entry is `### <date> · <task> · <model>` and these lines:

- **Task**: what the agent was asked.
- **Opened**: the files it opened, in order.
- **Complaints**: what slowed or misled it.
- **Suggestions**: what it would change.

### 2026-11-26 · 0.2, the stack wired · Fable

- **Task**: TODO 0.2.
- **Opened**: `docs/HANDOFF.md`, `stacks/typescript/README.md`, `package.json`, Cyberline's `package.json` and J-003.
- **Complaints**: none
- **Suggestions**: none

### 2026-11-26 · 0.1, the vision and this project's ghost · Fable

- **Task**: TODO 0.1.
- **Opened**: `docs/GHOST-IN-THE-KERNEL.md`, Cyberline's section of the same name, Cyberline's `VISION.md` at ea45c8b.
- **Complaints**: none
- **Suggestions**: none

### 2026-11-26 · 0.3, the roadmap and TODO · Fable

- **Task**: TODO 0.3.
- **Opened**: `docs/when/plan.md`, `docs/ROADMAP.md`, `TODO.md`, Cyberline's roadmap at ea45c8b and today.
- **Complaints**: none
- **Suggestions**: none

### 2026-11-27 · L-020 and roadmap item 2.1, tickets as Jira search pages · Opus

- **Task**: Ghost asked to record that tickets arrive from Jira's API and to rewrite 2.1 with a draft check.
- **Opened**: `VISION.md`, `docs/ROADMAP.md`, `TODO.md`, `docs/when/plan.md`, `docs/paths/process.md`, `theGhost.md` (its header and end), `docs/journal/J-000-099.md` (its end), `scripts/commit.sh`.
- **Complaints**: `scripts/commit.sh` refuses at staging with "nothing is staged" when no local `main` branch exists, as in a clone that fetched one branch; the message does not name the cause. `scripts/fast.sh` fails the metrics table after a decision is added until `scripts/metrics.py --write` is run, and the order of a step lists that command only after the journal entry.
- **Suggestions**: have `scripts/commit.sh` say "no local main: `git branch main origin/main`"; in `docs/paths/process.md`, name `scripts/metrics.py --write` after any change to `theGhost.md` as well.
