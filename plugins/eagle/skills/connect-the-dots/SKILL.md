---
name: connect-the-dots
description: "Look back at the decisions behind a built change, or a large part of it: how each worked out, how it could be better, and where we should have decided differently. Turns each finding into a change now, a follow-up or a lesson for the next plan. Use once the behavior is checked, or when asked how the decisions worked out."
---

# Connect the dots

**What did each decision deliver, and what would we decide now?**

Run once after the change's behavior is checked, or on request at any point. Apply changes and save the report only in that run after the behavior check, or when asked to apply changes. Any other run, including one before the work is done, a review or a question about how the decisions worked out, makes recommendations and edits nothing.

## 1. List the decisions

Take them from the plan's decision rows, the survey's picks and rejected candidates, the repository's decision records, the change's learning-debt lines and capture lines (one line per decision reversed or narrowed during the work), and the slices, layers, types and names the change added. Read the local branch reflog last, and say that it is local and may have expired. Count a commit reset or amended away only when its content is missing from the current code. One that came back in another commit is routine history.

When the change had no design choice, no capture line and no reversal, say so in one line and stop.

Give each decision its expected result from the plan row, or else from its stated reason, and say which. With neither, write "expected result not recorded".

## 2. Gather what happened

Use results that already exist: drift-review, full-review and Validate reports, fixup and rework commits, rewritten tests and reopen conditions that fired. Run no new review. For a reversal with no recorded reason, write "reason not recorded" and infer none.

## 3. Give each decision one outcome

- **Held.** It is still the best option we know, and nothing better is visible. When it delivered less than expected, state the shortfall, such as expected ten times fewer reruns and measured three.
- **Enhance.** It held, and evidence that appeared during the work shows how to improve the same choice, such as a pattern across slices or a reopen condition that fired. Name the evidence and the cost. Drop an idea with no such evidence. A decision the work already narrowed while it met its requirements is an Enhance already applied, and needs no route. One narrowed because it broke a requirement is a Should have already corrected.
- **Should have.** We would pick a different option now, by [reopen condition](../principle-reopen-condition/SKILL.md), or the work already reversed it. Label it **knew then** or **know now**, and cite dated evidence: the source that was available before the decision, or when the new fact appeared. A failure first shown by a review, a test or Validate dates from that report, unless an earlier source already showed it, so check the sources the decision cited first. With no date, label it **undated**.
- **Unknown.** A fact needed to judge it is missing, as [evidence](../principle-evidence/SKILL.md) says, such as an expected result never measured or never recorded. Say what would settle it. It needs no route.

Judge each call by what was known when it was made. A bad outcome alone doesn't make it a bad decision, and a good one doesn't make it a good decision.

## 4. Route each finding

Send a Should have that still harms the current code to `earn-its-hold` first. Then give every finding, that one included, each route that fits it:

- **Change now.** An Enhance or Should have that keeps behavior, adds no dependency and touches only your own unpublished work. Apply it, recheck it with the narrowest check that covers it, and send it through the caller's review of fixes.
- **Follow-up.** Every Enhance and Should have that neither Change now nor the work has applied, with its cost, such as one that changes behavior, adds a dependency or touches pushed work, the owner's commits, a published name or contract, or code outside the change.
- **Lesson.** A Should have corrected during the work or by Change now, and every knew then. Record it with the repository's decision records, worded for the kind of decision it applies to. When the repository names no place for them, record it where the work's progress is kept, such as workshop-mode's resume point. A reversal with no recorded reason is recorded as such, with no lesson drawn. When an eagle skill rule was, and still is, missing or misleading, and that led to a knew then, also draft an edit to that skill for the owner. Draft no skill edit for an undated call or for a rule that exists and wasn't followed.
- **Repository decision.** When a decision worked better than the repository's older choice for the same job, draft a repository-wide decision record for the owner and leave the older code alone.

## Output

One row per decision: the decision, its expected result and source, what happened and its source, the outcome with its label, and the routes. List the held decisions with where each lives as `path:line`. A run before the work is done gives their count instead. Then list the changes made, follow-ups with costs, lessons and drafts. Save the report with the change's decision records, or where the work's progress is kept. When the report, capture lines or lessons sit where the work's progress is kept, propose a tracked place for them to the owner. Leave commits, posting and tracker changes to the caller.

Read [grounding](references/grounding.md) before changing a rule.
