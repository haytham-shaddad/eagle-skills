---
name: find-its-shape
description: "Choose or review responsibility placement, type shape, and names against the codebase and its domain vocabulary."
---

# Find its shape

Recommend placement, type shape, and names. Follow existing permissions for edits, delegation, settings, and publication. Start from repository instructions, conventions, glossaries, and decisions.

## 1. List what the change introduces

Give each responsibility, type, member, fact, and naming choice one line of domain meaning. Group routine matches. Include defaults, wire and stored formats, rules, and invariants.

## 2. Find precedents in three directions

Apply `principle-follow-precedent`. Cite vertical, horizontal, and semantic matches at `path:line`.

## 3. Compare structure

Compare placement, data flow, interfaces, validation, mapping, errors, and tests. Apply `principle-one-home` to each responsibility, each fact, and each pattern you'd copy. Record matches and differences. Cite the observation behind each failed clause.

## 4. Check names

Read every new or changed type and variable where it is declared and where it is used. Check subject, role, affixes, cardinality, and abbreviations against peers. Follow the glossary within each domain. Preserve deliberate distinctions and external contracts.

Propose each correction with its source. If precedent and glossary are silent, say where you looked and justify the name from its use. When that leaves a consequential type shape or name open, run `gang-of-design:ask-the-wise` read-only once for the pattern before the first dependent edit, unless the caller already did, and cite its recommendation.

Flag names that leave the codebase for `earn-its-place`. Under `principle-cost-of-change`, they lock at first shipment.

## 5. Resolve conflicts and deviations

Use `principle-follow-precedent` for conflicts and owner decisions. Explain which precedent wins. For a departure, cite the nearest mismatch or search gap, recommend a shape, and either justify the deviation or flag it as unjustified.

## 6. Weigh regret and wow

For each new, moved or renamed type or public name, and the type and project that hold it, name the closest alternative. For a name, look at precedents and the request's own words. For a placement, look at the types that already do that job and at every other project its callers already reference. Then answer both questions:

- **Regret.** Who would misread the name or namespace, look in the wrong place, keep something in sync or have to undo this choice, and why? Cite something that exists today.
- **Wow.** What would make the next developer or user say "of course, that's how it should work"? Show it at the call site or on the screen, such as a step they no longer take or a mistake they can no longer make.

A documented convention or an owner's decision still wins, with its regret reported beside it. Otherwise recommend the option with less regret. Between options with similar regret, pick the one with more wow. When the best wow needs work outside the agreed scope, offer it in one line with its cost. "None" is a valid answer to either question.

Write out both answers only for a choice to change, a close call, a departure from precedent or from the request's own words, or a wow worth building within scope. List the rest on one line as "kept X over Y".

## Output

Cover each choice once under Precedents, Structure, Names, or Deviations, with its step 6 result where that step applies. Flag potential Diverges, First, and Documented sources for `earn-its-hold` under `principle-precedent-risk`. Put unrelated inconsistencies and rejected originals under Out of scope. Name the failed clause so the next reader knows what not to copy. Omit empty sections.

Read [grounding](references/grounding.md) before changing a clause.
