---
name: drift-review
description: "Review work in progress across configured providers against feature intent, repository conventions, structure, naming, and tests. Use after the first representative slice, before repeating a pattern, after a design change, or to recheck fixes. Accepts uncommitted work. Gives guidance on continuing development."
---

# Drift review

Would the next slice repeat a mistake? Review the current work without editing it. Leave the checkout, tracker, and PR untouched.

## 1. Identify the checkpoint

Start with the outcome and evidence from `pave-the-road`, or recover them from the request and existing records. Distinguish what should work now from deferred work. Report uncertainty where the boundary is unclear.

Use the user's scope. By default include the feature changes since the branch point, staged and unstaged edits, and relevant untracked files. Exclude unrelated work. Identify the base, HEAD, and local changes each reviewer can see. A detached HEAD alone misses local work. If a reviewer cannot see the slice, report the gap and exclude that assessment from coverage. If the inputs change during review, recheck the affected conclusions or mark them stale.

On a repeat, start with changes since the last checkpoint, affected callers, and unresolved findings. Reuse earlier evidence only while its inputs and assumptions hold. Widen the review when a shared decision changes or the earlier scope cannot be reconstructed.

## 2. Review the slice

Run the [shared static reviews](references/static-reviews.md) across the configured providers by default, including on repeat checkpoints. Narrow the checks and the diff to the decision at hand. Honor explicit reviewer selections. Use a local check alone only when explicitly requested.

Give each reviewer the same example to trace and the same relevant changes, including uncommitted files. Before copying a pattern, check its shape and conventions. Honor both lanes for requested structural reviews.

Skip adversarial dispatch and merge checks. Flag deferred work only if today's change already breaks a requirement or prevents that work. Name the smallest check that would resolve each material uncertainty.

## 3. Decide what needs attention now

Merge duplicates and keep their sources. Skip triage when there are no findings. For findings, apply the evidence and disposition rules of `earn-its-hold` once. Defer unsettled author questions under the [consultation rule](../ask-the-gang/references/when-to-consult.md). Omit merge-only steps, votes, and merge verdicts.

If a call fails after preflight, keep completed reviews and name the dropout. If no selected reviewer assessed the current slice, report **Incomplete** and the reason. The parent counts only for an explicitly local-only review.

For completed reviews lead with **Correct before continuing** when the next step would copy a defect, depend on an invalid assumption, or make a demonstrated problem costlier to undo. Cite the next step and the consequence. Use **Check first** when missing evidence could change that decision. Otherwise say **Continue** within the reviewed scope.

Name the providers that completed the review and any gaps beside the recommendation. For a clean checkpoint, keep the result to one sentence with the example, evidence, and next step. Otherwise report consequences, gaps, and changed findings. Route an invalid design premise back to `pave-the-road` with the evidence that broke it. A local defect needs a fix and a focused recheck. Stop after the recommendation.

[Rule sources and validation](references/grounding.md).
