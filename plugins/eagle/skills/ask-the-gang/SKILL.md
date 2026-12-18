---
name: ask-the-gang
description: "On explicit invocation only, compare all 16 authors in a full quad table for a pattern's types, functions, and names. Read only."
disable-model-invocation: true
---

# Ask the gang

Run only when the user explicitly invokes `ask-the-gang`. For ordinary author questions, planning, and review, use [ask-the-wise](../ask-the-wise/SKILL.md). Never run both for one question. Change no files, start no subagents, and apply no picks.

## Fix the scope

Name the established or proposed pattern and take it as given. If adoption is the only question, return its parts and objections, offer `earn-its-place`, and skip the table.

Cover up to six parts closest to the question. Read existing types, public members, names, and local conventions. Cite `path:line`. Mark proposed parts `new` and use the supplied signatures. Give each part's job. Mark a part required only when a framework, library, or convention requires it. Everything else is optional.

Follow [Find positions](references/find-positions.md) for the [index](references/index.md), script, limits, and fallback. Search every part across aspects. Cite only retrieved positions. Flag absent authors with [source gaps](references/grounding.md#gaps). Never answer from memory. Use backticks for code and team terms. Quote only words the cited position quotes.

## Build the quad table

Use one row per applicable requested aspect of each part. Skip Functions for a type without functions. Every row keeps all 16 authors, even for a single-author request. Lelek and Skeet count as one.

| Part | Aspect | Keep | Change 1 | Change 2 | Depends | Verdict |
|---|---|---|---|---|---|---|
| Name and location or `new` | Type, Functions, or Names | Fits as written | **Concrete edit** | **Different edit** | Missing fact | Agreement or split |

Add as many Change columns as the widest row needs. Keep distinct edits to the part or its callers in separate columns. Removing or merging an optional part counts as Change. Removing a required part goes below the table as an objection only.

- Give each author one bullet per row, about 15 words, with name, position ID, and the decisive observation or missing fact. Cite a different member line when needed. For proposals use the name or signature. Separate bullets with `<br>`. Put a dash in empty cells.
- When an author has several positions, Change outranks Depends and Depends outranks Keep. Prefer the most specific change. Mention the other IDs and answers in the same bullet.
- Check each change against `principle-follow-precedent`. Mark conflicts "against convention" with `path:line`. The convention wins unless the owner overrides it.
- Write "one voice" for one applicable author, "agree" when two or more give matching answers, or "split" with the opposing authors when answers differ. Depends joins neither side. Cite S1 through S4 where they apply.

Below the table, list per row the authors with "no stated position", including those with objections only. Count bullets and these names once each. Each row must total 16. Verdicts and objections never count.

Say that the answers apply general rules to this code. List each objection as "Against the pattern" with its ID and the fact that triggered it. Offer `earn-its-place` for objections. Name the parts and aspects you excluded.

## Return decisions

Use `principle-decision-ownership` for each split, each remaining change that fits conventions, and each distinct missing fact. Include repository options even if no author mentions them. Write "No decisions" when none remain.

Give every row a pick. Repository conventions and precedents come first. Otherwise count firsthand support per column, once per author in the column of their bullet. Exclude secondhand accounts. Label the count and pick the largest. On a tie, say so and keep the existing or proposed design. For a missing fact, keep it provisionally and state which answer would change the pick.

End with a one-line offer of `vibe-it-fast` for a sketch or missing signatures, `find-its-shape` for precedents, or `earn-its-place` for adoption. Stop there.

Read [grounding](references/grounding.md) before changing rules or positions. Edit position sources in `sources/ask-the-gang/` at the repository root. Check [blind cases](evals/cases.md) after edits.
