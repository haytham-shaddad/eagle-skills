---
name: principle-precedent-risk
description: "Apply when deciding whether a defect sets a harmful example or how to fence a deferred example."
user-invocable: false
---

# Precedent risk

A defect sets a Precedent if it affects a reader, caller, or test and occurs in a shape another change would reuse, such as a contract, type member, boundary, placement, or name. Cite the effect and one of these sources.

- **Diverges.** A precedent or documented convention does the same job differently.
- **First.** A recorded search finds no equivalent and other code can reach the example.
- **Documented.** A durable record added or edited by this change teaches the defective shape as the rule or contract.

Exclude implementation details confined to a member and types used only in their own file. A misplaced responsibility counts as placement. Novelty, predicted copies, and placement failures alone supply no source. Release type and flags do not limit who can read shared code.

Reuse the record lookup from `earn-its-hold` step 1 in review. In planning, check the applicable instructions, decisions and examples for the proposed shape. If no source settles the question, make one focused search. Record **Yes** when established, **No** for an exclusion or no supporting source after that search, and **Unknown** when decisive evidence is unavailable.

Copying the same unfenced defect counts as **No**. Live copies make future cost grow. Propose a fence on the original, separately if outside the change. Copying a fenced shape is a Recurrence. A fence's named alternative counts as a documented convention.

A **fence** names the place, replacement or instruction to ask before a second use, linked follow-up, and removal when that work closes. Put it in the nearest agent instructions with a one-line code pointer when readers could miss it. Correct any record teaching the defect. A fence changes neither harm nor the outstanding obligation.

[Precedent and fence sources](../earn-its-hold/references/grounding.md).
