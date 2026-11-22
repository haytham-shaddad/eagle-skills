---
name: find-its-shape
description: "Fits a change to the codebase's existing structure and vocabulary. Use when a change needs a decision about responsibility placement, type shape, or naming conventions, or when asked to review how a slice fits existing code."
---

# Find its shape

Most changes already have a shape in the codebase. Similar code shows where a responsibility belongs, how its data moves, and what to call its parts. This skill finds that shape in **precedents** and recommends how the change should fit. A precedent is existing code that does a comparable job.

Reuse the known precedent for mechanical edits.

The result is a recommendation. The skill does not authorize code edits, subagent dispatch, settings changes, or publication. Those follow the active approval rules.

Two related skills ask different questions. `earn-its-place` asks whether a design is worth adding. `earn-its-hold` asks whether a review finding justifies a change or blocks a merge. This skill asks where a change belongs and what it should be called.

Keep the work proportional to the change. Start with the feature's own module, sibling folders in the same layer, and the terms used for the concept. Expand only when a relevant uncertainty remains. Group routine names that follow the same convention; report individual names when they need a decision or correction.

Before inspecting code, read the applicable repository instructions and naming or architecture conventions. Consult glossaries and decision records relevant to the comparison.

## 1. List what the change introduces

List the responsibilities, types, members, facts, and naming choices that need comparison. A fact is knowledge that the change writes down: a constant or default, a list of codes, a wire or stored shape, a rule, or an invariant. Give each item or group a single line that states its domain meaning.

Done when every structural or naming decision in scope is represented.

## 2. Find precedents in three directions

- **Vertical.** Pick a comparable feature and follow it through its layers, for example from endpoint or UI through service and persistence to tests.
- **Horizontal.** Find peers in the same layer as each listed item.
- **Semantic.** Find code with the same domain meaning or responsibility, wherever it lives. A close semantic match outranks code that is only nearby.

Read the agent instructions that cover each candidate before you cite it. Code that they fence as known debt is not a precedent; cite what the fence names instead.

Done when each direction cites at least one precedent as `path:line`, or records where you searched and found nothing.

## 3. Compare structure

Compare each listed item with its precedents. Check responsibility placement, data flow, interfaces, validation, mapping, error handling, and tests.

Then apply the **placement test** to each listed responsibility and fact, and to each aspect of a precedent that you would copy. The test reads the code itself, not its peers. A unit is a member, a type, a file, or a folder. A clause fails only on its stated observation, cited as `path:line`; a principle's name is not an observation. For each fact, search for a second statement of it, in other languages and configuration too.

| Clause | Fails when | Does not fail when |
|---|---|---|
| **Home.** Each responsibility has one home. | The unit that carries it is named or documented for another job, and no unit is named for it. Or two units enforce one rule, and neither is marked as a deliberate second check. Or most of what it reads and calls belongs to one other unit. | It is a private member of the unit it serves. It coordinates several units for an operation that its own documented job names. |
| **One definition.** Each fact has one definition. | A second place in code or configuration states it, the system is wrong if one changes without the other, and nothing links them: a reference, generation, or a test that reads both. | The copies can change independently; code that looks alike is not one fact. A test's expected literal and a field that holds a setting are readers. A durable record that restates a fact follows the repository's documentation rules. |
| **One reason.** Each home has one reason to change. | You can cite two changes that different sources ask for (a consumer, a requirement, an operator setting, an external contract), where each edits the unit and leaves the other's part alone. | You cannot cite the second source. Size, member count, and a changed signature in a unit it calls are not reasons. |
| **Hidden decision.** Each home hides the decision it owns. | A caller must supply, catch, build, or order something that only the owner's internals explain: a value the owner needs only for its own computation, an exception that names the owner's lifecycle, a key the caller composes, or a required call order. | The type is a contract or DTO, whose job is to show its shape. Judge the decision, not the access modifier: a getter hides nothing, and a public member leaks nothing by itself. |

Report one defect under one clause: the one whose fix clears the others. The smallest fix for One definition is a link: a reference, generation, or a test that reads both. Recommend the smallest home that passes: a member before a type, a type before a layer. A split must keep things that change together in one unit. A remedy that adds an interface, a base class, or a layer is a decision for `earn-its-place`.

Done when each item either matches a cited precedent that passes the test or has a stated difference, and each failed clause cites its observation.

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

When precedents disagree, apply them in this order:

1. A documented convention.
2. The closest precedent for the decision. Prefer semantic matches for vocabulary and comparable responsibilities in the same layer for implementation patterns.
3. For equally relevant examples, consult nearby history if it can show which pattern is current. If the evidence remains mixed, state the tie and explain the recommendation.

State which precedent applies and why.

The placement test filters what this order can pick; it is not a fourth rank. A precedent that fails a clause is not copied for that aspect, and still counts for names and for the aspects that pass. A documented convention outranks the test: when it requires a shape that fails a clause, follow the convention and report the conflict as an owner decision. When every peer shares the failing shape, read its history first. Without a recorded reason, recommend the shape that passes and report the tie as an owner decision; conforming to the peers adds another instance of the failure.

When no precedent suits the change, propose a better shape. A precedent can be unsuitable because it fails a clause of the placement test, because it has a known defect, or because a documented convention has replaced it. For each deviation, cite the closest example you considered or identify the search gap, explain the mismatch, and state what the proposed shape changes.

Done when each conflict names the precedent that wins and each deviation has its justification.

## Output

Write a short recommendation with these sections:

- **Precedents.** The vertical, horizontal, and semantic matches, cited as `path:line`.
- **Structure.** Where each responsibility belongs and which applicable patterns its data flow, interfaces, validation, mapping, error handling, and tests should follow. Name the clause that each placement failure breaks, with its observation.
- **Names.** Group routine matches and list proposed corrections with their sources.
- **Deviations.** Each departure from a precedent and its justification. Mark each departure without a justification, each new shape with no precedent at a place other code can reach, and each record in the change that teaches a shape as the rule, so that `earn-its-hold` can record a Precedent.
- **Out of scope.** Inconsistencies you noticed in unrelated code. List them here and leave them out of the recommendation. List a precedent that the placement test rejected, with its clause; a fence there stops the next copy.

Omit empty sections. The skill is complete when each applicable structural or naming choice from step 1 has a recommendation backed by a precedent, documented convention, or justified deviation.

## Grounding

[references/grounding.md](references/grounding.md) maps the placement test to its sources. Read it before you change a clause.
