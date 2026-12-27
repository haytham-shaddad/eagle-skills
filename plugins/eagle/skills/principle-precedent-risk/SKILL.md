---
name: principle-precedent-risk
description: "Apply when deciding whether a defect sets a harmful example or how to fence a deferred example."
user-invocable: false
---

# Precedent risk

A defect sets a **Precedent** when it affects a reader, caller or test in a reusable shape. Cite the effect and one source.

- **Diverges** from a comparable precedent or documented convention.
- **First** reachable example after a recorded search found no equivalent.
- **Documented** as a rule or contract by this change.

Exclude member-local details and file-local types. A misplaced responsibility counts as placement. Novelty, placement alone or predicted copying is not enough. Flags and release type leave shared code visible.

Reuse `earn-its-hold` step 1 or the plan's instructions, decisions and examples. Make one focused search if needed. Record **Yes** with proof. Record **No** for exclusions or when a search finds no support. Record **Unknown** when decisive evidence is inaccessible.

Copying an unfenced defect is **No** but raises future cost. Propose a fence on the original, separately if it is outside scope. Copying a fenced defect is a Recurrence.

A **fence** in the nearest agent instructions names the place, the replacement or a request to ask before reuse, a linked follow-up and removal on closure. Add a one-line code pointer if needed. Correct misleading guidance. The replacement is a convention. The harm and outstanding work remain.

[Sources](../earn-its-hold/references/grounding.md)
