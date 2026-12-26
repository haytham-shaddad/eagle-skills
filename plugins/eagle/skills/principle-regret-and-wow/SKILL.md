---
name: principle-regret-and-wow
description: "Apply when choosing between options for a design choice, type, public name or placement, or when reviewing one in a change: what someone would regret, and what would make them say \"of course\"."
user-invocable: false
---

# Regret and wow

Weigh a choice that other code, other people or a later change will meet, such as a design option, a type, a public name or a placement. Skip member-local details, such as a private local. Name the closest alternative, then answer both questions:

- **Regret.** Who would misread the name or namespace, look in the wrong place, keep something in sync or have to undo this choice, and why? Cite something that exists today.
- **Wow.** What would make the next developer or user say "of course, that's how it should work"? Show it at the call site or on the screen, such as a step they no longer take or a mistake they can no longer make.

A documented convention or an owner's decision still wins, with its regret reported beside it. Otherwise recommend the option with less regret. Between options with similar regret, pick the one with more wow. When the best wow needs work outside the agreed scope, offer it in one line with its cost. "None" is a valid answer to either question.

Write out both answers only for a choice to change, a close call, a departure from precedent or from the request's own words, or a wow worth building within scope. List the rest on one line as "kept X over Y".

[Sources](../find-its-shape/references/grounding.md)
