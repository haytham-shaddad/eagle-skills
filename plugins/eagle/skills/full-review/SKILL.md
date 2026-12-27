---
name: full-review
description: "Assess merge readiness for a PR, branch, or commit range. Use for a full or final review, all lanes, or a requested subset."
---

# Full review

Assess merge readiness. Leave the user's checkout untouched. No fixes, staging, commits, comments or votes.

## 1. Pin the change

Record the target branch, target and head SHAs, and Preview or GA per `principle-release-type`. Use the reviewed PR iteration, even after merge, or else the branch target and tip. Diff merge base to head. For `A..B`, compare the endpoints.

A requested re-review of a new PR iteration covers the author's changes since the reviewed commit, without changes merged from the target, and the author's replies. Recheck earlier results those changes touch, carry the rest forward with their revision, and say which results the new verdict reused.

Use a clean detached checkout at head. Recover scope and exclusions from `pave-the-road` or the original sources. Outside a re-review, recheck the entire agreed change across slices, using checkpoints to locate risks.

## 2. Run independent passes

By default, run all [static checks](../drift-review/references/static-reviews.md) and interrogation. Honor subsets and exclusions. Skip empty passes. For Requirements, supply specs, work items, decisions, revisions and matching proof through the repository tracker. For branches and ranges, follow commit references or specs.

Offer Claude security review for changes to authentication, authorization, tenant isolation, secrets or cryptography. Include it only on request. Use the linked preflight, and dispatch once across all selected calls.

Run selected passes from the clean checkout.

- Invoke `pstack:interrogate` once on the pinned range, unchanged, including panel, worktrees, brief, verification and dropout rules. Save `interrogate.md`. Keep static findings outside its executable-proof filter.
- For a requested security review, set `MSYS_NO_PATHCONV=1` in Git Bash. Save `security-review.md` or record the failure.

```sh
claude -p "/security-review Review only git diff <base SHA> HEAD" --permission-mode plan --allowedTools "Read,Grep,Glob,Bash(git diff:*),Bash(git log:*),Bash(git show:*),Bash(git status:*)"
```

## 3. Verify the agreed behavior

Default reviews check existing test results, even without a spec. For Requirements, reconcile each criterion with head-specific evidence. A clean interrogation proves no criterion.

Resolve gaps or conflicts with the smallest isolated authorized check, starting with existing tests. Record the command or steps, revision, expectation and observation. Preserve failures. Mark blocked checks Unverified and say what would settle them.

## 4. Triage and report

Before triage, collect the consequential type, function and naming questions that conventions and precedents leave open. Run `gang-of-design:ask-the-wise` read-only once per pattern for evidence, reusing an earlier answer that covers the same question, and pass its advice to triage. Run `earn-its-hold` once across static findings, acceptance results, verified interrogation findings and security results. Deduplicate with attribution.

Report scope, coverage counts by app and review, evidence paths, ledger, and a verdict limited to verified scope. Show unverified criteria alongside it. A missing required independent check makes the review Incomplete even if both adversaries finished. If no adversary completed, even by request, replace the verdict with "Incomplete: no adversarial lane ran".

Send the earliest failed premise to `pave-the-road` and local corrections to `drift-review`. A changed head needs a fresh verdict. After a fix or a change the owner asked for, the session that gave the verdict may restate it for the new head. It covers the change and the earlier results it touches, says which results it reused, and runs a new panel only when the change altered the design.

## 5. Clean up

On every exit, use `git worktree remove <path>` only for remaining worktrees this run created. Keep reports and receipts. Disclose cleanup failures.

[Rule sources and validation](references/grounding.md).
