# Grounding

Where each rule of `full-review` comes from. Read this before you change a rule.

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
| 1. Fix the scope, step 5 | Check that `pstack:interrogate` and the Codex review can start before any lane starts, and stop when one cannot. | The review of PR 2824 for PBI 13326, 2026-12-02 and 2026-12-06: automatic approval review rejected the adversaries' worktrees and the `codex review` command, both lanes were recorded as dropouts after the other lanes had run, and the review gave its verdict on the other lanes' five holds [checked in `.ai-team/2824-full-review/reports/`]. A week later, at fff246962, interrogate and the Codex review found four more holds in the same join code (ledger rows 1, 2a, 2b, 2c). The map module differs by one line between the two heads, so the defects were present at the first review [inferred]. |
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
