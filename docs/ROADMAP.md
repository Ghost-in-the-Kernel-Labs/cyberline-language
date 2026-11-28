# Roadmap: the plan, not the decision log

A plan, in phases. Each phase's steps are items with a check that fails before the work and passes
after; each phase ends with a numbered tune-up pass (C-024). When a phase is built, its section
shrinks to a ten-line header and the decisions it produced live in `theGhost.md`. `TODO.md` is this
plan as a chain: the open items, in order, with the checks copied; `docs/DONE.md` is what is
finished.

## 1. The product in three sentences

Cyberline Language turns a solar software requirement into controlled English (EARS), checks it against an
ontology, has a named person approve it, and hands it on as a typed tree for the compiler. The thesis to hold: every
triaged ticket can leave behind a checked, approved statement of intent, made by a chain with no model in it that
gives the same bytes every time. The thesis to refuse: that a rule may supply what a ticket left out; what the page
does not say, a person says.

`VISION.md` is the long form: where this project sits beside Cyberline, the compiler; the six stages; the
catalogue, the language, triage, approval and the data boundary. This file is the plan that builds it.

## 2. Principles

The core's principles, copied from Ghost-Core when this project was stamped; add this project's own below them.

- **P-01 The check before the thing it checks.** Every document arrives with its check and the
  check's planted break, in the same commit (C-003, C-013).
- **P-02 A refactor changes no result.** Every test green before and after, every generated file
  identical (C-017).
- **P-03 Findings before claims.** What a check proves about a parent or a practice is a row in
  `docs/FINDINGS.md` before it is a sentence anywhere else (C-014).
- **P-04 One shape until proven.** One check framework, one test runner, one fast loop; a second
  arrives when the first has failed a stated test (C-002).
- **P-05 Numbered decisions, test-checked supersession** (C-008).
- **P-06 Plans shrink into decisions.** A built phase becomes a ten-line header.
- **P-07 The routing table is the front door** (C-020, C-021).
- **P-08 One canonical word per concept, from the first file** (C-011).
- **P-09 Ratchets only where there is debt** (C-023).
- **P-10 Proven by a run, not on paper.** "Done" never means "on paper" (C-004).
- **P-11 The agent's environment is a first-class deliverable**, funded at one commit in twenty-five and a pass at every phase's end (C-022, C-024, C-048).
- **P-12 Cloud-primary.** Nothing requires the maintainer's own machine (AGT-01).
- **P-13 CI minutes are spent by hand** (C-032).
- **P-14 Core checks run with nothing installed.** Python 3 standard library, `-I` (C-022).
- **P-15 No model in the chain.** Every stage is a rule set, a parser or a checker; the chain runs to its end with
  no model available (`VISION.md` section 10).
- **P-16 The same input gives the same bytes.** The same text, rule version and ontology version; every stage's
  output is held by a golden compared byte for byte.
- **P-17 A rule supplies nothing.** A rewrite rule reshapes what is on the page; a missing trigger, actor, unit or
  value leaves the sentence as written and flagged.
- **P-18 The proofreader is a hard stop.** Nothing moves on from a file that is not clean.
- **P-19 A person approves; a tool checks.** No requirement is accepted without a named person's approval of its
  tree.
- **P-20 The typed tree is the contract** with the compiler, in a format with a version.
- **P-21 Findings before output.** A tree that fails a check is a finding before any file is written, never a note
  beside one.
- **P-22 Nothing an employer or a customer gave enters this repository** (C-033): the corpus here is synthetic.
- **P-23 No abstraction before its second use** (C-002): one domain, solar, until the chain works end to end.


## 3. Settled facts

| Id | Fact | Source | Implication |
| --- | --- | --- | --- |
| F-01 | This project is the language; the compiler is Cyberline, in its own repository. | Ghost, 2026-11-26; Cyberline's P-021 | Nothing here composes a test or writes code for an application. |
| F-02 | The handover is JSON files in a format with a version. | `VISION.md` section 4 | Neither project imports the other. Which repository holds the format is Ghost's to say (`docs/HANDOFF.md`). |
| F-03 | The controlled English is EARS. | Ghost, 2026-11-26 | The grammar's invariants are EARS's patterns (1.4). |
| F-04 | The corpus is synthetic, written from Solarpunk. | Ghost, 2026-11-26 | P-22; no real requirement is available here. |
| F-05 | The catalogue is JSON files under version control. | Ghost, 2026-11-26 | No database; the catalogue's history is the repository's. |
| F-06 | The stack is TypeScript, with four development dependencies and none at run time. | Ghost, 2026-11-26; L-002 | A new dependency is a decision of Ghost's (C-034). |
| F-07 | The chain holds no model. | Ghost, 2026-11-26 | P-15; `docs/modules.json` forbids a model client's import. |
| F-08 | No machine-checked proof. | Ghost, 2026-11-26 | Checks, goldens and mutation; no proof assistant. |
| F-09 | The first slice is "read 50 panels of type A", then "read 10 more of type B". | `VISION.md` section 16 | Phase 1's items. |
| F-10 | The work is built here and carried into the adopting organisation's environment. | Ghost, 2026-11-26 | Phase 5; the corpus made there stays there. |
| F-11 | Read access to the adopting organisation's Jira Cloud REST API is assumed; tickets arrive as pages of its issue search. | Ghost, 2026-11-27; L-020 | Item 2.1 reads that shape. Should access be refused, a CSV export from Jira's search screen is the fallback, and a second reader is a new decision. |

## 4. What is deliberately not built

- **A stage that is a model.**
- **A rule set that converts all English.** What no rule matches, a person rewrites.
- **A rule that supplies a missing trigger, actor, unit or value.**
- **A compiler.** No test, no test plan, no fixture: Cyberline's.
- **A connector to a ticket tracker.** A ticket is a file; how it reaches one is the adopter's environment's. The
  file's shape is a page of Jira Cloud's issue search, and its reader is built here; the fetch, its address, its token
  and its query are not (L-020).
- **A database, a server or a hosted service.** Files, commands and a gate.
- **An editor or a plug-in for one.** The proofreader is a command first; its second use decides the rest (P-23).
- **Machine-checked proof.**
- **A general requirements tool.** One domain, solar.

## 5. The meta-architecture

The core's table, copied from Ghost-Core when this project was stamped; add this project's contract and modules.

| Document | What it holds | Test |
| --- | --- | --- |
| `CLAUDE.md` | the routing table, the when list, the binding rules | `test/test_claude_md.py` (words, rows, pointers) |
| `theGhost.md` | the decisions | `test/test_ghost.py` |
| `docs/GLOSSARY.md` | the words | `test/test_glossary.py` |
| `docs/journal/` | what happened | `test/test_journal.py` |
| `TODO.md`, `docs/DONE.md`, this file | the plan as a chain | `test/test_todo.py` |
| `docs/HANDOFF.md` | what waits on whom | `test/test_journal.py` (open conflicts), `test/test_registers.py` (raised escalations) |
| `docs/FINDINGS.md`, `docs/ESCALATIONS.md` | the registers | `test/test_registers.py` |
| `docs/NAVIGATION-LOG.md` | the debriefs and the last review | `test/test_navigation.py` |
| `docs/AGENT.md` | the environment contract and the metrics | `test/test_metrics.py` |
| `docs/CONTRACT.md`, `docs/modules.json` | the kernel contract and the import graph | `test/test_contract.py`, `test/test_modules.py` |
| `docs/when/*.md`, `docs/paths/*.md` | what to do in a situation; a workpath's rows | `test/test_pointers.py` |
| `docs/SUPPLY-CHAIN.md` | the baseline and where this repository stands | `test/test_supply_chain.py` |


## 6. Phases

### Phase 0: founding

- 0.1 this project's ghost, named (a `--docs-only` commit: the gate refuses at the stack until 0.2)
- 0.2 the stack wired, so the gate can pass and the first gated commit lands
- 0.3 the roadmap and TODO filled: §1 to §6 and Phase 1's items
- 0.4 the contract and the leaf module
- 0.5 the founding decisions, Ghost's (agents cannot author Ghost's decisions; a builder that reports "waiting on Ghost" has done its job)
- 0.6 Tune-up pass 0

### Phase 1: the first slice, one requirement from plain English to an accepted tree

"Read 50 panels of type A" from a written requirement to an accepted tree handed over, in miniature; then "read 10
more of type B" by the same path with nothing new written. Every stage exists, each as small as the slice allows.

- 1.1 The corpus: A handful of synthetic requirements written from Solarpunk's own, each a source artifact with an id, listed in a manifest a test holds to the folder; nothing from an employer (P-22).
- 1.2 The catalogue's records: Requirement, acceptance criterion, criterion link, source artifact, decision, constraint, dependency, evidence, revision; a status and a supersedes on a requirement; the provenance on every record. JSON files, read and checked, with a planted break for each rule.
- 1.3 The ontology, four assets and one measurement: Plant, site, pad, panel and how they contain one another; voltage with its unit and range; the operation read. A file a check holds: every word a requirement may use.
- 1.4 The grammar and the parser for two patterns: EARS's patterns as numbered invariants of the contract; a tokenizer and a parser for the two the slice needs (the plain "the system shall" and the event-driven "when"), giving a typed tree; a golden per sentence.
- 1.5 The proofreader: A command: a sentence that is not EARS, a word the ontology lacks, a unit that does not resolve, each named with the rule it broke, the file and the line; exit 1 on any; goldens for its output.
- 1.6 The first rewrite rule: One pattern of plain English rewritten to EARS, the rule's id recorded on the result; a sentence no rule matches left as written and flagged. The conversion rate printed for the corpus.
- 1.7 The checks on the tree: Unit compatibility, asset identity and range, each a finding before any output; a quantity with no unit is a fault.
- 1.8 Approval: A named person's approval of a typed tree as a record: who, when, and the bytes approved. A tree changed after its approval is no longer approved.
- 1.9 The handover: An accepted requirement written as one JSON file in the tree format: the tree, its criteria, its provenance, its approver, its class, the ontology's version and the format's. Open question, Ghost's: which repository holds the format's definition; this vision says this one, and Cyberline's Phase 1 writes a v0 by hand before this item is built.
- 1.10 The trace: From an accepted tree back to its source passage, each rule that touched it and the person who approved it, as a command and a golden.
- 1.11 Tune-up pass 1

### Phase 2: triage

The front of the chain as a person uses it: a batch of tickets in, records and flags out (`VISION.md` sections 5
and 8).

- 2.1 The ticket as a source artifact, read from a Jira search page (L-020): a ticket file is one page of a Jira
  Cloud issue search (`/rest/api/3/search/jql`) as the API returned it. A reader turns each issue into a source
  artifact: its key, title (summary), body (description), kind (issue type: a source field, never the triage class
  of 2.2), status, labels, components, links (issue links by type and direction, and the parent), created and updated,
  and the acceptance-criteria field where the site has one. A mapping file names the field ids, since a custom
  field's id differs on every site; a mapped field an issue lacks is read empty, never guessed. The description is
  Atlassian Document Format (ADF), a JSON tree, and is turned into text by rule, one rule per node type; an unknown
  node type is a finding naming the issue and the node's path, never dropped. Issues are written in key order, so the
  same pages give the same bytes in any order; a key that arrives twice across pages is a finding (the search's page
  tokens have been reported to repeat a page). The synthetic tickets are written as such pages, and the corpus grows
  to tickets of every class in section 8 of the vision.
- 2.2 Classification by rule: the nine classes, the class carried on the handover; a ticket no rule classifies goes
  to a person, counted.
- 2.3 Requirements and acceptance criteria split out of a ticket into separate records, linked many to many.
- 2.4 Duplicates and near-duplicates named: two tickets that give the same typed tree.
- 2.5 The triage report: per ticket, its class, its records, its flags and what a person must rewrite; a golden.
- 2.6 The measures: conversion rate, flags per ticket, person-rewrites per ticket, written by a run a test repeats.
- 2.7 The shape report: a requirement's shape is its typed tree with its inputs taken out (which asset, how many,
  what unit, what limit); a command counts the catalogue's shapes and writes each with its count and its
  requirements, most frequent first, as a file the compiler reads to order its fixture library (L-018). Counting
  needs a parsed tree and no approval; only an accepted tree is handed over. A golden.
- 2.8 Tune-up pass 2

### Phase 3: the catalogue over time

- 3.1 Supersession: a requirement that replaces another names it; a superseded requirement is no longer handed
  over, and says what replaced it.
- 3.2 Revisions: every change to a record is a later revision; the catalogue at any commit can be rebuilt.
- 3.3 Dependencies between requirements, carried on the handover.
- 3.4 Contradiction: two accepted requirements whose trees cannot both hold are a finding that stops both.
- 3.5 Evidence: a test result, a measurement or an approval attached to the record it supports.
- 3.6 The link to code: a change that closes a ticket names it; where none does, the absence is listed.
- 3.7 A query command: what requires this asset, what a requirement depends on, who approved it.
- 3.8 Tune-up pass 3

### Phase 4: the language grows

- 4.1 The remaining EARS patterns: state-driven, unwanted behaviour, optional feature, and their combinations.
- 4.2 The ontology's second ring: inverter, tracker, string; current, power, energy, irradiance; units and
  conversions between them.
- 4.3 Operations with meaning: what reading a measurement is; what calculating performance is, as a definition a
  check can apply.
- 4.4 Symbol tables: a word resolved against the assets it may belong to, and a reference that resolves to none
  flagged.
- 4.5 Constraints as their own records: access control, measurement range, asset identity, each checked on the
  tree.
- 4.6 The rule set grown from the corpus: each rule a pattern, a rewrite, a version and its tests; a rule's change
  shown by the goldens it moves.
- 4.7 The proofreader's messages reviewed against a person's rewrites: what a person needed to be told.
- 4.8 A change to the tree format made on purpose: the version moved here, the compiler's pin moved there, and a
  tree of the old version refused or read by a rule that says which.
- 4.9 Tune-up pass 4

### Phases 5 and 6 (outline; items are numbered when the phase before is built)

- **Phase 5: carried over.** The tools packaged so they run in the adopting organisation's environment with nothing
  from here but this repository; the fetch from the adopter's Jira written there (a read-only token, a query, the
  pages saved as 2.1 reads them), since its address and its credential are the adopter's (L-020); a first batch of real tickets there as a test of the design, its measures
  (`VISION.md` section 12) kept there; what may come back here settled with that organisation first.
- **Phase 6: the proofreader where a person writes.** Its second use, if the first weeks on real tickets ask for
  one: the same checks beside the text as it is written.

## 7. While no real ticket exists: the low-risk work, in order

A draft, for Ghost's confirmation (J-008). No real ticket and no real code is available where this project is built, and
none may enter this repository (C-033). The work below proves the machinery and does not depend on what real
tickets say; the work under "Waits" is a guess until they exist, and is left alone. The further a project goes on
invented material, the more of it is a guess: when the list below is done, the next step is the adopting
organisation's environment, not more invented corpus.

Only what is in this repository survives the journey there (L-019): each item below ends with its code, its checks,
its decisions and its journal entry landed here.

### Safe now

1. Phase 0's open items: the contract's invariants (0.4), Ghost's word on the founding decisions (0.5), tune-up pass 0 (0.6).
2. Phase 1 whole (1.1 to 1.11): the first slice proves the mechanism whatever the tickets later say.
3. *Draft, not yet in the chain:* the joined check. The handover files of 1.9 compile in Cyberline unchanged, held by a test in each project against the same two files.
4. Phase 2 whole (2.1 to 2.8): triage's structure does not depend on a ticket's wording. *Draft:* the synthetic tickets of 2.1 are written badly on purpose (a missing unit, a vague trigger, a duplicate, a contradiction, two requirements in one sentence), each kind listed in the manifest, so the proofreader and triage are tried against the faults real tickets have. *Draft check for 2.1*, copied to `TODO.md` when Phase 2 is chained (L-020): `corpus/tickets/` holds at least two synthetic Jira search pages whose issues cover every class of `VISION.md` section 8 and each fault above; a reader turns them into one ticket source artifact per issue, in key order, held by a golden compared byte for byte, and the pages read twice or in the other order give the same bytes; a mapping file names the field ids, the acceptance-criteria field among them, and an issue that lacks a mapped field is read with it empty; the ADF converter has a rule and a golden for each node type it accepts (paragraph, heading, bullet and ordered list, task list, table, code block, hard break, mention, inline card); planted breaks for an unknown node type (a finding naming the key and the node's path), a key repeated across pages (a finding) and a file that is not a search page (refused); the reader takes no address and no token; nothing in `corpus/` came from an employer or a customer (C-033).
5. Phase 3, except the real linking of 3.6: supersession, revisions, dependencies, contradiction, evidence and the query command are structure. 3.6's mechanism is built; what it finds waits.
6. From Phase 4: the remaining EARS patterns (4.1), the ontology's second ring from Solarpunk (4.2), symbol tables (4.4), constraints as records (4.5).
7. *Draft:* the first step of Phase 5, the packaging: a clean clone runs the whole chain on the synthetic corpus with nothing from outside this repository, held by a test.

### Waits on real tickets or real code

- **The rule set's growth (4.6) and the review of the proofreader's messages (4.7).** A rule grows from a sentence a person had to rewrite; rules written against invented tickets fit invented phrasing. One rule (1.6) proves the mechanism; no more are written here.
- **Every measure's value.** Conversion rate, approval time and cycle time on a corpus its builder wrote say nothing. The run that prints them is built; the numbers are the pilot's.
- **The adopting organisation's own words.** Its assets, units and ranges enter the ontology there.
- **The pilot and what follows it (Phase 5 after packaging, Phase 6).**
