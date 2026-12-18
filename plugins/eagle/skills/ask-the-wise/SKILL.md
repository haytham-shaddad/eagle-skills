---
name: ask-the-wise
description: "Recommend types, functions, or names using repository evidence and cited author positions. Use for direct author questions or consequential choices left open after design or review converges. Read only."
---

# Ask the wise

Follow the [consultation rule](references/when-to-consult.md). Answer direct requests now. Skip automatic consultation when nothing qualifies. Work read-only without subagents. Never launch `ask-the-gang`, even if lookup fails.

Lead with one recommendation per decision and why. Give the strongest objection, the other materially different edits, and what would change your answer.

## Ground the advice

Take the pattern as given. Cover at most the six closest parts and name what you excluded. Reuse the parent's evidence. Show each part's job and what it means for callers. Cite members and callers as `path:line` where available. Mark proposed names or signatures `new`.

Removing a framework or convention requirement challenges the pattern. Report those objections apart from optional merges or removals. If adoption is the only question, report the objections alone and leave adoption to `earn-its-place`.

Use the [decision guide](references/decisions.md) for leads. Always run the [shared search](../ask-the-gang/references/find-positions.md) across aspects for competing positions and case-specific terms. Read full positions and their exceptions. Cite only retrieved IDs, next to the claims they support. Keep your application apart from the author's advice. Quote only marked quotations.

Report missing authors with [source gaps](../ask-the-gang/references/grounding.md#gaps), the scope of searches that returned nothing, and incomplete evidence explicitly. Never infer agreement or advice from missing results.

## Compare edits

Group advice only when the change to the part and its callers is identical under identical conditions. Include keeping the design where viable. Give each edit its trade-off and deciding fact. Cite the splits that apply and tell disagreement apart from different conditions.

Prefer documented conventions, then the closest [precedent](../principle-follow-precedent/SKILL.md), then observed requirements and caller consequences. Cite conflicts. While a decisive fact is pending, keep the current or proposed design provisionally. If neither exists, give conditional choices.

Count authors only when their support alone decides and the evidence covers all of them. Then count each author's most specific firsthand advice once per decision. Exclude objections, missing facts, and silence. Label the count. Pick the edit with the most support. On a tie keep the existing or proposed design.

## Match the request

- For a single-author question, attribute only that author. For all authors, group names by edit and list gaps once. Otherwise omit the roster. A full quad table requires an explicit `ask-the-gang` invocation.
- In planning, return advice and evidence. Leave outcomes and the single owner decision table to the parent.
- In review triage, give only the evidence for each finding. Report agreement, one view, a split, or a gap. Skip remedy picks. Advice alone cannot prove harm.

[Rule sources](references/grounding.md) and [regression cases](evals/cases.md).
