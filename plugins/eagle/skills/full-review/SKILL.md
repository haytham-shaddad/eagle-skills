---
name: full-review
description: "Assess merge readiness for a pull request, branch, or commit range. Use for a final review, full review, all review lanes, or a requested subset. Review the pinned change, interrogate it, and verify acceptance criteria."
---

# Full review

Can the complete change merge? Leave the user's checkout untouched. Do not fix code, stage, commit, post comments, or vote.

## 1. Pin the change

Record the target branch, target SHA, and head SHA. For a PR, including a merged PR, use the reviewed iteration's target and source. For a branch use the target and tip. Diff their merge base to head. For `A..B`, diff A to B. Record Preview or GA per `principle-release-type`.

Create a clean detached checkout at the pinned head. Exclude working changes.

Recover the agreed scope and exclusions from `pave-the-road` or the original sources. Use prior checkpoints to locate risks. Review the entire agreed change again, including interactions between slices.

## 2. Run independent passes

Honor subsets and exclusions. Default to all [static checks](../drift-review/references/static-reviews.md) and interrogation. Skip empty passes. For Requirements, supply the spec, linked work items, decisions, revisions, and proof through the repository's tracker workflow. For a branch or range follow commit references or repository specs. Require proof matching the pinned head.

Offer Claude security review when authentication, authorization, tenant isolation, secrets, or cryptography change. Include it only on request. Use the shared preflight and dispatch procedure once for all selected calls, including the separate passes below.

- Invoke `pstack:interrogate` once on the pinned range from the clean checkout. Preserve its panel, worktrees, brief, verification, and dropout rules. Save `interrogate.md`. Keep static findings outside its executable-proof filter.
- For a requested security review run the following command from the clean checkout. In Git Bash set `MSYS_NO_PATHCONV=1`. Save `security-review.md` or record the failure.

```sh
claude -p "/security-review Review only git diff <base SHA> HEAD" --permission-mode plan --allowedTools "Read,Grep,Glob,Bash(git diff:*),Bash(git log:*),Bash(git show:*),Bash(git status:*)"
```

## 3. Verify the agreed behavior

In a default review check existing test results for the changed behavior even without a spec. When Requirements is selected, reconcile each criterion with the reviewers' evidence. A clean adversarial report alone proves no acceptance criterion.

Within that scope, reuse proof for this head. Resolve missing or conflicting evidence with the smallest authorized check in isolation, starting with relevant existing tests. Record the command or steps, revision, expected result, and observation. If a check cannot run safely or needs unavailable data or credentials, mark it Unverified and name what would settle it. Preserve demonstrated failures.

## 4. Triage and report

Run `earn-its-hold` once on static findings, acceptance results, verified interrogate findings, and any security results. Merge duplicates with all contributing apps and reviews.

Report scope, coverage by app and review with counts, evidence paths, ledger, and verdict. List unverified criteria beside the verdict. Limit conclusions to the selected scope and verified behavior. If no adversary completed, even by request, replace the merge verdict with "Incomplete: no adversarial lane ran".

For follow-up, identify the earliest failed decision. A broken premise returns to `pave-the-road`. A local correction needs `drift-review`. A changed head needs a fresh final verdict. Leave implementation to the authorized workflow.

## 5. Clean up

On every exit remove only remaining worktrees created for this run with `git worktree remove <path>`. Preserve reports and receipts. Disclose cleanup failures.

[Rule sources and validation](references/grounding.md).
