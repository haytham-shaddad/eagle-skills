---
name: principle-one-home
description: "Apply when placing, splitting, merging, or copying a responsibility or defining a fact in code or configuration."
user-invocable: false
---

# One place for each thing, one thing in each place

Use DRY and SRP. Apply the decision consolidation rule in `pstack:principle-laziness-protocol` when uses of a rule must change together. Similar code can have different owners.

Judge each member, type, file or folder on its own merits, even when peers agree. Cite the location or planned decision and its source.

- **Home** — the job has no named owner, two units enforce it without a deliberate second check, or most calls and reads belong elsewhere. Allow private helpers and explicit coordinators.
- **One definition** — facts that must stay in sync need a reference, generation or a check across definitions, including configuration and other languages. Expected literals and settings consumers are readers. Follow project rules for documentation.
- **One reason** — show two independent changes from different sources that each leave the other's part alone. Size and signature churn prove little.
- **Hidden decision** — callers need internal knowledge to supply values, construct keys, handle lifecycle exceptions or sequence calls. DTO shape and visibility alone prove little.

Report the root defect once. Link duplicate definitions. Prefer a member over a type and a type over a layer. Take proposed interfaces, base classes and layers through `earn-its-place`.

[Sources](../find-its-shape/references/grounding.md)
