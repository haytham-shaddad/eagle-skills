---
name: vibe-it-fast
description: "Use for a code sketch, pseudo-code, or a comparison of how proposed designs read at the call site. Reply only. No edits, builds, or subagents."
---

# Vibe it fast

Show the caller first. Keep the sketch to about one screen. Read only the caller and one comparable type. Cite both or say what's missing.

Use the codebase's language and names. Show these in order.

1. The call site, before and after if it changes. Compare up to three options side by side at the same call site, with one line on each one's cost.
2. The signatures it needs, without bodies.
3. Up to ten lines of pseudo-code, only where a signature leaves the logic unclear.
4. One concrete input traced to its result in numbered steps.
5. The affected files and what you would delete or reuse.

Cite existing names as `path:line`. Mark new names and guesses. State omissions. Skip logging, errors, and tests unless asked. Use `draw-it-clear` only on request.

## Leave the decision open

Put open questions in the `principle-decision-ownership` table. Offer one next step without starting it.

- For runtime claims, offer the `pstack:poteto-mode` Prototype playbook. A sketch can't settle performance.
- For contested structural choices that are hard to undo, sketch each option without a pick. Offer `pstack:architect`, then `earn-its-place`.
- Otherwise offer implementation.

Treat an approved sketch as the agreed design. During implementation, explain each deviation. Continue within scope and ask before going beyond it.

[Read before changing a rule](references/grounding.md).
