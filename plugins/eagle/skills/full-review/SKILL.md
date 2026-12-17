---
name: full-review
description: "Assess merge readiness for a pull request, branch, or commit range. Use for a final review, full review, all review lanes, or a requested subset. Review the pinned change, interrogate it, and verify acceptance criteria."
---

# Full review

Can the complete change merge? Leave the user's checkout untouched. Do not fix code, stage, commit, post comments, or vote.

## 1. Pin the change

Record the target branch, target SHA, and head SHA. For a PR, including a merged PR, use the reviewed iteration's target and source. For a branch use the target and tip. Diff their merge base to head. For `A..B`, diff A to B. Record Preview or GA per `earn-its-hold`. Default to GA.

Create a clean detached checkout at the pinned head. Exclude working changes. Store reports and receipts in the repository's temporary agent folder or host scratch space outside the worktrees.

Recover the agreed scope and exclusions from `pave-the-road` or the original sources. Use prior checkpoints to locate risks. Review the entire agreed change again, including interactions between slices.

## 2. Run independent passes

Honor subsets and exclusions. Prepare the selected [static calls](../drift-review/references/static-reviews.md) before checking access. Skip empty passes. Before any dispatch, preflight all selected calls together using pstack's `poteto-mode/references/provider-dispatch.md`. Resolve the configured panel, announce calls, and check routes, permissions, and required adversary worktree access. If blocked, name affected calls and remedies. Stop and ask whether to proceed without them. Never substitute providers or weaken isolation.

The parent starts the selected passes in parallel.

- Run the prepared static reviews against the pinned change. Use the completed preflight. Skip the development checkpoint's triage and recommendation.
- Invoke `pstack:interrogate` once on the pinned range from the clean checkout. Preserve its panel, worktrees, brief, verification, and dropout rules. Save `interrogate.md`. Keep static findings outside its executable-proof filter.
- Offer Claude security review when authentication, authorization, tenant isolation, secrets, or cryptography change. Run only on request from the clean checkout. In Git Bash set `MSYS_NO_PATHCONV=1`. Save `security-review.md` or record the failure.

```sh
claude -p "/security-review Review only git diff <base SHA> HEAD" --permission-mode plan --allowedTools "Read,Grep,Glob,Bash(git diff:*),Bash(git log:*),Bash(git show:*),Bash(git status:*)"
```

## 3. Verify the agreed behavior

For a default full review, check existing test results for the changed behavior at the pinned head, even if no spec exists. If proof is missing, run relevant existing tests where authorized and feasible. Report what ran, what passed or failed, and what remains unverified. Honor explicit subsets and exclusions.

When Requirements is selected, reconcile the reviewers' evidence against each in-scope criterion. Reuse valid proof for this head. For missing or conflicting proof, run the smallest authorized check that exercises the criterion in an isolated environment. Record the command or steps, revision, expected result, and observed result.

If no spec is available, report Requirements skipped and the coverage gap. If a check needs unavailable data, credentials, or an unsafe external action, mark it Unverified and name what would settle it. A clean adversarial report proves no acceptance criterion by itself. Preserve demonstrated failures even when other criteria remain unverified.

## 4. Triage and report

Account for every selected call and section. A dropout affects only that call. Run `earn-its-hold` once on static findings, acceptance results, verified interrogate findings, and any security results. Merge duplicates with all contributing apps and reviews.

Report scope, coverage by app and review with counts, evidence paths, ledger, and verdict. Put dropouts, exclusions, and unverified criteria beside the verdict. Limit conclusions to the selected scope. If a requested subset omits acceptance checks, label the verdict as limited to that subset. Never claim readiness for unverified behavior. If no adversary completed, even by request, replace the merge verdict with "Incomplete: no adversarial lane ran".

For follow-up, identify the earliest failed decision. A broken premise returns to `pave-the-road`. A local correction needs `drift-review`. A changed head needs a fresh final verdict. Leave implementation to the authorized workflow.

## 5. Clean up

On every exit remove only remaining worktrees created for this run with `git worktree remove <path>`. Preserve reports and receipts. Disclose cleanup failures.

[Rule sources and validation](references/grounding.md).
