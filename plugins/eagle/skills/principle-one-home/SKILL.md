---
name: principle-one-home
description: "Apply when placing, splitting, merging, or copying a responsibility or defining a fact in code or configuration."
user-invocable: false
---

# One place for each thing, one thing in each place

Give each piece of knowledge one authoritative home (DRY) and each unit one responsibility (SRP).

Check the member, type, file, or folder itself, even when its peers agree. Cite a `path:line` for each failure. For a plan, identify the proposed decision and its source.

| Clause | Failure | Limits |
|---|---|---|
| Home | The unit is named or documented for a different job and no unit names this one. Or two units enforce the rule without identifying a deliberate second check. Or most reads and calls belong to one other unit. | Allow a private member serving its unit and a coordinator whose documented job names the operation. |
| One definition | Two statements of a fact must change together for correctness and lack a reference, generation step, or test that reads both. Search across languages and configuration. | Similar code can change independently. Expected test literals and fields holding settings are readers. Documentation follows repository rules. |
| One reason | Cite two independent changes requested by different sources, each editing this unit while leaving the other's part alone. | Size, member count, or a changed callee signature cannot establish the second reason. |
| Hidden decision | Only the owner's internals explain a value the caller must supply, a key it builds, a lifecycle exception it catches, or a call order it must follow. | Contracts and DTOs expose their shape by design. Access modifiers and getters alone settle nothing. |

Report each defect under the clause whose fix clears the others. Link duplicate definitions. Choose the smallest passing home, preferring a member before a type and a type before a layer. Keep things that change together in one unit. Send proposed interfaces, base classes, and layers to `earn-its-place`.

[Placement sources](../find-its-shape/references/grounding.md).
