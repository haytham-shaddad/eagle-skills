# Grounding

## Review loop, 2026-12-17

The owner chose a loop of planning, local review, and final review. A small fix can use one example throughout. For approved implementation, check the first instance before copying even a small change. Use a caller trace internally and reserve sketches and skeleton edits for explicit requests. [Workflow cases](../../drift-review/evals/cases.md) cover both small fixes and changed premises.

## Provider selection, 2026-12-17

An isolated fix can still use ordinary verification. The owner requested multi-provider drift reviews. A fresh reader distinguished verification alone from an explicit checkpoint on the same guard. See the [checkpoint evidence](../../drift-review/references/grounding.md).

## Workflow cleanup, 2026-12-17

This skill now owns the planning sequence, including the design checks previously repeated in `haytham-mode`. The existing approval boundaries still apply. [Review evidence](../../drift-review/references/grounding.md#workflow-cleanup-2026-12-17).

## Design Desk, 2026-12-19

The owner requested linked choices before edits and a comparison against actual code during review. See the [decision and verification record](../../design-desk/references/grounding.md).

## Review timing, 2026-12-22

The owner's [two review triggers](../../drift-review/references/grounding.md#review-timing-2026-12-22) replace the earlier rule to review the first instance before copying even a small change. A first instance that is not committed still gets a review before reuse.

## Workshop mode, 2026-12-23

"Its design interrogation is authorized" moved here from `haytham-mode` and now covers `earn-its-place` and `pstack:interrogate` on the plan. The bounded lookup now lives in `find-the-wheel`. Four sentences were cut. "Settle disagreements against evidence" and "Keep moving on independent work" are default behavior under poteto-mode. "Challenge the riskiest assumption first" repeats the cheapest-check sentence that follows it. "Group conventional names and show any exception with its scope and check" repeats what Design Desk does for linked names. See the [record](../../workshop-mode/references/grounding.md#workshop-mode-2026-12-23).

## Rules before design, 2026-12-23

Step 2 settles a missing rule or expected result through `find-its-rules` after the survey and before the design. The survey comes first so that the owner is asked only what the project doesn't answer. EXACT offers its mapping session as an optional step before the tests, and running it before the design is eagle's choice. The method, its credit and its sources are in the [find-its-rules grounding](../../find-its-rules/references/grounding.md). A draft also named a missing limit. Opus and Sonnet readers then opened the skill for a plain pass-through field, so "limit" was cut. Some readers still open it there, and none held a session. `find-its-rules` now points back to this survey, because Opus readers of its first version asked the owner before surveying. See its [routing record](../../find-its-rules/references/grounding.md#routing-2026-12-23).

## Lookup before the owner's question, 2026-12-24

`workshop-mode` now runs a `find-the-wheel` lookup on a design choice that the survey and precedents leave open. Such a choice is often product behavior, which the owner settles through `find-its-rules`, and four of nine blind readers were unsure which came first. Step 2 now puts the lookup first, so the owner chooses between options that show their evidence. All six readers on the new text worked in that order and none reported the conflict. See the [record](../../workshop-mode/references/grounding.md#prior-art-for-a-design-choice-2026-12-24).

## Cheapest disproof as a principle, 2026-12-26

Haytham asked to extract the rule that a costly commitment waits for the cheapest check that could prove it wrong. Step 2 here said "run the cheapest check that could prove you wrong", and `workshop-mode` said it again ("check the assumption most likely to change your mind") and added "trust the run over the source" and the run on a real system before `earn-its-place`, whose evidence is in its [grounding](../../workshop-mode/references/grounding.md). `principle-cheapest-disproof` now holds the general rule, with when to skip a check. Both skills keep their words and link to it. `workshop-mode`'s rule for a real system keeps its own timing and doesn't link the principle, because a fix that is cheap to undo, as in its case 81, still needs that run. `review-desk`'s "what would change your mind" is about how a reviewer reports and stays as it was.

**After the review.** A `drift-review` returned "Correct before continuing". The skip sentence, new in the principle, reached the real-system rule through a link and could release case 81's printer run. The link is gone, and the principle now says that skipping never drops a run that a skill or an acceptance criterion requires, or the check before a deletion that something live may still use. Step 2 had lost its examples, "a caller trace or a focused probe", and they are back.

**Blind readers.** Opus 5.6 and GPT-6.3 Astra, one run each, graded by the author, on `workshop-mode` cases 71, 75, 76, 77, 81 and 114 and shared cases P9 and P19. P19, a private rename that needs no repository trace, is a new control for checking too much. On the first draft and the old text every reader matched all 8. On the committed text both matched all 8: 16 / 0 / 0, match / partial / miss.

**Not shown.** One run per model can't separate the text from chance. The old text already passed every case, so the run shows the move kept behavior. The review's risk in case 81 did not appear in the first-draft run either, so the fix guards against a reading, not an observed failure.
