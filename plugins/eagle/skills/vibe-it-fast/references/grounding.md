# Grounding

Where each rule of `vibe-it-fast` comes from. Read this before you change a rule.

Researched 2026-11-20. **[checked]** means the source was read and the claim is in it. **[own]** means the owner's request or this skill's own rule. Owner quotes come from a review of the owner's messages in Claude Code, Codex, and Amp from 2026-09-01 to 2026-11-20. The counts in that review are keyword matches.

| Skill section | Rule | Source |
|---|---|---|
| Intro | A visible sketch helps the owner reason. | Owner, 2026-11-20: "so that I can see and reason better" [checked]. The owner asked for the shape of code before code 15, 6, and 4 times in September, October, and November. |
| Intro | One agent, no edits, no subagents. | [own]. `pstack:architect` covers the same ground with several models and is slower; the owner chose a quick skill on 2026-11-20. |
| Intro | Runtime questions, structure, and contested shapes go to other skills. | poteto-mode Prototype playbook, `draw-it-clear`, `pstack:architect` [checked] |
| 1. Caller and precedent | Read the caller and one comparable type. | `find-its-shape` finds precedents [checked]. Stopping at one is [own]. |
| 2. Call site first | Usage comes before types. | Owner, 2026-09-07: "Show me how the code will be used (called)"; 2026-09-16: "Show me how the calling site would look" [checked]. `pstack:architect`: "The caller's usage is written first" [checked] |
| 2. Signatures | Types and members without bodies. | Owner, 2026-11-09: "Show me the proposed class signatures and how they call each other … before implementing." [checked] |
| 2. Pseudo-code | Short plain steps for one method. | Owner, 2026-09-17: "Pseudo-code?"; 2026-09-21: "Summarize the classes and list pseudo-code." [checked]. The ten-line limit is [own]. |
| 2. Traced example | One concrete input followed through. | haytham-mode: "trace a concrete example" [checked] |
| 2. Files | The files that change, and what is deleted or reused. | Owner, 2026-10-28: "Sketch IWrenRuntime, IWrenProject and IWrenEngine with signatures, the pool type, and the files that change. Show the types before changing code." [checked] |
| 2. Options | The same call site for each option. | Owner, 2026-11-12: "Show me how Option 2 code will look" [checked]. The limit of three is [own]. |
| 2. One screen | Keep the sketch small. | [own] |
| 3. Marks | Existing names, new names, and guesses are told apart. | [own] |
| 4. Questions | Numbered table with lettered options. | `principle-decision-ownership` [checked] |
| 4. Offer, do not take | The next step is an offer. | `principle-decision-ownership` [checked] |
| 4. Approved sketch | An approved sketch is the agreed shape; report differences. | Owner, 2026-10-18: "Approved as sketched…" and "Sketch approved as written (with the addendum). Implement Phase 1…" [checked]. `pstack:architect`: deviations from the sketch are reported [checked] |
| Intro | Write the sketch anyway; offer the other skill and do not start it. | First blind dry run, 2026-11-20; owner picked the fix [own]. `principle-decision-ownership` [checked] |
| 4. After reporting a difference | Continue inside the approved scope; ask beyond it. | First blind dry run, 2026-11-20; owner picked the fix [own]. haytham-mode: "Proceed with routine implementation refinements within that authorization" [checked] |

Blind dry runs on 2026-11-20, Sonnet at high effort, cases in `evals/cases.md`. The first run matched five of six cases. Case 4 failed: for a choice that is hard to undo, the run wrote no sketch and started `pstack:architect` itself, because the intro said "use another skill". After the fixes marked above, a second run of cases 3, 4, and 5 matched all three. Still open from the runs: "side by side" does not fit multi-line code, the sketch for three shapes ran longer than one screen, and the skill does not say when to report a difference from an approved sketch. The cases and the skill have the same author.

## Review checks, 2026-12-16

The review traced the table format to `principle-decision-ownership`. A blind run of cases 1, 4 and 5 traced the timeout, withheld a storage recommendation on the contested design and kept authorized implementation work moving.

## Review loop, 2026-12-17

The owner requested `draw-it-clear` only on demand. A blind simulation of [case 14](../../drift-review/evals/cases.md) answered a question about connections directly.
