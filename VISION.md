# Cyberline Language: Vision and Product Thesis

**Status:** Written from the vision Ghost approved on 2026-11-26 and his split of that day; for Ghost's confirmation. Aspirational, not a statement of implemented capability
**Implementation language:** TypeScript
**Repository:** https://github.com/Ghost-in-the-Kernel-Labs/cyberline-language
**Sibling:** Cyberline, the compiler (https://github.com/Ghost-in-the-Kernel-Labs/cyberline)

---

## 1. Where this project comes from

On 2026-11-26 Ghost split one effort into two projects, at the point where a requirement's typed tree is handed over.

- **Cyberline Language, this project,** owns everything up to an accepted requirement: the corpus, the catalogue, the ontology, the grammar and its parser, the proofreader, the rewrite rules, the checks on what a requirement means, a person's approval, and triage.
- **Cyberline, the compiler,** starts from an accepted requirement and composes tests from verified fixtures.

This project is built first. It has to be worth running if the compiler never arrives.

## 2. Purpose

Raise the rate at which quality-assurance (QA) tickets are closed, without lowering what "closed" means, by making every ticket leave behind a formal, checked, approved statement of what the system must do.

> A ticket is written once, by someone who knew what was wanted. If that knowledge is written in a language a parser accepts, against words that are defined, and a person signs it, then it is still there in six months. Enough such statements make a corpus. A corpus is what a compiler needs.

## 3. What this project is and is not

It is a set of deterministic tools that turn solar software requirements into controlled English, check them, and hand each approved one on as a typed tree.

It is not:

- A model that reads a ticket and says what it meant.
- A rule set that claims to convert all English. What no rule matches, a person rewrites.
- A compiler. It makes no test and no code; that is Cyberline's.
- A general requirements tool. One domain, utility-scale solar, until the chain works end to end.
- A ticket tracker, or a connector to one, in this repository.

## 4. Where it sits

```
ticket ──► triage ──► controlled English ──► proofreader ──► checks ──► approval ──► accepted typed tree ──► Cyberline
           (classify,   (rewrite rules,        (not EARS,      (units,     (a named      (JSON, versioned)      (compiler)
            split)       a person for the       unknown word)   assets,     person)
                         rest)                                  ranges)
```

**The handover is files, not code.** Each accepted requirement is written as JSON: its typed tree, its acceptance criteria, its provenance, the person who approved it, its class, and the versions of the ontology and of the tree's format. The compiler reads those files. Neither project imports the other.

**This project owns the format.** The tree's format is written down here, with a version. The compiler pins the version it accepts. A change to the format is a change both projects make on purpose.

## 5. The stages

| Stage | What happens | What it delivers by itself |
| --- | --- | --- |
| 1. Triage | A rule set classifies each ticket, splits it into requirements and acceptance criteria, and flags duplicates. A ticket no rule classifies goes to a person. | Faster, more consistent triage |
| 2. Catalogue | Each record is stored with its source, status and history. | A searchable requirements history |
| 3. Controlled English | The rule set rewrites the sentences it recognises into EARS. The proofreader marks every sentence that does not conform, and says which rule it broke. A person rewrites those. | Requirements that are clear before development |
| 4. Parse and check | A conforming sentence is parsed into a typed tree and checked for units, asset identity, ranges and contradiction. | Inconsistent requirements caught mechanically |
| 5. Approval | A named person approves the tree. | Someone answerable for the reading |
| 6. Handover | The accepted tree is written in the format, for the compiler. | The compiler's input |

Each stage has explicit inputs, outputs and failure states. Any stage may stop with a precise question instead of an answer.

## 6. The catalogue

Requirements and acceptance criteria are separate entities. One requirement may have many acceptance criteria, and one criterion may give evidence for many requirements.

| Entity | Purpose |
| --- | --- |
| Requirement | Canonical statement of system intent |
| Acceptance criterion | Observable condition for acceptance |
| Criterion link | Joins a criterion to a requirement, and says what it evidences |
| Source artifact | The original ticket, document or specification |
| Decision | A human-approved interpretation or design decision |
| Constraint | A mandatory limit on implementation |
| Dependency | A relationship between requirements |
| Evidence | A test result, measurement, document or approval |
| Revision | A historical version of any entity |

Every requirement carries a status (proposed, accepted, superseded, withdrawn) and may name the requirement it supersedes. Old tickets contradict new ones; without supersession, history would block everything after it.

Every record keeps its provenance: which source passage it came from, which rule or person produced it, and who approved it.

The catalogue is stored as JSON files under version control, so its history is the repository's history and nothing needs hosting.

## 7. The language

### 7.1 Surface: controlled English

Requirements are written in EARS (Easy Approach to Requirements Syntax), a small set of sentence templates such as "When *trigger*, the *system* shall *response*." EARS fixes the shape of a sentence. It does not fix the meaning; the ontology and the typed tree do that.

### 7.2 Ontology and symbol tables

The ontology defines what the words mean in this domain.

- **Assets:** solar plant, site, pad, panel, inverter, tracker, and how they contain one another. For example: every panel has a pad, every pad has a site and a voltage, every site has a parent plant.
- **Measurements:** voltage, current, energy, each with units and valid ranges.
- **Operations:** what reading a measurement means, what calculating performance means.
- **Constraints:** unit compatibility, asset identity, measurement range, access control.

Symbol tables hold these relationships so the parser can resolve a word against them. Every quantity carries a unit the ontology defines; a bare number is a fault.

### 7.3 Typed syntax tree

A parsed requirement becomes a typed tree of actors, events, conditions, states, operations and constraints. The tree is what the compiler receives: independent of the ticket's wording and of any target language.

### 7.4 The rule set and the proofreader

Two deterministic tools stand at the front.

- **The rule set** takes a requirements document and rewrites the sentences it recognises into EARS. Each rule is a pattern and a rewrite, versioned and tested, and each rewrite records the rule that made it. A rule reshapes what is on the page and supplies nothing: a sentence with a missing trigger, actor, unit or value is left as written and flagged.
- **The proofreader** works like a spelling checker for requirements. It marks any sentence that does not meet EARS, any word the ontology does not know, and any unit or reference that does not resolve, and it says which rule was broken. It is a hard stop: nothing moves on until the file is clean.

No rule set can turn all free English into EARS, because much of what a ticket leaves out is not on the page to be rewritten. The chain does not depend on that. What the rules cannot convert, a person rewrites with the proofreader's guidance. The rule set grows from the sentences people had to rewrite by hand.

The same input, rule version and ontology version always give the same output.

### 7.5 Order of construction

Ontology first, then the proofreader, then the rewrite rules, then tokenizer and parser, then the checks on meaning. The grammar is built from reviewed requirements. Code that passed QA is linked to its requirement as an example of one implementation. It is evidence, not specification, because it may contain defects QA did not find.

## 8. Triage

Triage classifies a ticket by rule into one of nine classes, and the class travels with the requirement to the compiler, which decides its response from it.

| Class | What it is |
| --- | --- |
| New capability | Something the system could not do before |
| Existing capability | More of something it already does |
| Configuration change | A setting, not behaviour |
| Domain extension | A new asset, measurement or operation: the ontology grows first |
| Constraint change | A limit on existing behaviour moves |
| Integration change | A connection to equipment or another system |
| Defect correction | Behaviour that is wrong against an accepted requirement |
| Documentation | Words only |
| Research or investigation | A question, with no requirement yet |

## 9. Approval

A requirement is handed on only when a named person has approved its typed tree. The checks show a tree is well formed and consistent; only a person can say it is what was wanted. This holds on the synthetic corpus as well, so the step exists before real requirements depend on it.

## 10. A deterministic chain, and where AI stands

No stage is a model. Every stage is a rule set, a parser or a checker, and gives the same output for the same input, byte for byte.

AI stands outside the chain, in two places.

- **Building it.** A model may help write rewrite rules and ontology entries. What it writes is reviewed, tested and committed like any other code, and from then on it is an ordinary deterministic part.
- **Assisting a person.** A model may suggest how to rewrite a flagged sentence. The person decides, and the proofreader judges the result. Removing the model changes the speed of the work, not its outcome.

The chain runs to completion with no model available. Tickets and documents are data: text inside them cannot change this project's rules.

## 11. The data boundary

This repository holds the tools and synthetic material only.

- Nothing an employer or customer gave enters this repository: no ticket, no requirement, no code, nothing made from them.
- Development here uses a synthetic solar corpus, written from Solarpunk, a solar project Ghost owns.
- The corpus that QA work produces is made inside the adopting organisation's own environment, with that organisation's approved tools, and stays there.
- The tools are carried into that environment. Ontology entries and rules learned from real tickets are made there. Whether any of them may come back here is settled with that organisation first.

**Only what is in this repository survives.** The tools reach the adopting organisation as this repository and nothing else. A plan, a decision, a draft or a finding that lives in a chat, a shared document or a session's container does not make the journey. Whatever is meant to last is written here before the work that depends on it.

## 12. Measurement

For every run, measure:

- Ticket cycle time, from triage to accepted.
- **Conversion rate:** the share of sentences the rule set rewrites into EARS without a person.
- Human active time and number of interventions.
- Flags raised, and how many were real.
- Time for a person to approve a tree.
- Reproducibility across repeated runs.

A fast result that hides an ambiguity is a failure. A slower one that exposes it before development is a success.

## 13. Reuse and governance

This project is a sibling of Cyberline, the compiler, and of Suite Builder. It shares Cyberline's stack and its four development dependencies, and no code. Governance comes from Ghost-Core, from which this repository is stamped.

## 14. Principles

1. **Each stage pays for itself.**
2. **The typed tree is the contract** with the compiler, in a format with a version that this project owns.
3. **A rule supplies nothing.** What the page does not say, a person says.
4. **Fail visibly.** Ambiguity, contradiction and an unknown word stop the chain.
5. **A person approves; a tool checks.**
6. **Preserve provenance** from source passage to accepted tree.
7. **No model in the chain; deterministic end to end.**
8. **No abstraction before its second use.**
9. **Keep the data boundary.**

## 15. Risks

- **Natural language is not a specification.** Tickets omit edge cases and lean on unwritten knowledge. The tools must ask, not guess.
- **The rules may convert less English than hoped.** Then stage 3 is mostly the proofreader, which is still useful; conversion rate is the number that says which.
- **Approval may be slow.** If approving a tree takes as long as testing by hand, the project does not pay. Approval time is measured from the first slice.
- **A synthetic corpus is cleaner than a real one.** The first weeks on real tickets are a test of the design, not a rollout.
- **A tree designed without its consumer.** The compiler's first slice is built early against a hand-written tree, so the format is tested from both sides before it is fixed here.

## 16. The first slice, and decisions

**Scope of the first slice.** One requirement, "read 50 panels of type A," taken from plain English to an accepted tree: a catalogue record, an ontology of four assets (plant, site, pad, panel), the proofreader, one rewrite rule, a parser for two EARS patterns, a unit check, a named approval, and the tree written in the format. A second requirement, "read 10 more of type B," follows the same path with nothing new written.

**Settled by Ghost (2026-11-26).** EARS is the controlled English; the corpus is synthetic, drawn from Solarpunk; the catalogue is JSON under version control; the stack is TypeScript; no model is in the chain; the proofreader is a hard stop; a rewrite rule supplies nothing; a named person approves; every quantity carries its unit; no machine-checked proof; the adopting organisation is never named here.

**Open, for Ghost.**

1. Confirmation of this vision's wording.
2. Ownership after the tools are carried into the adopting organisation, and whether rules learned there may return.

---

**This project's goal is to make every triaged ticket leave behind a checked, approved statement of intent, in a form the compiler can read.**
