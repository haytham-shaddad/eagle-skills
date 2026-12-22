# Grounding

## Review loop, 2026-12-17

The owner wanted frequent checks against feature intent, earlier skill findings, and decisions. Reuse overlooked capabilities. Suggest a search only for the uncovered need. Keep local work visible, give no merge verdict, and spend agent tokens and reviewer attention on decisions that can change the next step. The checkpoint and final review share the static checks.

Fresh readers simulated the [workflow cases](../evals/cases.md) without the expected answers. The first run covered the original fifteen cases. The review led to three more cases for repeated guards, named independent reviewers, and different increments. The Windows sandbox prevented the isolated Claude review. Opus 5.5 separately read the instructions. Astra probed the source and found two stale final-review cases. These checks did not exercise a live PR.

A second fresh reader checked cases 1, 8 and 11 through 18 after the edits. It checked the first guard before reuse, preflighted only the requested reviewer, and revisited the earlier caller after a default changed. It also batched public names at step 7 and deferred the reversible alternatives.

## Provider selection, 2026-12-17

The owner requested multiple providers for drift review. This supersedes the local default above. Astra and Opus 5.5 independently reviewed the working change in parallel. Both selected the first Claude entry and Codex for a repeat checkpoint. After clarifying one-off fixes and coverage gaps, a fresh reader simulated six cases covering an isolated fix, an explicit checkpoint, partial and total dropouts, local-only review and a final adversarial-only request. The dropout cases were simulated.

## Workflow cleanup, 2026-12-17

The owner requested a review of the four local commits through 308c05c. Astra and Opus 5.5 both identified the duplicated preflight and outdated local-only drafts. One shared procedure now selects reviewers, checks access before dispatch, and counts only current coverage. Default selection remains one reviewer per provider. Explicit choices override that default. The reopening criteria in `earn-its-hold` step 4 cover stronger evidence even when assumptions hold.

Fresh readers simulated checkpoint cases 1–27, all 18 final-review cases, and the discovery, owner workflow, placement, and triage cases without expected answers. A two-provider follow-up distinguished the default repeat from local-only and interrogation-only requests. These were decision checks, not a live PR review.

A fresh reader then checked cases 2, 8, 18, 19, 28 and 29, final-review cases 1, 3, 14 and 15, and owner workflow case 5. It kept both explicitly named Claude models, used an agreed chat example as the checkpoint spec, and stopped before launching a reviewer missing the uncommitted fix.

The owner approved retaining an explicit reviewer choice across checkpoints in the same task. Astra and Opus 5.5 independently simulated cases 30 to 33. Both retained a task-wide choice, let a one-checkpoint limit expire, honored a new selection, and retried the configured panel after a dropout.

## Design Desk, 2026-12-19

The owner requested linked choices before edits and a comparison against actual code during review. See the [decision and verification record](../../design-desk/references/grounding.md).

## Review timing, 2026-12-22

The owner set two triggers, before committing and before reusing uncommitted design or code. They replace the review after each meaningful increment and before every copy. The owner also approved skipping formatting, squashes of reviewed commits, and review fixes that keep the design.

The owner decided that an unavailable reviewer holds only the review and dependent work. Reports stay outside every worktree until all reviewers finish, then move to the repository's folder.

Opus 5.6 and Astra 6.3, both at medium effort, answered the listed cases without the expected outcomes. All matched. Cases 6, 16, 18, 19, 23 to 25 and 34 to 40. Case 18 now states that the commit is next. The description was then limited to fixes that change the design, and a fresh Opus 5.6 reader matched cases 35 and 36 on the final wording.

The owner later added cleanup edits that keep behavior to the skipped commits. See the [decision and result](../../haytham-mode/references/grounding.md#cleanup-before-a-push-2026-12-22).
