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

Apply `principle-regret-and-wow` to each new, moved or renamed type or public name, and to the type and project that hold it. For a name, find the closest alternative in precedents and the request's own words. For a placement, look at the types that already do that job and at every other project its callers already reference.

## Output

Cover each choice once under Precedents, Structure, Names, or Deviations, with its step 6 result where that step applies. Flag potential Diverges, First, and Documented sources for `earn-its-hold` under `principle-precedent-risk`. Put unrelated inconsistencies and rejected originals under Out of scope. Name the failed clause so the next reader knows what not to copy. Omit empty sections.

Read [grounding](references/grounding.md) before changing a clause.
