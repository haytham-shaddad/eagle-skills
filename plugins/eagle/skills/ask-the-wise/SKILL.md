---
name: ask-the-wise
description: "Recommend a design for a pattern's types, functions, or names using repository evidence and cited author positions. Use for direct requests for author advice or consequential questions left open after design or review converges. Read only."
---

# Ask the wise

Give one recommendation per decision. Preserve alternatives that change the code, the caller, or the conditions under which the advice holds. Work read-only without starting subagents or invoking `ask-the-gang`.

## 1. Identify the decision

Apply the [consultation rule](references/when-to-consult.md). For a direct request, answer the question asked, including a request about a single author. For an automatic consultation, stop if no eligible question remains.

Take the pattern as given. For a broad request, focus on at most six parts closest to the question and name any parts left out. Identify each affected part, its job, and what a caller does today. Cite the member and relevant caller as `path:line` where available. For a proposal, mark it new and use the supplied name or signature. Never invent a location. Reuse the parent's observations and [precedents](../principle-follow-precedent/SKILL.md).

Identify any part required by a framework or documented convention. Separate advice that would remove a required part as an objection to the pattern. Removing or merging an optional part is a design alternative. If the question is solely whether to use the pattern, report only applicable objections and leave that decision to `earn-its-place`.

## 2. Check the positions

Start with the relevant question in the [decision guide](references/decisions.md). Use the [shared search](../ask-the-gang/references/find-positions.md) to look up the competing positions and search for the part's job, names, and underlying mechanism across all aspects. Include terms specific to this case even when the guide has a close match. For an unlisted question, go straight to the search.

Check each cited position in full, including its conditions and exceptions. Cite only IDs the search returned. The guide suggests what to check. It cannot establish an author's view. Paraphrase the author's general preference and any applicable exception. Distinguish those from your own judgment about the code. Quote only words marked as quotations in the position.

If a requested author is absent from the index, say so and link the [source gaps](../ask-the-gang/references/grounding.md#gaps). If no position applies, say what the search covered. If the lookup failed or was incomplete, report the gap. Never infer silence, agreement, or advice from missing results.

## 3. Compare the actual edits

- Combine positions only when they imply the same change to the part **and its callers** under the same conditions. Cite supporting IDs together. Include keeping the current design when it is viable.
- Keep genuinely different edits separate. Name the trade-off and the fact that favors each. Cite a known split such as S1 when it applies. Distinguish a disagreement from advice that applies in different circumstances.
- If a missing fact changes the answer, state it once. Keep the current or proposed design provisionally and say which answer would change the pick. If neither exists, give the conditional choices.
- Follow documented conventions first, then the closest applicable repository precedent. Cite the source and flag conflicting advice. Otherwise use the observed requirements and caller consequences to distinguish the alternatives. Explain what breaks, becomes harder, or gets simpler.
- If only author support separates viable options, count it only after checking the relevant positions across all authors. Count each author at most once per decision, using their most specific applicable guidance. Pick the edit with the most support. Exclude secondhand accounts, missing facts, objections, and silence. Keep the edits separate. Label a count as such. On a tie, retain the existing or proposed design. With incomplete evidence, state the uncertainty and omit the count.

## 4. Return the answer

For direct advice, lead with the recommendation and the reason. Give the strongest relevant counterargument, any other materially different alternatives, and the condition that would change the answer. Put position IDs beside the claims. Omit empty categories and repeated advice.

For a question about one author's view, limit the attribution to that author. If asked to include every author, group their names by recommendation and name those without applicable evidence once. Otherwise omit the roster. For a full quad table, point to explicit invocation of `ask-the-gang`. Never launch it from this skill.

For planning, return the same evidence to the parent. Leave outcomes and the single [owner decision table](../principle-decision-ownership/SKILL.md) to the parent. For review triage, return evidence only per finding, including agreement, a single view, a split, or a gap. Omit remedy picks. Advice alone cannot prove harm.

Finish when each question has a supported answer, an explicit condition, or a named gap. Apply no changes.

[Rule sources](references/grounding.md) and [regression cases](evals/cases.md).
