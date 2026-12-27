---
name: drift-review
description: "Review work in progress across configured providers against feature intent, repository conventions, structure, naming, and tests. Use before committing, before reusing uncommitted design or code, or to recheck fixes that change the design. Accepts uncommitted work. Gives guidance on continuing development."
---

# Drift review

**Knowing what we know now, should we keep building this way?**

Review only. Apply [eyes on the prize](../principle-eyes-on-the-prize/SKILL.md) to the work so far. Before refining the next increment, look for work the feature no longer needs.

Skip this review for a commit that only applies formatting, applies `pstack:deslop` or `pstack:no-comments` edits that keep behavior, squashes reviewed commits, or fixes review findings without changing the design. Check those fixes yourself.

## 1. Identify the checkpoint

Recover the outcome and proof from `pave-the-road` or existing records. Separate today's obligation from deferred work, and flag uncertainty.

Honor explicit scope. Otherwise cover the feature since the branch point, including staged, unstaged and relevant new files. Identify base and HEAD, and make sure every reviewer sees the same changes. A detached HEAD misses local work.

On a repeat, start with the delta, affected callers and open findings. Widen when a shared decision changed or scope is uncertain. Reuse valid evidence.

## 2. Review the slice

Plan and run [shared static reviews](references/static-reviews.md) across configured providers. Include structural assessments only when requested. Keep explicit reviewer choices until they are changed or expire, even after a failed call. Trace one relevant example. Before copying a pattern, check its shape and conventions. Skip adversarial and merge checks.

Flag deferred work only if the current change already violates a requirement or prevents that work. Recheck missing or stale coverage, or exclude it explicitly.

When a [Design Desk](../design-desk/SKILL.md) review exists, validate its snapshot and compare approved choices with actual names, patterns and behavior in this slice. Check supplied observations against the actual diff. Report choice, observation and current evidence, including new names, stale premises and exceptions used outside their scope. Keep holds and drafts out of approvals. Reopen only affected choices. A missing canvas alone is no finding.

## 3. Decide what needs attention now

Triage once with `earn-its-hold`. Merge duplicates and keep their sources. Omit merge-only steps and verdicts. Lead with the first outcome that applies.

- **Incomplete.** No selected reviewer covered the slice or a required independent check lacks coverage. Name the gap. The parent counts only for explicitly local review.
- **Correct before continuing.** The next step repeats a defect, relies on a false assumption or raises the cost of a demonstrated problem. Cite the consequence. Return changed premises to `pave-the-road`. For local defects, recommend a focused fix and a recheck.
- **Check first.** Name the smallest check that could change the decision.
- **Continue.** Give coverage, example, evidence and next step in one sentence.

Report changes and gaps. The review ends at its recommendation. On Continue, resume the approved work without asking again.

[Sources](references/grounding.md)
