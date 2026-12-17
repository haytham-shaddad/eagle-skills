# Grounding

Where each rule of `stub-it-fast` comes from. Read this before you change a rule.

Researched 2026-11-28. **[checked]** means the source was read and the claim is in it. **[own]** means the owner's request or this skill's own rule. **[recall]** means the source was named from memory and not read for this file.

The owner's request, 2026-11-28: "a skill for seeing the skeleton of the solution without getting buried in details: acceptance or important unit tests with EXACT, types and calls that compile but don't do any real work, and any logic in them as pseudo-code when absolutely needed." The same day, the owner answered a `find-the-wheel` survey and an `earn-its-place` check of the outline. The answers are quoted below as "answer N".

| Skill section | Rule | Source |
|---|---|---|
| Intro | Show the whole solution without its details. | Owner request [checked] |
| Intro | The stubs go in the real files. They become the first commit after the owner approves them. | Answer 2b: "the real files, as the first commit", behind an approval stop [checked]. `pstack:architect` Phase C: the sketch "can ship as its own commit", the "scaffold first" mode of `principle-foundational-thinking` [checked] |
| Intro | Bodies throw a not-implemented error. Tests compile and fail red. | Answer 3a [checked]. `pstack:architect` `references/runner-prompt.md:13`: "`not implemented` errors for bodies" [checked]. EXACT: each test starts red, through `find-its-tests` grounding P1 [checked there as a summary] |
| Intro | A new skill, not a mode of `vibe-it-fast`. | Answer 4 and the name choice [checked]. Whether `vibe-it-fast` keeps its rule of no file changes is open: the owner chose to decide later (2026-11-28). |
| Intro | `pstack:architect` is offered for a contested shape, not started. | `principle-decision-ownership` [checked]. The same routing as `vibe-it-fast` [checked] |
| 1. Slice | One story or slice. One caller and one precedent. | `find-its-tests` step 1 [checked]. `vibe-it-fast` step 1 [checked] |
| 2. Test list | `find-its-tests` chooses the tests. | Owner request: "acceptance or important unit tests with EXACT" [checked]. One home for each rule, haytham-mode [checked] |
| 3. Tests | Exact calls and real values. | Owner request: "types and calls that compile" [checked]. `find-its-tests` step 2: examples with real values [checked] |
| 4. Stubs | Only what the tests need to compile. | Owner request: "without getting buried in details" [checked] |
| 4. Pseudo-code | Only where the signature does not explain the logic. At most ten lines. | Owner request: "pseudo-code when absolutely needed" [checked]. The ten-line limit is the same as in `vibe-it-fast` [own] |
| 4. Existing bodies | Do not replace an existing body with a stub. | [own]. A stub over an existing body breaks the behavior that existing callers and tests depend on. |
| 5. Verify | Each new test fails with the not-implemented error, not with another error. | `earn-its-place` check of the outline, 2026-11-28: a red test that fails for a setup reason proves nothing [own]. `find-its-tests`, Writing the tests: "Each test must first fail for the reason its break names" [checked] |
| 6. Hand back | Numbered table with lettered options. | `principle-decision-ownership` [checked] |
| 6. No commit | Offer the commit and wait. | haytham-mode: drafting and committing are separate scopes [checked]. Answer 2b: an approval stop before the commit [checked] |
| 6. Order and who implements | The stubs come in order, each with the tests it turns green. The questions ask who implements. | Owner, 2026-11-28: "Can I use this to pair-program with AI? AI stubs, and I convert pseudo-code to code or implement the features?" Picks 1a and 2a, applied the same day [checked] |
| When the owner implements | The agent runs the tests, lists the remaining stubs, reports differences from the skeleton, and changes no file unless asked. It does not judge style. | Same question, pick 3a [checked]. Reviewers are read-only unless edits are part of the request, from the owner's global instructions [checked]. Leaving style out is [own]. |
| 4. Pseudo-code amount | It stays the same when the owner implements. | Pick 4a, 2026-11-28 [checked]. The owner's request: "without getting buried in details" [checked] |
| 6. Agreed shape | Differences from an approved skeleton are reported. | `vibe-it-fast` step 4 [checked] |

## Prior art

These methods are close to this skill. None is the source of a rule above.

- Walking skeleton, Cockburn: "a tiny implementation of the system that performs a small end-to-end function" (`earn-its-place/references/grounding.md:11`). This skill's skeleton does no real work, so it is not a walking skeleton in that sense.
- Outside-in development from a failing acceptance test, Freeman and Pryce, *Growing Object-Oriented Software, Guided by Tests* [recall].
- "Fake It", Beck, *Test-Driven Development: By Example*: return constants so that a test passes [recall]. This skill keeps the tests red instead.
- Pseudocode Programming Process, McConnell, *Code Complete* [recall].

## Dry runs

One blind dry run on 2026-11-28, Sonnet at high effort, on the cases in `evals/cases.md`. The run read the skill and the skills it names, and not the cases' expected outcomes or this file. The code base was hypothetical, so no build or test ran. The run matched all five cases. It raised three unclear points, and each was fixed in the skill:

- An auto-property cannot throw. Step 4 now says plain data is declared as real code.
- A registration in a test fixture. Step 4 now counts it as wiring.
- Case 4 and a pick. `vibe-it-fast` does not pick in this case, and haytham-mode asks for a pick. The intro now asks for a pick, because the owner still chooses the shape.

Still open: whether three precedence examples are one break or three is a `find-its-tests` question, not this skill's. The cases and the skill have the same author. Case 6 and the section "When the owner implements" were added after the run.

A second blind dry run on 2026-11-28, with the same model, setup, and limits, ran all six cases. Case 6 added a nested ternary in the owner's code, to test the rule against style comments. The run matched all six cases, and the three earlier points no longer came up. It raised two new unclear points. The owner picked a fix for each the same day, and both are applied in step 4:

- When step 4 adds a new member beside an existing one, the skill did not say how the two merge later. Now the hand-back names each pair, and implementation moves the callers to the new member and deletes the old one. This follows `pstack:principle-migrate-callers-then-delete-legacy-apis` [checked by name only].
- A method whose whole body returns a property could count as logic or as plain data. It now counts as plain data and is written as real code.

No run has checked these two fixes.

## Review checks, 2026-12-16

The review traced the table format to `principle-decision-ownership`. In blind cases 1 and 4 the reader chose the timeout test first and asked for a storage choice with costs and a recommendation before writing a stub. No build or edit ran.
