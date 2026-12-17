---
name: find-its-shape
description: "Fits a change to the codebase's existing structure and vocabulary. Use when a change needs a decision about responsibility placement, type shape, or naming conventions, or when asked to review how a slice fits existing code."
---

# Find its shape

Recommend where a change belongs and what to call it. Leave edits, delegation, settings, and publication to the active approval rules.

Read applicable repository instructions, conventions, glossaries, and decision records first. Group routine names following one convention. Report individual choices needing a decision or correction.

## 1. List what the change introduces

List the responsibilities, types, members, facts, and naming choices that need comparison. A fact is knowledge that the change writes down: a constant or default, a list of codes, a wire or stored shape, a rule, or an invariant. Give each item or group a single line that states its domain meaning.

Done when every structural or naming decision in scope is represented.

## 2. Find precedents in three directions

Apply `principle-follow-precedent` to the items from step 1.

## 3. Compare structure

Compare each listed item with its precedents. Check responsibility placement, data flow, interfaces, validation, mapping, error handling, and tests.

Apply the placement test in `principle-one-home` to each responsibility, fact, and aspect you would copy. Record every match or difference and cite the observation for each failed clause.

## 4. Check names

Read each type and variable name the change introduces or alters, both at its declaration and at its usage sites. Check these properties:

- **Noun and subject.** The name identifies the thing the value or type actually is.
- **Role.** The name separates roles that share a subject, such as a request and a response, an entity and its DTO, or an id and a key.
- **Prefixes and suffixes.** Affixes such as `Service`, `Provider`, `Options`, `Dto`, or `Async` follow the precedent's pattern.
- **Plurality.** Singular, plural, or collective wording matches the value's cardinality and applicable conventions.
- **Abbreviations.** Abbreviations use the same spelling as the precedents, or are spelled out as the precedents do.
- **Domain vocabulary.** Use consistent established terms within the relevant domain context. Preserve intentional distinctions between contexts and terminology required by external contracts. Use the applicable glossary term when there is one.

Done when every name in scope has been checked, with routine matches grouped. Propose a replacement for each name that needs correction. Cite the applicable precedent or vocabulary source. Where neither exists, record the search gap and explain the choice from the actual type or value and its use.

A name that leaves the codebase, such as a resource name, a route, a stored key, or a contract field, locks when it first ships. Mark it in the output so that `earn-its-place` weighs it as a one-way door, as `principle-cost-of-change` defines one.

## 5. Resolve conflicts and deviations

Use `principle-follow-precedent` to resolve conflicts and report owner decisions. State which example wins and why. When no example fits, propose a better shape. For each deviation cite the nearest example or search gap, the mismatch, and what changes.

## Output

Write a short recommendation with these sections:

- **Precedents.** The vertical, horizontal, and semantic matches, cited as `path:line`.
- **Structure.** Where each responsibility belongs and which applicable patterns its data flow, interfaces, validation, mapping, error handling, and tests should follow. Name the clause that each placement failure breaks, with its observation.
- **Names.** Group routine matches and list proposed corrections with their sources.
- **Deviations.** Justify departures or mark them unjustified. Flag potential Diverges, First, and Documented sources under `principle-precedent-risk` for `earn-its-hold`.
- **Out of scope.** Inconsistencies you noticed in unrelated code. List them here and leave them out of the recommendation. List a precedent that the placement test rejected, with its clause; a fence there stops the next copy.

Omit empty sections. The skill is complete when each applicable structural or naming choice from step 1 has a recommendation backed by a precedent, documented convention, or justified deviation.

## Grounding

[references/grounding.md](references/grounding.md) maps the placement test to its sources. Read it before you change a clause.
