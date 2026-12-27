---
name: principle-follow-precedent
description: "Apply when choosing a repository example for a responsibility, implementation pattern, or name."
user-invocable: false
---

# Follow precedent

For mechanical work, reuse a known match. For a full search, cite a path and line in each direction, or the scope you searched without success.

- **Vertical** — trace a sibling feature through its layers and tests.
- **Horizontal** — check peers doing the same job in the same layer.
- **Semantic** — follow the same domain meaning, wherever it lives.

Read applicable instructions. Documented conventions come first, including named alternatives to fenced debt. Prefer domain vocabulary and same-layer implementation precedents. Use history to break ties. Explain any tie that remains and your pick.

Apply `principle-one-home` before you copy structure. Reject only the aspect that fails. If a documented convention conflicts with this principle, follow the convention and flag the conflict. If every peer fails and history gives no reason, propose a sound alternative and flag the choice.

[Sources](../find-its-shape/references/grounding.md)
