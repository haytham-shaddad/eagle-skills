---
name: finish-it-right
description: "Revisit the completed task with hindsight, simplify it, remove dead code and leftovers, and replace shortcuts while preserving behavior. Covers every deliverable, including code, tests, configuration, dependencies, docs, prompts and skills. Use after implementation, before final review, or when asked to simplify a change."
---

# Finish it right

Review your complete body of work once, after checks pass and before handoff or final review. Apply [eyes on the prize](../principle-eyes-on-the-prize/SKILL.md) to the completed task. A review request authorizes recommendations only. Never restart this pass on its own edits.

## 1. Set the scope and baseline

Honor explicit scope. Otherwise review every deliverable since the task began, including earlier commits and untracked work. Trace callers beyond the diff. Edit only what this task added, rewrote or made obsolete.

Establish the behavior to preserve, including failures and side effects. Run relevant existing checks, or reuse passing evidence for this exact state. Leave failed or unverifiable areas alone and report the gap.

## 2. Reconsider the whole solution

What could disappear entirely? Look at mechanisms, dependencies, configuration, tests and documentation together. Use [one home](../principle-one-home/SKILL.md) for ownership and `pstack:principle-minimize-reader-load` to compare the layers a maintainer must trace and the state they must remember. Prefer what they can most easily understand, change and verify, even when it takes more code. Keep separate reads when freshness, ordering or side effects matter.

## 3. Clean up the details

Before deleting dead work, check indirect callers, registration and public contracts. Replace shortcuts with project precedent. Where none exists, name the tool's standard approach and use it. For consequential types and names the task added that conventions and precedents leave open, run `ask-the-falcon` read-only once per pattern, reusing an earlier answer. Apply its advice to names only this workspace uses and report each rename with the name not taken. Bring names that people outside this workspace will depend on to the owner with the advice. Restore weakened checks. Remove duplicate checks and checks tied only to discarded implementations. Preserve required behavior and error coverage. Update instructions and docs to match.

## 4. Verify the result

Apply each authorized improvement you can verify, and recheck it with the narrowest check that covers it. Run the full required checks once, after the last improvement. On a regression, undo only the simplification that caused it, rerun and report. Inspect the final diff for scope.

Report meaningful changes and evidence, or say why nothing changed. Separate bugs, behavior changes and broader redesigns, each with its cost. Leave final review, commits and publication to the caller.

[Sources and checks](references/grounding.md)
