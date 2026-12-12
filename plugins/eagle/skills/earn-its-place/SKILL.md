---
name: earn-its-place
description: "Slop filter for implementation plans, run before code is written. Use when a plan with design choices is about to be implemented, when the user asks to trim a plan or apply YAGNI, to size a first increment against production hardening, to weigh the cost of changing a decision later, or to ask what a pragmatic senior would cut or add."
---

# Earn its place

Each plan decision must earn its place in the current increment. Steps 1 to 6 gather facts about each decision. Step 7 alone sets its outcome: Build, Decide, Defer, Cut, Check, or Ask. The ledger is a recommendation. Implementation follows the active approval rules.

Run the skill after a plan exists and before implementation starts. Do steps 1 to 7 in order.

## 1. List the decisions

1. List each decision that adds, removes, or replaces code, public surface, a dependency, configuration, or persisted data. Include removals and simplifications.
2. Put decisions that only make sense together into one group. If you can remove a member and the outcome still verifies, that member is its own decision.
3. Put trivial decisions into one batched row.
4. For each decision, add the option "do nothing or use what exists". List each real alternative as a separate option of the same decision.

Done when every change the plan makes is in a row, and every row has a "do nothing" option.

## 2. Classify

Pick the profile from the agreed outcome of the increment:

- **Walking skeleton.** The first increment. One happy-path scenario works end to end through the boundaries it needs.
- **Hardening.** A later increment that moves a working skeleton toward production.

Record the release type separately. The profile says what the increment proves. The release type says who and what the shipped increment can reach.

`principle-release-type` defines Preview and GA. For a Preview, record its three facts with their sources.

Either profile can ship as either release type. Release type relaxes neither the requirement gate nor a constraint gate, and changes no cost in step 4: merged code is read as an example whoever can run it. A release flag is its own decision row; its trigger is removal at GA or a stated expiry.

Tag each decision as functional or non-functional. For a non-functional decision, name the quality: performance efficiency, compatibility, interaction capability (usability and accessibility), reliability, security (including data integrity), maintainability, flexibility, safety, or observability and operations.

Done when the increment has a profile and a release type, and every row has a tag.

## 3. Apply the gates

Gates decide. Scores only rank.

Each gate fact cites its source: a `file:line`, a doc URL, a spec line, a test, or a measurement. A gate fact without a source is Unknown.

- **Requirement gate.** A decision is required when the agreed outcome of the increment cannot be observed or verified without it. An option fails this gate when it cannot satisfy and verify that outcome. An agreed outcome that is only a quality name, such as "production-ready" or "scalable", needs an observable scenario before it can require anything.
- **Constraint gate.** An option fails when it breaks an agreed constraint. Constraints include an explicit user instruction, a security or tenant boundary, data integrity, idempotency of a repeated operation, and a compatibility contract. Name the constraint.
- **Evidence class.** Classify the need behind each decision:
  - **Verified.** A cited source shows the need now. Sources include the agreed outcome, a spec line, a failing test, a measurement, an incident, and a caller in the code.
  - **Plausible.** A concrete, named scenario, and the source that would verify it, such as a benchmark, a log, or a signed agreement. The source does not exist yet.
  - **Redundant.** A cited existing capability already supplies the benefit: code in the repo, the standard library, a platform feature, an installed dependency, or existing tests.
  - **Unknown.** A claimed source is not checked yet, or no check can reach it. The decision takes one of the classes above once the check settles it.
  - **Speculative.** An imagined future, such as "we might need", "future clients", "in case", or "for flexibility", or a scenario with no source that could verify it.

  Check each claimed source. If the check finds it, the claim stands. If the check disproves the claim, or finds nothing in the places the source should be, drop the claim and classify the decision from the evidence that remains.
- **Enabler exemption.** Work that is necessary to implement or verify this increment counts as part of the increment: tests for the changed behavior, refactoring of the code that this change must edit, and build or CI fixes that the change needs. The normal rules handle any new type, layer, dependency, setting, or public surface, and any work that existing capability already covers.
- **Unknown facts.** If an Unknown fact could change a gate result or the evidence class, the outcome is Check. Settle the fact with read-only work: read the source, the docs, or the existing tests. If settling the fact needs new code, propose that probe as bounded work under the active approval rules.

Done when every option has a result for both gates, every gate fact has a source or is marked Unknown, and every decision has an evidence class.

## 4. Estimate the cost of change

Estimate the costs for each option that passes the gates. Size each cost S, M, or L, as `principle-cost-of-change` defines the sizes. Name what drives the size.

Estimate four costs:

- **Now.** The effort to build the option in this increment.
- **Add later.** The cost to add it in a later increment instead of now.
- **Remove later.** The cost to take it out after it ships and other code depends on it.
- **Replace later.** The cost to swap it for the best rejected alternative. A deliberately throwaway component behind a clear seam lowers this cost.

Size measures effort. Flag irreversibility separately, with the two flags that `principle-cost-of-change` defines: "waiting loses" and "shipping locks in". A decision with either flag is a one-way door. That principle also holds the exception for a Preview.

Done when every option that passed the gates has four sizes, each with its driver, and every decision has its flags or "none".

## 5. Challenge with the personas

Use these three personas:

- **Fresh novice.** Copies templates and tutorials. Misses boundary guards, error paths, and the data shape. Leaves a new responsibility in the file that is open, and retypes a fact that already has a definition.
- **Stubborn mid-level.** Applies patterns for their own sake. The typical failure is speculative generality: an interface with one implementation, a base class with one subclass, a setting for one value, a custom framework where the platform already has one, or an abstraction before its third use. The same failure under a principle's name: a split with no second reason to change, a layer or wrapper added "for SRP" or "for encapsulation", or look-alike code merged that can change independently.
- **Pragmatic senior.** Ships the smallest increment that proves the outcome, reuses what exists, gives each new responsibility and fact one home, settles one-way doors early, and defers the rest with a trigger.

Ask both questions about each decision:

- **Slop.** Would the senior defer or drop this decision, while only the novice or the mid-level would want it? If yes, the row is contested. Record the objection with a concrete reason: the speculative-generality pattern, the failure the decision causes, or the existing capability that already covers it. Use the objection when you set the evidence class.
- **Omission.** Would the senior insist on something that the plan lacks, while the novice or the mid-level would skip it? If yes, add a row. Name the failure, and the test or check in this increment that can show it.

Then ask the omission question once for the whole changed flow. List the existing contracts and the trust boundaries that the flow crosses. Mark each one that you cannot confirm as Unknown. List each responsibility that the plan adds without naming its home, and each fact that it states on both sides of a boundary. Each is a row. Its check is the placement test in `find-its-shape` step 3, which also says when a split or a merge is not owed.

In the same pass, list every entity or stored record that the plan adds. For each one, ask what deletes it, and what the delete of its parent does to it. Include data that the record keeps in another store, such as a file, a search index, or a cache. A soft delete of the parent runs no database cascade. Each record without an answer is one row, which names every store that holds its data. Name the record that is left behind, and the test or check in this increment that can show it.

In the hardening profile, the omission question also covers each non-functional quality from step 2. Write each gap as an observable scenario, such as "the outbound call hangs and the request never returns".

When an increment moves a Preview toward GA, each open GA gate for the feature is a row.

Repeat steps 2 to 4 for each added or changed row.

Done when every decision has had both questions, the flow inventory lists every contract and trust boundary crossed, every entity or stored record that the plan adds has an answer or a row for what deletes it and for what the delete of its parent does to it, in every store that holds its data, and every added row has passed steps 2 to 4.

## 6. Score the lenses

The scores rank options. Score each option -1, 0, or +1. The weights are uncalibrated starting values.

| Lens | -1 | 0 | +1 | Walking skeleton | Hardening |
|---|---|---|---|---|---|
| Outcome | Nobody observes it in this increment. | It enables a later observable result. | A user or caller observes it in this increment. | 3 | 2 |
| Simplest option | New code that duplicates an existing capability. | New code with no existing equivalent. | A deletion, or reuse from the first rung that applies: a helper in the repo, the standard library, a platform feature, or an installed dependency. | 2 | 2 |
| Consequences and proof | Adds failure modes that this increment cannot check. | Neutral. | Removes a failure mode or settles the riskiest unknown, and a check proves it. | 1 | 3 |
| Carry cost | Adds a layer, public surface, option, or setting that readers must understand. | Adds nothing new to read. | Not used. Score 0 or -1 only. | 2 | 1 |

To get the net value, divide the weighted sum by the sum of the weights.

Done when every option that passed the gates has four scores and a net value.

## 7. Recommend

First, filter the options of each decision:

1. If the agreed outcome is only a quality name, the outcome is Ask. Ask for the observable scenario.
2. If an Unknown gate fact could change whether an option passes a gate, the outcome is Check. Apply this step again after the fact is settled.
3. Cut each option that fails the requirement gate or a constraint gate.
4. If no option remains, the outcome is Ask.

Then apply the first rule that matches, using the remaining options:

| Situation | Outcome |
|---|---|
| The choice between the remaining options changes what the product promises or shows users, and the agreed outcome does not settle it. | Ask, and include your recommendation. |
| The evidence class is Unknown. | Check. |
| The requirement gate requires the decision. | Build the smallest remaining option. |
| The enabler exemption covers the decision. | Build the smallest version that implements or verifies this increment. |
| The decision is optional and Redundant. | Cut. |
| The decision is optional and flagged "waiting loses". | If the evidence is Plausible or Verified, Build the smallest capture now. If the evidence is Speculative, Ask. |
| The decision is optional and Speculative. | Cut. |
| The decision closes an omission, and a test or check in this increment can show the failure. | If the cost now is S, Build. Otherwise, Ask. On a Preview, when the failure harms only the Preview's own audience and data, the Ask recommends Defer as a GA gate. `principle-release-type` lists what always reaches beyond a Preview. |
| The decision is optional and the add-later cost is L. | Decide. Record the shape in the plan, such as an ID type, a key, or a contract name, and leave the code for a later increment. |
| The decision is optional and flagged "shipping locks in", or its remove-later or replace-later cost is L. | Build only with Verified evidence. Otherwise, Defer. |
| Any other optional decision. | Build if the cost now is S and the decision removes code that this change touches. Otherwise, Defer. |

If a rule cuts the last remaining option, and the filter already cut "do nothing", the outcome is Ask.

If two options lead to the same outcome, choose the option with less code. An option that diverges from a precedent that `find-its-shape` cites, or that fails a clause of its placement test, is not the smaller option, here or in the rules above, unless that skill records a justified deviation. If your recommendation disagrees with the score ranking, give the reason in one sentence.

For each Defer and each Decide, write the trigger as the assumption that makes waiting safe, such as "no second consumer exists" or "p95 latency stays under budget". If the assumption breaks, the decision opens again. For a GA gate, `principle-release-type` gives the assumption and what reopens it. When a Defer keeps a shape that is a Precedent as `earn-its-hold` step 2 defines it, the plan adds a fence and names the milestone that replaces the shape; the assumption is that the fence stands and no other code copies the shape.

Before a one-way door or a contested row keeps the outcome Build, a second reader confirms its gate facts and evidence class. Use a read-only subagent, and give it only the ledger row and the cited sources.

When that row is a step that cannot be undone and that deletes or overwrites data, it also needs one more reader. This reader is a model from a different provider family than the model that wrote the plan. It runs before any code for the step is written. Give it the ledger row, the cited sources, and the plan's text for that step. It is asked only this question: "In what state does this step destroy data that something live still uses?" Each state that it names is a row, and steps 2 to 7 apply to it. The step does not keep Build until those rows are settled. If no model from a different provider family is available, report that, and the row's outcome is Ask. Do not substitute a model from the same family.

Done when every decision has exactly one outcome, and every one-way door or contested row with Build has the second reader's confirmation. Every Build row that cannot be undone and that deletes or overwrites data also has the answer of a reader from a different provider family, given before code is written.

## Output

Add a ledger to the plan, with one row for each decision or group:

| Decision | Profile, release, F or NFR | Gates and evidence class | Now, add, remove, replace, flags | Persona notes | Net (advisory) | Outcome | Sources |
|---|---|---|---|---|---|---|---|

Under the ledger, list these items:

- Each Defer and each Decide, with its assumption.
- Each GA gate, with the Preview facts it depends on.
- Each Check, with the read or probe that settles it.
- Each Ask, with your recommendation.

If every decision gets Build and none is a one-way door, write one batched row instead of the full ledger and omit the scores.

Keep the ledger in the plan. For long or unattended work, `show-me-your-work` owns the decision trail in its own format.

## Grounding

[references/grounding.md](references/grounding.md) maps each rule to its source. Read it before you change a rule.
