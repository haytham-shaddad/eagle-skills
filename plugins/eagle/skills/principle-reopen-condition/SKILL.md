---
name: principle-reopen-condition
description: "Apply when you leave out a candidate that a lookup or plan considered, or defer or accept something for now, such as a design option, a finding or a GA gate, when deciding whether a settled choice should reopen, or when a design choice causes a bug, a fix leaves the root cause in place, or a second fix traces back to the same choice."
user-invocable: false
---

# Reopen condition

When you leave out a candidate that a lookup or plan considered, or defer or accept something for now, give the reason and what would make it worth another look. Name a condition someone can observe, such as a release, a run result, a missed milestone, a wider audience or a copied example. "If needs change" is not a condition. A Cut or Drop for a failed gate or for refuted or speculative evidence needs only its reason.

Reopen a settled choice only for a broken assumption, stronger evidence or materially greater harm. Repetition and age alone change nothing. When a condition fires, reopen only the choices whose premise it broke, and keep the others with their evidence.

A chain of fixes is stronger evidence, because each fix answers a new failure. Look deeper before the next fix when a second fix traces back to one design choice, when a fix left the root cause in place, shown by its failure coming back in any form or by other evidence, or when a failure that nobody accepted comes from the choice itself. Ask why until you reach the cause. When code applied the choice wrongly, fix that code everywhere it occurs. When the cause is the choice, including one made in this change, reopen it and test the assumption it rests on. Then keep, change or replace it, and let [decision ownership](../principle-decision-ownership/SKILL.md) say who decides. The same finding raised again with no new failure is still only repetition.

[Sources](../earn-its-hold/references/grounding.md)
