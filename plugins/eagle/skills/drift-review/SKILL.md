---
name: drift-review
description: "Review work in progress across configured providers against feature intent, repository conventions, structure, naming, and tests. Use after the first representative slice, before repeating a pattern, after a design change, or to recheck fixes. Accepts uncommitted work. Gives guidance on continuing development."
---

# Drift review

Would the next slice repeat a mistake? Review the current work without editing it. Leave the checkout, tracker, and PR untouched.

## 1. Identify the checkpoint

Start with the outcome and evidence from `pave-the-road`, or recover them from the request and existing records. Distinguish what should work now from deferred work. Report uncertainty where the boundary is unclear.

Use the requested scope. By default include the feature since the branch point, staged and unstaged edits, and relevant untracked files. Identify the base and HEAD. Verify that every reviewer sees the same local edits and new files. A detached HEAD alone omits them. Exclude unrelated work.

On repeats, start with the delta, affected callers, and open findings. Reuse evidence while its inputs and assumptions hold. Widen the review when a shared decision changes or the previous scope is unclear.

## 2. Review the slice

Run the [shared static reviews](references/static-reviews.md) across configured providers by default. On repeats within the same task, keep the owner's explicit reviewer selection until they change it or its stated scope ends. A failed call does not change the selection. Narrow the checks to the next decision. Trace one affected example. Before copying a pattern check its shape and conventions. Include both structural assessments when structural review is requested. Skip adversarial and merge checks.

Flag deferred work only if the current change already breaks a requirement or prevents that work. If inputs change or a reviewer missed relevant files, recheck affected conclusions or mark them stale and exclude them from coverage.

## 3. Decide what needs attention now

Triage findings once with `earn-its-hold`. Merge duplicates with their sources and omit merge-only steps and verdicts. Lead with the first applicable outcome.

| Outcome | When | Next step |
|---|---|---|
| Incomplete | No selected reviewer assessed the current slice. The parent counts only for an explicitly local review. | Name the missing coverage. |
| Correct before continuing | The next step would copy a defect, rely on an invalid assumption, or make a demonstrated problem costlier to undo. | Cite the consequence. Return a failed premise to `pave-the-road` or recommend a local fix and recheck. |
| Check first | Missing evidence could change the decision. | Name the smallest decisive check. |
| Continue | No reason to stop within the reviewed scope. | Identify the next step. |

For a clean checkpoint combine coverage, example, evidence, and next step in one sentence. Otherwise report changed findings and gaps. Stop after the recommendation.

[Rule sources and validation](references/grounding.md).
