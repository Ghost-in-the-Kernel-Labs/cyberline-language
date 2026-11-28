# Handoff: what to work on next, and what is waiting on whom

Read `CLAUDE.md` first, then this. `TODO.md` is the chain in order; `docs/DONE.md` is what is finished.

## Where the project stands (2026-11-26)

Stamped from Ghost-Core cd69c5f and wired on the day Ghost split one effort in two (L-001, L-002): this project is the
language, the first half of the chain; Cyberline (`Ghost-in-the-Kernel-Labs/cyberline`) is the compiler. The full
gate passes, mutation included. The session that founded it ran in a container that no longer exists: everything it
made is in this repository, Cyberline's and Ghost-Core's.

Renamed on 2026-11-27 (L-017, J-006): this project was Psiberline Language. Ghost renamed the repositories the same day: this one is `Ghost-in-the-Kernel-Labs/cyberline-language` (private) and the compiler's is `Ghost-in-the-Kernel-Labs/cyberline` (public); the old addresses redirect.

Only what is in this repository survives the transfer to the adopting organisation (L-019): write what is meant to last here, never only in a chat or a shared document. What to build while no real ticket exists, and what to leave, is `docs/ROADMAP.md` section 7 (a draft, for Ghost).

## Starting a session cold

Clone; `git config user.name Ghost` and the email in `CLAUDE.md`; a session branch before the first edit
(`git checkout -b claude/<session>`), since `scripts/commit.sh` refuses on `main` (C-049). `scripts/fast.sh` needs
nothing installed. The stack's gate needs npm 11 or newer and a session's container ships npm 10:
`npm install -g npm@11 --ignore-scripts`, then `npm ci --ignore-scripts`. A landing is `scripts/save.sh`,
`scripts/gate.sh --fast`, then `scripts/commit.sh -a -F <message> --ship`.

## For Ghost: waiting on you

0. Confirm `VISION.md`'s wording: the language half of the vision you approved on 2026-11-26, rewritten to stand alone (J-003).
1. Confirm L-002's versions (vitest 4.1.12, typescript 7.0.2, knip 6.46.1, @stryker-mutator/core 10.1.1), the same as Cyberline's P-002 and the agent's choice (J-002).

2. Which repository holds the tree format's definition. `VISION.md` section 4 says this one, with Cyberline pinning the version it accepts; Cyberline's Phase 1 (its 1.1) writes a v0 by hand before this project's 1.9 is built. Until you say, 1.9's goldens conform to Cyberline's v0 where it exists (J-004).

3. Confirm L-003 to L-016, your rulings of 2026-11-26 re-made here from Cyberline's P-005 to P-021 in the agent's wording (J-005); and say which of Cyberline's seven language decisions (its P-005, P-006, P-007, P-012, P-013, P-014, P-015) are withdrawn there now that they are held here. TODO 0.5 closes on your word.
4. Ownership with the adopting organisation, and whether rules and ontology entries learned there may return here (L-014; `VISION.md` section 11).
5. This repository's default branch on GitHub is the founding session's branch, pushed first; set it to `main` in the repository's settings (a session's proxy refuses settings).
6. Confirm L-020's wording: tickets arrive as Jira Cloud search pages, read here; the fetch, with read-only access, is the adopter's; a CSV export is the fallback if access is refused (J-009).

## What is next

TODO 0.4, the contract and the leaf module: `docs/CONTRACT.md`'s first invariants are the seven mechanisms of "This project's ghost" (`docs/GHOST-IN-THE-KERNEL.md`), numbered. Then 0.5 on Ghost's word, tune-up pass 0, and Phase 1 from 1.1, the corpus.

## Overrides to remove once past the cooldown

Each holds a version the founding lockfile would have brought in younger than seven days to the highest version of
its major older than that (J-002); they are Cyberline's list. A tune-up removes one when its newer version is past
the cooldown; removed, the newer version comes in by `docs/DEPENDENCY-REVIEW.md` like any update. The three Babel keys
are scoped to the 8.1 line, since the lockfile also holds 8.0.10 of each.

`@babel/generator@^8.1.0` 8.1.2, `@babel/helper-module-transforms` 8.1.2, `@babel/helper-string-parser` 8.1.2, `@babel/helpers` 8.1.2, `@babel/parser@^8.1.0` 8.1.2, `@babel/plugin-transform-explicit-resource-management` 8.0.5, `@babel/plugin-transform-modules-commonjs` 8.1.2, `@babel/plugin-transform-typescript` 8.0.6, `@babel/traverse@^8.1.0` 8.1.2, `@babel/types` 8.1.2, `@inquirer/ansi` 2.1.0, `@inquirer/checkbox` 5.3.0, `@inquirer/confirm` 6.4.0, `@inquirer/core` 12.1.0, `@inquirer/editor` 5.4.0, `@inquirer/expand` 5.2.0, `@inquirer/external-editor` 3.1.0, `@inquirer/figures` 2.1.0, `@inquirer/input` 5.2.0, `@inquirer/number` 4.3.0, `@inquirer/password` 5.3.0, `@inquirer/prompts` 8.8.0, `@inquirer/rawlist` 5.4.0, `@inquirer/search` 4.4.0, `@inquirer/select` 5.3.0, `@inquirer/type` 4.3.0, `@types/estree` 1.0.10, `baseline-browser-mapping` 2.11.38, `brace-expansion` 5.0.13, `caniuse-lite` 1.0.30001826, `electron-to-chromium` 1.5.491, `js-tokens` 10.0.0, `node-releases` 2.0.65, `rolldown` 1.3.3, `tinyexec` 1.3.1, `unbash` 6.0.4, `vite` 8.3.8.

## Trials: questions settled by a run, not an argument

(none yet)

## What to distrust

- The stack's gate has not run under its image until TODO 0.2 is done.
- Until TODO 0.2 lands the gate refuses at the stack (`stacks/typescript/gate.sh`), so only `scripts/commit.sh --docs-only` commits are open: 0.1 lands that way, touching `docs/` alone, and its move from `TODO.md` to `docs/DONE.md` rides in 0.2's commit.
- Nothing is pushed to `main` before TODO 0.2: `scripts/ship.sh` needs the gate's record. Until then a session saves the founding commits on its own branch (`scripts/save.sh`); the first ship is 0.2's.
- `docs/AGENT.md`'s Fast loop and Gate cells are Ghost-Core's numbers until Tune-up pass 0 re-measures them here.

## Advisories under the gate's threshold

Moderate, let through by `npm audit --audit-level=high` (2026-11-26, J-002); both are in the development tools only:

- `minimatch`: https://github.com/advisories/GHSA-g3hv-75wg-m249
- `qs`, by way of `typed-rest-client`: https://github.com/advisories/GHSA-q8mj-m7cp-5q26, https://github.com/advisories/GHSA-x5fp-wj9c-mxmx, https://github.com/advisories/GHSA-4mjr-xmp4-gh2g, https://github.com/advisories/GHSA-6pq8-jhm2-2vcw
