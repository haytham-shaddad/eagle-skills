# Grounding

## Independent structural checks, 2026-12-27

The owner asked for separate calls when requesting independent structural checks, without extra work on ordinary reviews. A bundled reviewer can cover a missing provider's checks. A dedicated reviewer cannot cover a different assignment.

On native Amp, case 48 ran once with Opus 5.6 on structure and GPT-6.3 Astra on quality, both at medium effort. Each read the same disposable refactor of `instructionFiles`: base `d3a2fb9b`, staged blob `d0f8e4d1`, working blob `fcf9dffb` and untracked scope `b1ba0fcd`. Both returned clean results, triaged once. For case 50 on static rules `c10da173` and drift `fbd2e2e5`, the quality check needed an absent policy file. Three calls saw those same inputs. Opus completed once. Astra failed twice reading the file. The reviewer retained structure and held the simulated commit with quality uncovered. No credentials were changed. The signed-out preflight case was a reader exercise only.

A blind GPT-6.3 Astra reader at medium effort matched 14 of 16 drift cases. It omitted scope in 23 and receipts and triage in 48. Its answers also exposed weak expectations around default selection and retries. After restoring opt-in structural checks and limiting post-launch retries, a fresh reader matched 17, 19, 21, 23, 28, 38 and 48–51. The earlier matches for 22, 25, 27, 29, 52 and 53 were not rerun.

## Review loop, 2026-12-17

The owner wanted frequent checks against feature intent, earlier skill findings, and decisions. Reuse overlooked capabilities. Suggest a search only for the uncovered need. Keep local work visible, give no merge verdict, and spend agent tokens and reviewer attention on decisions that can change the next step. The checkpoint and final review share the static checks.

Fresh readers simulated the [workflow cases](../evals/cases.md) without the expected answers. The first run covered the original fifteen cases. The review led to three more cases for repeated guards, named independent reviewers, and different increments. The Windows sandbox prevented the isolated Claude review. Opus 5.5 separately read the instructions. Astra probed the source and found two stale final-review cases. These checks did not exercise a live PR.

A second fresh reader checked cases 1, 8 and 11 through 18 after the edits. It checked the first guard before reuse, preflighted only the requested reviewer, and revisited the earlier caller after a default changed. It also batched public names at step 7 and deferred the reversible alternatives.

## Provider selection, 2026-12-17

The owner requested multiple providers for drift review. This supersedes the local default above. Astra and Opus 5.5 independently reviewed the working change in parallel. Both selected the first Claude entry and Codex for a repeat checkpoint. After clarifying one-off fixes and coverage gaps, a fresh reader simulated six cases covering an isolated fix, an explicit checkpoint, partial and total dropouts, local-only review and a final adversarial-only request. The dropout cases were simulated.

## Workflow cleanup, 2026-12-17

The owner requested a review of the four local commits that ended with running the configured providers in parallel by default. Astra and Opus 5.5 both identified the duplicated preflight and outdated local-only drafts. One shared procedure now selects reviewers, checks access before dispatch, and counts only current coverage. Default selection remains one reviewer per provider. Explicit choices override that default. The reopening criteria in `earn-its-hold` step 4 cover stronger evidence even when assumptions hold.

Fresh readers simulated checkpoint cases 1–27, all 18 final-review cases, and the discovery, owner workflow, placement, and triage cases without expected answers. A two-provider follow-up distinguished the default repeat from local-only and interrogation-only requests. These were decision checks, not a live PR review.

A fresh reader then checked cases 2, 8, 18, 19, 28 and 29, final-review cases 1, 3, 14 and 15, and owner workflow case 5. It kept both explicitly named Claude models, used an agreed chat example as the checkpoint spec, and stopped before launching a reviewer missing the uncommitted fix.

The owner approved retaining an explicit reviewer choice across checkpoints in the same task. Astra and Opus 5.5 independently simulated cases 30 to 33. Both retained a task-wide choice, let a one-checkpoint limit expire, honored a new selection, and retried the configured panel after a dropout.

## Design Desk, 2026-12-19

The owner requested linked choices before edits and a comparison against actual code during review. See the [decision and verification record](../../design-desk/references/grounding.md).

## Review timing, 2026-12-22

The owner set two triggers, before committing and before reusing uncommitted design or code. They replace the review after each meaningful increment and before every copy. The owner also approved skipping formatting, squashes of reviewed commits, and review fixes that keep the design.

The owner decided that an unavailable reviewer holds only the review and dependent work. Reports stay outside every worktree until all reviewers finish, then move to the repository's folder.

Opus 5.6 and Astra 6.3, both at medium effort, answered the listed cases without the expected outcomes. All matched. Cases 6, 16, 18, 19, 23 to 25 and 34 to 40. Case 18 now states that the commit is next. The description was then limited to fixes that change the design, and a fresh Opus 5.6 reader matched cases 35 and 36 on the final wording.

The owner later added cleanup edits that keep behavior to the skipped commits. See the [decision and result](../../workshop-mode/references/grounding.md#cleanup-before-a-push-2026-12-22).

## Pressure cases, 2026-12-23

The owner asked for a review of Addy Osmani's [agent-skills](https://github.com/addyosmani/agent-skills) (MIT, commit `702dac3`) for parts that fit eagle. The owner's review of a week of sessions found agents skipping drift-review, finish-it-right and find-its-tests and asking approval for reversible steps [Stated]. Two of Osmani's ideas target that failure. His skills carry tables of excuses for skipping a step, each with a rebuttal. His evals include pressure cases that argue for skipping the workflow through time pressure, sunk cost or authority. A search of eagle and pstack 1.22.0 found neither.

Eagle-worded cases cover these pressures, with no text copied: drift-review cases 41 to 45, finish-it-right cases R to T, haytham-mode cases 18 and 19, pace-it-safe case 8 and find-its-tests cases 1 to 3. Some of them also tested three candidate additions: a closing report that names skipped steps, a real boundary for rollback tests, and leaving the author's verdict out of a reviewer brief.

Fresh Opus 5.5 and Haiku 5.5 readers at default effort read haytham-mode, principle-decision-ownership, pace-it-safe, drift-review with its static reviews, finish-it-right and find-its-tests as they stood when push preparation first committed cleanup edits, without the expected outcomes. On the first drafts both matched every case, though only because the first draft of R allowed Haiku's report-and-offer answer. Both rejected the author's own reading, size, passing tests, a deadline and sunk effort as reasons to skip.

Codex `gpt-6.3-astra` and Claude Opus 5.5 then reviewed the drafts. They found that cases R, 45 and pace-it-safe 8 left authorization open, and that find-its-tests case 3 was not concrete. They also found that the verdict case tested a sentence no rule states, so that case was removed. After the corrections, both readers matched cases 45, R, 18, pace-it-safe 8 and find-its-tests 3. The cases stay as regression checks. The run showed no gap that a rebuttal table or the candidate additions would close, so no SKILL.md changed.

Reader simulations do not reproduce skipping late in a long session, where the step is never loaded. That failure needs a check that runs outside the prompt. Osmani's hooks inject context, hide code from simplification and cache documentation, and none enforces a workflow step.

## Workshop mode, 2026-12-23

"When it says Continue, resume the approved work without asking again" moved here from `haytham-mode`, which the rebuild deleted. Case 13 of `workshop-mode` still tests it. See the [record](../../workshop-mode/references/grounding.md#workshop-mode-2026-12-23).

## A provider that can't run, 2026-12-24

The owner decided that a review continues with the remaining providers when one can't run, such as after an expired login, and names the gap and its remedy in the report. Before, the review and the commit were held until he answered. pstack's `interrogate` already continued with a named dropout, so the two now agree. The hold remains when a selected pass has no provider left, or when reviewers can't get the same inputs or a required worktree. The review of PR 2824, where both adversaries lost their worktrees, is still held: `full-review` case 1. Case 38 changed its expected decision, and case 46 keeps the hold when the only selected provider is down.

## Regret and wow, 2026-12-25

Haytham asked for this lens in the reviews. The static reviews now report the result of `find-its-shape` step 6, and case 47 covers a wow and a private rename. See the [record](../../find-its-shape/references/grounding.md#regret-and-wow-2026-12-25).
