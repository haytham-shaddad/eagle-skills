---
name: vibe-it-fast
description: "Shows the shape of a code change in a few minutes, before any file changes: the call site first, then signatures, pseudo-code, and one traced example. Use when asked to show how code would look, be called, or be shaped, when asked for a sketch or pseudo-code, or to compare design options by how each reads at the call site. One agent, no subagents, no edits."
---

# Vibe it fast

The user reasons better about code they can see. This skill puts a small, concrete sketch of a change in the reply before anything is built, so that the user can react to it.

The sketch is a draft for discussion. It changes no file, runs no build, and starts no subagent. It does not decide the design.

Some questions need more than a sketch. Write the sketch anyway, and offer the other skill in step 4. Do not start it.

- How the code behaves when it runs, such as which option is faster: poteto-mode's Prototype playbook. Do not answer that question from the sketch.
- Which of several shapes to build, when they differ in structure and the choice is hard to undo: `pstack:architect`, then `earn-its-place`. Show the call site and the cost of each shape, and do not pick one.

Use `draw-it-clear` only when the user asks for a visual view. Explain connections or branch contents directly otherwise.

Run steps 1 to 4 in order.

## 1. Fix what to show

Name the one change and the question the user has about it. Read only what the sketch needs: the code that will call it, and one existing type that does a comparable job. Stop reading there.

Done when you can name the caller and one precedent, each as `path:line`, or say that none exists.

## 2. Sketch it

Write the parts in this order, in the language and style of the codebase, with real names:

1. **Call site.** How a caller uses the change. When it replaces existing code, show before and after.
2. **Signatures.** The types and members the call site needs, without bodies.
3. **Pseudo-code.** Only for a method whose logic is not obvious from its signature. At most ten lines of plain steps.
4. **One traced example.** One concrete input, followed through the sketch to its result, as a numbered list.
5. **Files.** The files that would change, and what the change deletes or reuses.

Keep the whole sketch to about one screen. Leave out error handling, logging, and tests unless the question is about them.

To compare options, show the same call site for each option, side by side, with one line on what each costs. Show at most three options.

Done when the call site, the signatures, and the traced example are in the reply, and nothing on disk has changed.

## 3. Mark what is real

- Mark each name as existing, with its `path:line`, or as new.
- Mark each assumption about code you did not read as a guess.
- Say which parts of the change the sketch leaves out.

Done when a reader can tell the existing names from the new ones and the read facts from the guesses.

## 4. Hand it back

End with:

- The open questions, in the table from `principle-decision-ownership`. Leave the hard-to-undo design choice above without a pick.
- One line that offers the next step and does not take it: implement the sketch, measure it with a prototype, or take a contested choice to `pstack:architect`.

When the user approves a sketch, it is the agreed shape. During implementation, report each place where the code must differ from it, and why. Continue when the difference stays inside the approved scope. Ask first when it goes beyond that scope, as `principle-decision-ownership` requires.

Done when the open questions and the offer are in the reply.

## Output

One reply: the sketch from step 2 with the marks from step 3, then the questions and the offer from step 4.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule.
