---
name: connect-the-dots
description: "Revisit finished work, or one step and every step before it, with fresh eyes: check its assumptions, decisions and constraints from raw sources, test the doubtful ones, and redo a step blind when asked, or when doubt that could change the step remains. Use only when asked to revisit work or see how its decisions worked out."
---

# Connect the dots

**What does this work rest on, does each part still hold, and what would we decide now?**

Run only when asked. An early run sees fewer outcomes. This skill edits no code and writes only its report and drafted lessons.

## 1. Start a fresh lane

The caller starts a fresh subagent with the scope, the sources below and no transcript of the work. Never use the session that made the decisions or workshop-mode's reviewer session. A lane starts no lanes, so the caller starts every lane named here.

The scope is a named step and every step before it: need, survey, rules, plan, code and tests, reviews, Validate. By default, the whole item. Later steps count as evidence and aren't graded.

## 2. Rebuild the chain from raw sources

Read the owner's words, the work item, each constraint's source, code, tests and git history with reverts, then capture lines, the repository's decision records, [learning-debt lines](../../shared/learning-debt.md), plan, survey and review reports. Read the local reflog last, and say it is local and may have expired. Count a commit reset or amended away only when its content is missing from the current code. Read no transcript or agent self-report. The work's own claims that it was tested, reviewed or checked, in commit messages, PR text or its records, are self-reports too: check each against the run, log or answers it cites, and count one you can't check as a missing source. Name each missing source. A decision that depends on one is Unknown, never Held.

## 3. Check assumptions from first principles

Write the current line in two sentences. List every premise and constraint, stated or not, with who set each constraint, where, and whether it still holds.

Read `pstack:principle-redesign-from-first-principles`. Use only its from-scratch question for the revisit: given the owner's need and verified constraints, what would we choose today? Separate requirements from assumptions the chosen solution introduced. Ask why each premise must be true, and which would break if the work failed six months on. Keep those the work depends on, with confidence and what would break each.

Give every decision an expected result and its source: a Build row's own, a quiet reopen condition for Decide or Defer, nothing needing what a Cut removed, the acceptance criteria without a plan, and the stated reason for a type, name or survey pick. With none, check it as an unstated premise. If that settles nothing, write "expected result not recorded".

## 4. Test what stays in doubt

For each premise in doubt, run the cheapest disproof: a read-only probe, a test or sandbox run, or a bug report, incident or tracker item since. This tests premises, not standards, so it is no `full-review`. A premise proven broken is a finding. When a probe needs an agent, such as a fresh reader or a lookup in a clean clone, write a facts-only brief and return it, keep the expected result, and grade what the caller brings back.

When asked, or when a premise on a step stays in doubt after its probe and the answer would change the step, write a blind redo brief: the need and verified constraints, without the original's design, tests or cases, and with no access to later commits, other branches, installed copies or the original's artifacts. The brief asks the redo to return its checks as facts, with the expected results in a separate file. Also write facts-only briefs for readers to apply each version's checks to the other: tests, blind-reader cases, or a plan's examples and test list with a row-by-row decision diff. Keep the expected results for grading. The caller then:

1. Runs the redo in an isolated worktree at the step's base, or reports it not run.
2. Starts fresh readers with those briefs and the redo's facts.
3. Saves the redo's diff and every file it wrote, ignored ones included.
4. Returns the answers, the diff, those files and the redo's expected results for grading.
5. Removes the worktree.

A redo check failing on the original exposes an assumption. An original check failing on the redo is knowledge the redo lacks. The redo never replaces the original, and adopting any part of it is a follow-up for the owner.

## 5. Give each decision one outcome

- **Held.** Still the best option we know. State any shortfall, such as ten times expected and three measured. A Defer whose reopen condition fired after the work is Held, with a follow-up to reopen it.
- **Enhance.** It held, and evidence from the work or since shows how to improve the same choice. Name the evidence and cost, or drop the idea. One narrowed while meeting its requirements is an Enhance already applied.
- **Should have.** We would pick another option now, by [reopen condition](../principle-reopen-condition/SKILL.md), or the work reversed it or narrowed it after it broke a requirement, or a redo passed every check both ways and did better on a measure the need names. Label it **knew then** or **know now**, citing the source available before the decision or when the new fact appeared. A failure first shown by a review, test, Validate or bug report dates from that report, unless an earlier source already showed it, so check the decision's cited sources first. With no date, label it **undated**. For a reversal with no recorded reason, write "reason not recorded" and infer none.
- **Unknown.** A needed fact is missing, as [evidence](../principle-evidence/SKILL.md) says. Name what would settle it and when.

Judge each call by what was known when it was made, not by its outcome alone.

## 6. Route each finding

Send a finding that still harms the current code to `earn-its-hold` first. Then give it each route that fits:

- **Back to the caller.** A fix in the caller's own unpublished work that keeps behavior or removes a defect, and meets none of the Follow-up conditions below. The caller applies it under its own rules, in workshop-mode with `drift-review`.
- **Follow-up.** Every other unapplied Enhance or Should have, with its cost, such as one adding a dependency, changing behavior beyond removing a defect, or touching pushed work, the owner's commits, a published name or code outside the change.
- **Lesson.** A Should have corrected or handed back, and every knew then. A reversal with no recorded reason gets none. When an eagle skill rule was, and still is, missing or misleading and that led to a knew then, draft an edit to it for the owner. Draft none for an undated call or an existing rule that wasn't followed.
- **Repository decision.** When a decision beat the repository's older choice for the same job, draft a repository-wide decision record and leave the older code alone.

## Output

Lead with what would change a decision now. Then the current line, the must-be-true premises with verdicts, and one row per decision with its expected result, what happened, each with its source, its outcome and routes. List held decisions with `path:line`, missing sources, probes, the redo's result or why none ran, then follow-ups with costs, lessons and drafts.

Save each lesson where repository instructions keep lessons or decision records, with the record of the decision it concerns when there is one. Save the report there only when those instructions keep review reports there too. Otherwise save it in the review artifacts folder, creating that folder when the repository or host names one, and say whether git tracks it. When none is named, return the full report to the caller and say it isn't saved. Without a place for lessons or decision records, keep the lessons in the report and add an owner row, even with no lesson, drafting a place and the instruction line naming it, since `find-the-wheel` reads past decisions only there. Create no decision-record folder. Leave commits, posting and tracker changes to the caller.

Read [grounding](references/grounding.md) before changing a rule.
