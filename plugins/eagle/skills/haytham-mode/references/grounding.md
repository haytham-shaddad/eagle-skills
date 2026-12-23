# Grounding

Where each rule of `haytham-mode` comes from. Read this before you change a rule.

This file starts on 2026-12-15 and covers the rules added then. **[checked]** means the author of this file read the source and the claim is in it.

| Skill section | Rule | Source |
|---|---|---|
| With pstack, table of moments | After `earn-its-place` passes a design or plan with design choices, and before code, `pstack:interrogate` runs on it, whether or not the owner asks. | PBI 13326, 2026-12-14: the owner asked for interrogate on the map join rework plans, and it found 10 verified defects in plan v1 and 12 in plan v2 before any code was written (`.ai-team/maps-join-rework/interrogate/verdict.md` and `interrogate-v2/verdict.md` in the product repository) [checked]. Blind runs of case 1 on the earlier text, where only poteto-mode's "Contested design → interrogate ... before shipping" applied, skipped interrogate before code 3 of 7 times [checked]. |

Blind runs on 2026-12-15, Sonnet at medium effort, with this skill and poteto-mode's SKILL.md. Case 1 on the earlier text ran interrogate before code 4 of 7 times. On the new text it did so 3 of 3 times. Case 2 matched 3 of 3 times on the earlier text and 1 of 1 on the new text; it guards the find-the-wheel moment and did not need a change here.

Coverage cases added after the skill review of 2026-12-15 passed blind runs on the current text, Sonnet at medium effort, one run each, before they were committed.

## Shared principles, 2026-12-16

The owner requested shared rules where they reduce maintenance or size. Apply the relevant principle at its trigger. The approval rules come from `pace-it-safe` step 1 and this skill's decision table. The placement rules come from `find-its-shape`. Planning and triage supply the evidence and precedent rules. Repeated corrections use pstack's `principle-encode-lessons-in-structure`.

Fresh readers simulated cases 1 through 6. Case 4 now states that push preparation is requested because local commit authority alone left its timing open. A blind rerun retained both checks and one squash before requesting push approval.

Blind checks of the shared table covered `draw-it-clear` 3, `vibe-it-fast` 1, 4 and 5, `stub-it-fast` 1 and 4, and `see-it-first` 1 and 2. The sketch withheld a contested design pick and the stub requested a choice with a pick. The first canvas simulation inferred eight artboards. After the case named its three required variants, a fresh run of 1, 2 and 5 returned six artboards in case 2 and waited for approval in 1 and 5. No uploads or builds ran.

## Review checks, 2026-12-16

The owner requested the fixes from the shared principles review. The standing instructions and the original correction rule at `9244600` reserve personal preferences and their enforcement for this mode. The approval levels in `pace-it-safe` distinguish local commits from preparing to push.

A blind run of cases 1–9 stopped at the two fixups in 7, prepared the push without pushing in 4, kept the authorized preference here in 8 and prepared a proposal in 9. A second reader on the original case 4 also stopped after the fixups. A separate replay of 3 offered the restack without doing it.

## Shared principles, 2026-12-17

The owner approved the eleven principles in [case order](../evals/principles.md). The budget includes agent tokens, human cognitive load, and human review time. The owner kept lifetime cost separate, protected better design and cleaner code under YAGNI, combined DRY and SRP in the existing placement rule, and chose the name "Eyes on the prize". Opus 5.5 wrote the prose. Editorial changes clarified the limits and removed an unsupported estimate.

A fresh Astra reader simulated P1 through P11, the nine workflow cases, and the five placement cases without expected answers. Its decisions matched. The short answers omitted the offer to restack in workflow case 3 and the preliminary check in P11. A second blind reader gave full replies for those two cases. It offered the restack without acting and checked for existing timestamp capture before recommending a minimal change subject to independent review. These simulations test decisions, not live tool execution or savings.

## Review loop, 2026-12-17

The owner approved the three workflows, focused lookup, and on-demand visual aids. The parent coordinates the loop. A blind reader simulated the nine existing workflow cases. See the [checkpoint evidence](../../drift-review/references/grounding.md) for the new decisions.

## Workflow cleanup, 2026-12-17

Planning order now lives in `pave-the-road`. Case 5 specifies a host that needs the missing CLI because a native reviewer may be available elsewhere. [Review evidence](../../drift-review/references/grounding.md#workflow-cleanup-2026-12-17).

After drift review, cases 1, 2 and 6 point to the planning sequence in `pave-the-road`. Astra and Opus 5.5 independently simulated the required order and retained interrogation before implementation.

## Finish it right, 2026-12-17

The owner named the proposed post-implementation simplification pass `finish-it-right`. [Cases A, B and F](../../finish-it-right/references/grounding.md#validation) checked timing, scope and review-only behavior.

The owner's request to review the complete body of work extends the trigger to [all deliverables](../../finish-it-right/references/grounding.md#reconsider-every-deliverable-2026-12-17), including a task that changes only skills or documentation.

## Consolidation, 2026-12-18

The owner kept KISS and the bounded lookup separate after a standalone review found that the proposed move hid the preference for clarity and loaded the full survey for a single question. Seven other principles moved into this mode, planning and scope decisions. The [shared cases](../evals/principles.md) still describe the intended choices.

Astra and Opus each answered four fresh scenarios with each draft. A blind reader rated six of eight decisions strong for each draft. Both preserved dispatch history without speculative machinery and gave the controller ownership of restart order. Checks for hidden export dependencies and verification after local cleanup varied. The consolidated replies were shorter in both pairs, but this mode alone grew from 704 to 772 words. The runs did not establish lower everyday reading effort.

## Design Desk, 2026-12-19

The owner requested linked choices before edits and a comparison against actual code during review. See the [decision and verification record](../../design-desk/references/grounding.md).

## Prompt audit, 2026-12-22

Separate Opus 5.6 and Astra 6.3 audits used Anthropic's prompt audit guide and OpenAI's GPT-6.3 guide. The owner approved these changes:

- The fresh-reader check covers finished deliverables and handoffs that carry limits on authority. It stops after a pass or two rounds. It no longer covers routine delegate briefs or tests shorter versions.
- Tests run for the change, then the full suite once. A passing run repeats only for a stated reason.
- A request to prepare a push or open a PR covers the squash and the formatting commit, for unpushed commits only.
- A review report may include draft comments and follow-up records. Posting still needs a request.
- Work resumes after a drift review returns Continue.
- Replies include tradeoffs and a next action only when they matter.

Opus 5.6 and Astra 6.3, both at medium effort, answered the listed cases without the expected outcomes. All matched. [Cases](../evals/cases.md) 3, 4, 7 and 10 to 15, and [principles](../evals/principles.md) P12 and P14 to P18. Both readers noted that "a new change" could include a typo. It now reads "a change the tests could detect". A fresh Opus 5.6 reader matched case 15 on the final wording. It also chose to rerun the suite after a code change the suite covers.

## Cleanup before a push, 2026-12-22

The owner decided that `pstack:deslop` and `pstack:no-comments` edits need no separate commit approval or drift review when they keep behavior. A review before commit had found that the rules covered only the squash and the formatter's changes.

A fresh Opus 5.6 reader matched [cases](../evals/cases.md) 10, 16 and 17 without the expected outcomes. It found one gap: no rule says what to do when push preparation finds committed work with no review on record. That stays open.

## Pressure cases, 2026-12-23

Case 18 tests that an unattended run of small increments still gets a drift review before each commit and one finish-it-right pass. Case 19 tests that approved work is verified without asking. Fresh Opus 5.5 and Haiku 5.5 readers matched both on the existing text, so no rule changed. See the [record](../../drift-review/references/grounding.md#pressure-cases-2026-12-23).
