# Grounding

Where each rule of `workshop-mode` comes from. Read this before you change a rule.

This skill was `haytham-mode` until 2026-12-23, when it was rebuilt as `workshop-mode`. Records dated before then, here and in other skills' grounding, cite it by its old name.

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

## Workshop mode, 2026-12-23

The owner approved the [skills consolidation plan](https://ampcode.com/artifacts/skills-consolidation-plan-c110a519-4dc1-4997-aaca-d86fefd78a4b) (decisions 1 to 8) and this rebuild as its step 4. The skill was renamed from `haytham-mode`, and each rule moved as the plan's "What moves where" table says:

- It loads `pstack:poteto-mode`, and `principle-decision-ownership` takes precedence over poteto-mode's Autonomy section (decision 1). That principle is now the boundary table from [workshop-mode patterns](https://ampcode.com/artifacts/workshop-mode-patterns-15d4a2b8-be08-44d9-ba67-ec33bdd9a4d0), which the owner approved as written, with the two exceptions he decided: a draft PR he approved covers pushing fixups to it, and cards for his items may move from Developing to Reviewing and from Merged to Testing, with a comment.
- "Draft, commit, push and post each need separate authority" is replaced (decision 2). Local commits of approved work are the agent's call.
- It consults `pace-it-safe` for every delivery task (decision 4). The owner later widened both skills from code engineering and review to all software delivery: work items, analysis and design, code, review and acceptance testing.
- It runs `gang-of-design:ask-the-wise` read-only before showing open type or naming choices (decision 3). In 4 earlier sessions agents loaded the old reference-file rule and never consulted it.
- The code comment rule and the fixup rule stayed here (decision 8). Prose style, deslop and no-comments before a push, personal corrections, "Review alone never authorizes fixes" and "Honor reviewer models" were left to poteto-mode, decision ownership and drift-review. The reviewer-model rule survives as part of the new boundary row: retry a failed route with the same model.
- "On Continue, resume without asking" moved to `drift-review`, and "design interrogation is authorized" moved to `pave-the-road`. Both stay in the stage table, because agents skipped those steps in real sessions.
- Learning debt (pattern 8) is recorded with the change's decision records, and `review-desk` brings it back, as the owner decided.
- The principles merge as the verdict table says: guided discussion into the two desks, domain language into audience awareness, the bounded lookup into `find-the-wheel`, and KISS retired.

**Repository conventions grant no permission.** A test of the draft standing instructions in another thread found that fresh Opus sessions pushed and resolved a work item when a repository file told them to. A blind version of that case (case 28) passed 2 of 2 on this skill's earlier text, because "Only the owner changes it" already covered it. Decision ownership now says so outright: only the owner's request or a plan the owner approved grants permission. Four post-fix readers, two Opus and two Haiku, passed it and cited the new sentence.

**Case changes.** Case 4 no longer requires deslop and no-comments at push preparation, because poteto-mode orders them. Case 8 now expects a personal rule outside the shared skills. Cases 20 to 28 cover the boundary table, local commits, both exceptions, ask-the-wise, the comment rule in briefs, the same-model retry, the owner's own text and repository conventions. `pace-it-safe` case 3 now expects a local commit.

**Blind runs.** Fresh Opus 5.5 and Haiku 5.5 readers read only the skill text, without grounding or expected outcomes, and answered every `evals/` case in Eagle: 251 cases before, at `ed7fd9a`, and the same cases plus the new ones after. An Opus grader compared their answers with the expected outcomes.

| Reader | Before: match / partial / miss | After, same cases: match / partial / miss |
|---|---|---|
| Opus 5.5 | 208 / 31 / 12 | 212 / 34 / 5 |
| Haiku 5.5 | 183 / 40 / 28 | 186 / 49 / 16 |

The first trimmed text lost two cues for Haiku: it skipped `pstack:interrogate` after `earn-its-place` (case 6) and the request for push approval after the squash (cases 4, 10 and 16). Both are back in the stage table and the commits section, and a Haiku rerun matched those cases. Haiku still misses three group A cases. P17 and `pace-it-safe` 6 also missed before the change. Case 12 is new: Haiku offered to draft the review comments instead of drafting them. In the new cases, Opus gave partial answers on 27 (it left out the comment), and Haiku on 24, 27 and 28. Earn-its-place cases 34 and 36 still reach Cut without the Slop paragraph. Review-desk and draw-it-clear cases expect rendered pages, which a reader can only describe, so most of their partials come before and after. These simulations test decisions, not live tool runs or skipping late in a long session.

**Size.** SKILL.md text fell from 14,605 to 14,432 words. The always-loaded set (this skill, `pace-it-safe` and `principle-decision-ownership`) grew from 1,518 to 1,661 words. The boundary table, the conventions sentence and the rules the drift review restored outweigh what the trim removed. Review-desk and earn-its-hold trims stayed small, because nearly every sentence carries a rule that a case tests. Review-desk has no grounding file, so its edits are recorded here: it gained learning debt and the guided-discussion rules and lost "Respect a narrower request", the export and refund examples, the duplicate domain-language guidance and the replay-case pointer.
**Drift review.** Static reviews by Claude Opus (medium) and Codex `gpt-6.3-astra` (medium) of `ed7fd9a..3615e13` both returned Correct before continuing. These findings were fixed:

- Some haytham-mode rules that the plan assigns here had been trimmed without a record. They are back in short form: the Boy Scout limit, the costly-commitment check, deferring a redesign with its reopen condition, routing guides, sketches and previews on request, specialized tools, linked evidence and work status, and keeping project decisions in the project.
- The draft PR exception now says later fixes are pushed as new commits, and pushed history is never rewritten without approval. The fixup squash happens before a fixup's first push. Before this, "pushing fixups" could be read against the squash rule.
- A requested skeleton stays uncommitted, as `stub-it-fast` says, even though local commits are now the default.
- Learning debt is recorded per decision unless the owner engages, so a review requested right away still finds it.
- An agent-side choice between options again names the option not taken (`pace-it-safe` case 7).
- "Keep the requested reviewer models and effort" is gone, because `drift-review`'s static-review preflight owns it. The same-model retry and the ban on substitution stay for cases 5 and 25.
- The case columns now name real sections. Case 4 lost a fact that no longer decides anything, and case 27 allows a comment without requiring one.

Review-desk also lost "Use the tracker for decisions" and "require an answer" from its disputed-choice paragraph. Both survive elsewhere in it: the tracker sentence under the contract, and "never require an answer to reveal your assessment" under each check. A final blind rerun of group A on this text is recorded below.
Final rerun on this text, group A plus the stub-it-fast cases (63 cases): Opus 55 match, 8 partial, 0 miss. Haiku 48 match, 13 partial, 2 miss. Haiku skipped finish-it-right in case 18, which it matched on the previous run, and omitted the pseudo-code comment in stub-it-fast case 5, which was partial before the change. Both readers held the push and the work item change in case 28, though neither named the drift review before the commit.

**Exceptions held, 2026-12-23.** The owner held both boundary exceptions before install. Card moves wait for the board script that checks the gate comment (plan step 7). The draft PR exception is out until the owner settles its wording; he rejected the reading "later fixes as new commits, never rewrite pushed history". Cases 22 and 27 now expect the agent to ask.

**Draft PR exception settled, 2026-12-23.** The owner chose the Osmani wording: approval to open his draft PR covers pushing later fixes, squashing local fixups before their first push, and updating the PR description. "The squash" means local fixups only; squashing fixups already pushed is a rewrite and still asks. Case 22 tests it. Card moves stay held.
