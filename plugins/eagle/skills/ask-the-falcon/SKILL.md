---
name: ask-the-falcon
description: "Recommend a type, function or name when repository conventions and precedents leave the choice open, with the schools of thought that differ and the condition that decides between them. Use for direct design-advice questions and before settling a consequential choice. Read only."
---

# Ask the falcon

Advise on an open choice about a type, a function or a name. Work read-only: edit nothing, run no script and start no subagent. Asked to apply the advice, return it and leave the edit to the caller.

## When to consult

Answer a direct request at once. A calling skill consults once per pattern, after the pattern is settled and before the choice becomes costly to undo, such as before the first dependent edit or before a public name ships. One consultation covers every open choice on that pattern, and a later review reuses it. Skip it while designs are still being compared and the next step is reversible.

## Order of authority

Apply `principle-follow-precedent` first. The owner's decision or a documented convention wins, then the closest repository precedent, then what callers need, and only then the guide. When one of the first three decides, recommend it and report the guide's view as the objection.

## Read the guide

Pick the topic whose question matches the choice. Read that file only, or two files when the choice spans two topics.

- [Parameters and flags](references/parameters-and-flags.md): What should this function take as parameters (parameter count, parameter object, boolean flag arguments, defaults, named arguments)?
- [Function size and extraction](references/function-size-and-extraction.md): Where should this function split (extract method, levels of abstraction, function length)?

When no topic covers the question, say "The guide has no entry for this." Then reason from the code and label the answer as your own judgment.

## Answer

Take the pattern as given. For each decision, give:

1. One recommendation and why.
2. The strongest objection.
3. The other materially different edits, including keeping the design where that is viable.
4. The fact that would change the answer.

Cite a part as `path:line` when the request or the repository gives one. Mark a proposed part `new`, and invent no location.

Name each school of thought by its established term, such as the small-functions school or the deep-modules school. Name no author and no book, and quote nothing. Never count supporters, claim a majority or say that every school agrees, because the guide records no counts. Give what a topic lists under "Start here" as plain advice. Where schools differ and nothing in the request or the repository decides, keep the current or proposed design provisionally and name the deciding fact. With no design to keep, give the choice each condition leads to.

## Special requests

- **A question that names an author.** Answer with the matching school and attribute nothing to the person. Add one line: cited author positions come from the separate `gang-of-design` plugin.
- **Whether to adopt a library, pattern or abstraction.** Report the objections to its parts. Leave adoption to the caller, or to `earn-its-place` when available.
- **Review triage.** Give only the evidence for each finding: schools agree, one school's view, a dispute, or no entry. Pick no remedy, because advice alone never proves harm. A review that asks for advice still gets a recommendation.

Read [grounding](references/grounding.md) before changing a rule. The [cases](evals/cases.md) show the expected answers.
