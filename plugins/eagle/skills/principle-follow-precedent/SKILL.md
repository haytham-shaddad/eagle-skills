---
name: principle-follow-precedent
description: "Apply when choosing a repository example for a responsibility, implementation pattern, or name."
user-invocable: false
---

# Follow precedent

Reuse a known match for mechanical edits. Start with the feature, same-layer siblings, and domain terms. Expand only to resolve uncertainty and respect the caller's search limits.

For a full search, cite a `path:line` or the unsuccessful search scope in each direction.

- **Vertical.** Trace a comparable feature through its layers to tests.
- **Horizontal.** Compare peers doing the same job in the same layer.
- **Semantic.** Find the same domain meaning wherever it lives. Meaning outranks proximity.

Read the instructions covering each candidate before citing it. Exclude fenced debt and use the named alternative. Follow documented conventions first. Otherwise prefer the closest match, using domain meaning for vocabulary and same-layer responsibilities for implementation. Consult nearby history to settle ties. Report any remaining tie and explain your pick.

Before copying structure, apply `principle-one-home` to each aspect. Reject only the failing aspect. Keep valid names and other passing aspects. Follow a conflicting documented convention and flag the conflict for the owner. If every peer fails, check history. Without a recorded reason, recommend a passing alternative and flag the tie for the owner.

[Search and selection sources](../find-its-shape/references/grounding.md).
