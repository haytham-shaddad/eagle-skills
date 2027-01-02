---
name: principle-reopen-condition
description: "Apply when you leave out a candidate that a lookup or plan considered, or defer or accept something for now, such as a design option, a finding or a GA gate, when deciding whether a settled choice should reopen, or when a design choice causes a bug, a fix leaves the root cause in place, or a second fix traces back to the same choice."
user-invocable: false
---

# Reopen condition

When you leave out a candidate that a lookup or plan considered, or defer or accept something for now, give the reason and what would make it worth another look. Name a condition someone can observe, such as a release, a run result, a missed milestone, a wider audience or a copied example. "If needs change" is not a condition. A Cut or Drop for a failed gate or for refuted or speculative evidence needs only its reason.

Reopen a settled choice only for a broken assumption, stronger evidence or materially greater harm. Repetition and age alone change nothing. When a condition fires, reopen only the choices whose premise it broke, and keep the others with their evidence.

A chain of fixes is stronger evidence because each fix answers a new failure. The same finding raised again with no new failure is still only repetition.

Before the next fix, apply `pstack:principle-fix-root-causes` when a second fix traces back to one design choice, when a returning failure or other evidence shows a fix left the cause in place, or when the choice itself causes even one failure nobody accepted. If code applied a sound choice wrongly, correct every occurrence and leave the choice closed.

If the choice itself caused the failure, reopen it, even if you made it in this change. Use the method in `pstack:principle-attack-the-premise` to state and test its assumption without waiting for two fixes to fail the same gate. Follow [decision ownership](../principle-decision-ownership/SKILL.md) for who decides to keep, change or replace the choice.

[Sources](../earn-its-hold/references/grounding.md)
