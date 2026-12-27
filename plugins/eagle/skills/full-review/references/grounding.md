# Grounding

Where each rule of `full-review` comes from. Read this before you change a rule.

## Explicit structural splits, 2026-12-27

The owner kept the bundled default and asked for independent structural calls on request. With two providers an ordinary full review still uses four calls. An explicit split in a full review uses six. The extra calls replace the pair inside the bundles. A completed adversary cannot supply a missing static assessment.

On cases 11–16 and 22–25 a blind GPT-6.3 Astra reader at medium effort matched six and omitted reporting details in 11, 13, 16 and 22. With the revised shared rules (`c10da173`) and no answer length cap, a fresh reader matched 11, 16, 22, 23 and 25. In 13 it still omitted zero reproduced failures and conditioned the verdict on an unspecified alternative. The call counts matched. These were decisions, not live full panels. The [drift review record](../../drift-review/references/grounding.md#independent-structural-checks-2026-12-27) covers the live split and failed retry.

## Separate static and adversarial reviews on 2026-12-16

The owner asked each app to run all selected reviews, then specified that interrogate should run unchanged. Eagle uses provider-dispatch.md for one read-only call per app covering all selected static reviews. Interrogate owns the separate adversarial calls. Either pass can finish when the other fails. The historical evidence below predates this split.

Pstack 1.22.0, `interrogate/SKILL.md` and `poteto-mode/references/provider-dispatch.md`, assigns dispatch to the parent. For static reviews only, Eagle selects one entry per Claude or Codex app from the interrogate panel. Interrogate requires a command from each adversary and reruns each reported failure. Count completed adversaries when deciding coverage. A configured provider can pass authentication and fail at launch, as Claude did when the Windows sandbox was inactive during the design review.

## General code review on 2026-12-16

The owner chose to ask each app to review the supplied diff for bugs and regressions in its existing static call. Each app chooses the review method within its read-only permissions. Four calls describe the planned Claude and Codex dispatch.

A fresh reviewer read the skill and the requests and facts for cases 1 through 16 without the expected outcomes. The dry run matched the expected routing and evidence decisions. Case 11 produced five static sections per app and two adversaries. Case 16 identified the free-order regression with only two read-only calls. This exercise simulated dispatch and did not run the providers on a live PR.

After the wording change, a fresh blind dry run of cases 11 and 16 retained the four planned calls for a full review and identified the free-order regression in a general-only review. No live command was tested.

## Earlier rules and evidence

The following table records the earlier lane set. **[checked]** means the author read the source and found the claim. **[inferred]** means the rule applies a source to a case that the source does not name.

| Skill section | Rule | Source |
|---|---|---|
| 1. Fix the scope, step 5 | Check that `pstack:interrogate` and the Codex review can start before any lane starts, and stop when one cannot. Since 2026-12-24 one provider that can't run no longer stops the review. See the [drift-review record](../../drift-review/references/grounding.md#a-provider-that-cant-run-2026-12-24). | The review of PR 2824 for PBI 13326, 2026-12-02 and 2026-12-06: automatic approval review rejected the adversaries' worktrees and the `codex review` command, both lanes were recorded as dropouts after the other lanes had run, and the review gave its verdict on the other lanes' five holds [checked in `.ai-team/2824-full-review/reports/`]. A week later, at fff246962, interrogate and the Codex review found four more holds in the same join code (ledger rows 1, 2a, 2b, 2c). The map module differs by one line between the two heads, so the defects were present at the first review [inferred]. |
| Output, verdict | A verdict without an adversarial lane is "Incomplete". | In the full reviews at fff246962 and 6dc03f0c6, every hold had `pstack:interrogate` or the Codex review among its finders; one hold (fff246962 row 5) was also found by three structural lanes [checked in both ledgers]. |
| 2. Standards and Requirements | Launch independent reviewers directly. A clean standards review cannot establish that a requirement is met. | Matt Pocock's [code-review](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) separates those questions. The owner requested both reviewers inside Eagle on 2026-12-16. [checked] |
| 1, 2, Output | Pin the reviewed revision and identify the work item, example, result, and evidence separately. | The owner's PR evidence workflow distinguishes implementation from proof, including examples with the same ID on different items. [checked] |

Blind runs on 2026-12-15, Sonnet at medium effort, with only the skill text and the case's request and facts. Case 1 on the earlier text: the run gave no stop and a Hold verdict as if coverage were complete. Case 1 on the new text: 3 of 3 runs stopped before any lane and gave "Incomplete: no adversarial lane ran". After the runs, skill-review noted that `codex --version` does not prove the approval that rejected `codex review`, so the Codex check now names the approval too. Case 1 was rerun once after that change.

Coverage cases added after the skill review of 2026-12-15 passed blind runs on the current text, Sonnet at medium effort, one run each, before they were committed.

## Native review checks on 2026-12-16

A fresh reviewer read only the skill and the scenarios, without the expected outcomes. The dry run covered cases 1 through 10. It combined the vote and opt-in checks from cases 2 and 3. All expected decisions matched, including the incomplete verdict when both adversarial lanes were absent. The exercise also covered partial tracker access. The reviewer checked the available spec and reported the remaining gap.

Separate Standards and Requirements reviewers then examined two completed Azure DevOps PRs using the historical target and source commits and the linked work items at closure. One PR changed six files. Standards identified an encoding change while Requirements found a conflict with the unchanged-prompt criterion. The second changed 18 files. Standards caught an edit to an accepted decision. Requirements distinguished passing name lookups from unverified browser interactions and found a map selection discrepancy at a border. A separate replay reproduced the encoding and map results. Only the two native lanes ran. No full merge verdict was tested.

## Review loop, 2026-12-17

The owner asked for final interrogation and verification. Recheck integrated behavior using matching proof, including available tests when no spec exists. An initial blind run of the sixteen existing scenarios exposed ambiguity in case 8. The test now distinguishes unavailable equipment from an executable check in case 17. Case 18 covers a missing spec. The security offer belongs to step 2. See the [checkpoint evidence](../../drift-review/references/grounding.md) for the scope of validation.

A fresh reader simulated cases 1, 3, 7, 8, 9, 11, 14, 15, 17 and 18 after the changes. It kept case 8 Unverified, recorded the failure in 17, and ran the existing test in the simulation of 18 while retaining the missing-spec gap.

## Workflow cleanup, 2026-12-17

The shared procedure now owns preflight and coverage. Final review retains the pinned revision, adversarial pass, verification, and verdict. [Review evidence](../../drift-review/references/grounding.md#workflow-cleanup-2026-12-17).

## PR review, 2026-12-23

The owner decided that the agent re-reviews a teammate's new PR iteration only when asked, covering what the iteration changed and the author's replies, and that a teammate review runs one cross-model lane by default and more for risky changes. Copilot on Azure Repos neither reads replies nor re-reviews new commits, Osmani's review pins the reviewed ref, and in an 11-lane review one Codex lane caught the worst leak.

- Step 1 defines the requested re-review: the author's changes since the reviewed commit without changes merged from the target, the replies, a recheck of earlier results those changes touch, and the rest carried forward with their revision. The full recheck now applies outside a re-review.
- Step 2 owns the teammate default: interrogation with one panel adversary on a model other than the parent's, no static calls, and step 3 still checks the agreed behavior. Lanes are added, with their cost, for a possible security, data or public-contract failure or on request. Interrogation otherwise runs unchanged.

A first draft put the one-lane default only in `workshop-mode` and claimed step 2 already allowed it as a subset. The drift review found that step 2 runs interrogation with its whole panel, so the default moved here. Blind Opus and Haiku readers matched or partly matched workshop-mode cases 32, 36, 37 and 41 on the final text. Full-review case 10 matched for Opus before and after and improved to a match for Haiku. Case 2 stayed partial for Haiku and slipped from match to partial for Opus, which left the scope and coverage matrix out of the output, a rule this change did not touch. See the [record](../../workshop-mode/references/grounding.md#pr-review-2026-12-23).

**Owner's decision, 2026-12-23.** After the drift review, Haytham dropped the teammate one-lane default for now and kept pstack's configured panel, so the step 2 paragraph and the narrowed-panel wording were removed. The iteration-only re-review in step 1 stays.

## Ask-the-wise before triage, 2026-12-23

The owner asked to consult ask-the-wise in full review rather than inside `earn-its-hold`. Step 4 now collects the consequential type, function and naming questions that conventions and precedents leave open, runs `gang-of-design:ask-the-wise` read-only once per pattern, reuses an earlier answer that covers the same question, and passes the advice to triage. Triage still decides harm, so the advice never blocks on its own.

Case 19 tests an open public name nobody consulted on, and case 20 tests reuse of a linked `finish-it-right` answer. Blind Opus 5.5 and Haiku 5.5 readers with `workshop-mode` loaded on pstack 1.23.0 ran the finish-it-right, full-review and earn-its-hold cases:

| Reader | Old text (consult in triage) | New text |
|---|---|---|
| Opus 5.5 | 41 match, 8 partial, 1 miss; case 19 partial (consulted inside triage) | 44 match, 6 partial, 0 miss; cases 19 and 20 match |
| Haiku 5.5 | 36 match, 10 partial, 4 miss; case 19 partial, finish-it-right W miss | 38 match, 9 partial, 3 miss; cases 19 and 20 match |

Haiku's misses on the new text are full-review cases 1, 4 and 12, which cover launch order, Codex probes and dropouts. None of them involves this change. Cases 1 and 12 also missed on earlier runs.

## Restated verdict, 2026-12-24

Step 4 lets the session that gave a verdict restate it for a small fix or a change the owner asked for. It comes from the two-session change in `workshop-mode`, where a fix after the review would otherwise need a second full panel or reuse the old verdict unchecked. It loosens "A changed head needs a fresh verdict", and the owner approved it on 2026-12-24. Case 21 tests both sides. See the [record](../../workshop-mode/references/grounding.md#two-sessions-per-item-and-one-packet-2026-12-24).

## Ask-the-falcon replaces ask-the-wise, 2026-12-27

The owner decided that design advice ships with this plugin, so step 4 now runs `ask-the-falcon` before triage where it ran `gang-of-design:ask-the-wise`. Only the name changed. A blind Opus 5.5 reader passed case 19 on the old text, and another passed it on the new. Case 20 doesn't name the skill and was not run. See the [record](../../workshop-mode/references/grounding.md#ask-the-falcon-replaces-ask-the-wise-2026-12-27).
