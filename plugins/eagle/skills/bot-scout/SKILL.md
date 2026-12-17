---
name: bot-scout
description: "Leaves the code a change touches cleaner than it was, and goes beyond that code only when the extra work costs S and moves toward the design that the codebase already shows. Use when the user invokes it, or asks to apply the boy scout rule or the camp site rule, to leave the code cleaner, to tidy as you go, or to walk the extra mile on a change. Code only. The cleanups go in the same commit or pull request as the change."
---

# Bot scout

Leave the code that a change touches a little better than you found it. Go further only when the extra work is worth it and goes in the right direction.

Invoking this skill authorizes Build cleanups, including corrections to misleading locals when the evidence settles the name. A genuine naming preference still needs the owner. Keep all `pace-it-safe` limits, including restrictions on commits and other branches.

Scope: code only, including the comments in it. Docs, skills, and agent instructions are out of scope. [Finish it right](../finish-it-right/SKILL.md) simplifies added or rewritten code and removes code the change made obsolete. `pstack:deslop` removes AI-generated clutter. This skill cleans other pre-existing code.

Run steps 1 to 6 in order, after the change works and before it is committed.

## 1. Set the area

1. Take the change: the branch diff against its base, or the uncommitted edits.
2. **Edited code** is each function, method, property, or field that the change adds or edits. Other members of the same type are not edited code. This is tier 1.
3. **The extra mile** is the other code that you read to make or check the change: other members of its files and types, its callers and callees, and their classes. This is tier 2. Code that you did not read is outside the area.
4. Run the existing tests that cover both tiers. If they fail before any cleanup, stop and report it. A cleanup starts only from green tests.

Done when both tiers are listed and the tests that cover them pass.

## 2. List the candidates

A candidate is one small change that makes existing code easier to read or change and keeps its behavior. Examples: a clearer name, dead code removed, duplication merged, a condition simplified, a comment that is now false fixed, a shape moved to the precedent that `find-its-shape` cites.

1. Read tier 1 and list each candidate.
2. List each candidate in tier 2. Do not search the codebase for more code.
3. Give each candidate its place (`file:line`), its tier, and the maintenance cost it removes. Name a cost a reader or a change pays now, such as "the name says count and holds an ID". A taste is not a cost.
4. A change that would alter what the code does at run time is not a candidate. List it as a finding. Report a finding only; acting on it is an offer, as `principle-decision-ownership` requires. A rename of a public name keeps the run-time behavior, so it is a candidate, and step 4 decides it.

Done when each candidate has a place, a tier, and a cost, or the list says "none found" and names the code that was read.

## 3. Collect the facts

For each candidate, collect these facts from `earn-its-place`. Use its definitions; do not run its step 7.

- **Constraint gate** (step 3): does the cleanup break an agreed constraint or a fence? A public name or an external contract is a one-way-door flag, not a constraint failure.
- **Evidence class** (step 3): Verified when the place and the cost are cited. Redundant when a tool that already runs on this code without anyone asking, such as a formatter on save or in CI, will make the same cleanup. Duplicated code that the cleanup removes does not make the cleanup Redundant. Settle an Unknown with read-only work.
- **Cost now and flags** (step 4): the size from `principle-cost-of-change`, and the one-way-door flags. A name that code outside the repository can see, such as a public property or a parameter that callers name, is a one-way door.
- **Direction**. Apply `principle-follow-precedent` within the area already read. Classify the result as toward a cited example or fence alternative, away, or neither. A different shape for the same job is away. Apply `principle-one-home` to the resulting units, including splits and merges.
- **Proof**: can the existing tests, the build, or a refactoring tool show that behavior did not change?
- **Slop** (step 5): would the pragmatic senior skip this cleanup, while only the novice or the mid-level would want it?

Done when each candidate has the six facts, each with its source.

## 4. Decide

Apply the first rule that matches.

| # | Situation | Outcome |
|---|---|---|
| 1 | It fails the constraint gate or a fence. | Cut |
| 2 | The evidence is Redundant or Speculative, or the slop question objects. | Cut |
| 3 | It moves away from a cited precedent, or the code it would create fails a clause of the placement test. | Cut |
| 4 | It has a one-way-door flag, such as a public name or persisted data. | Offer |
| 5 | Its cost now is above S. | Offer, with its size and driver |
| 6 | The proof fact is No. | Offer, with the test it needs |
| 7 | Tier 1. | Build |
| 8 | Tier 2, and it moves toward a cited precedent or a fence's named alternative, or it only deletes code. | Build |
| 9 | Tier 2, with no cited direction. | Offer |

Then size all the Build rows together as one change. If the total is above S, keep rows in this order until the next one would pass S, and offer the rest: tier 1, then tier 2 deletions, then other tier 2 rows. If no row is Build and tier 1 has candidates, say why.

These outcomes apply while this skill runs. Otherwise the last rule of `earn-its-place` step 7 governs optional cleanups.

Done when each candidate has one outcome and the Build rows together cost S.

## 5. Clean

1. Make each Build change in its own small edit.
2. Run the tests from step 1 again, and build. A cleanup in code that those tests do not cover is proved only by the build or a refactoring tool, as its proof fact says. If a test fails, undo that cleanup and change its outcome to Offer.
3. Put the cleanups in the same commit or pull request as the change. Commit only if the level in `pace-it-safe` allows it.

Done when the Build changes are made, the tests pass, and nothing is committed or pushed beyond the level.

## 6. Report

Report in the reply:

- Each Build change, with its place and the cost it removes.
- The Offer rows in the decision table from `principle-decision-ownership`.
- The findings from step 2 that would change behavior.
- The Cut rows in one line, with their count and the rules that cut them.
- When step 2 found no candidate: "none found", and the code that was read.

Done when each candidate and finding from step 2 appears in the report, or the report says "none found".

## Output

The Build changes in the working tree, tested, and the report from step 6.

## Grounding

`references/grounding.md` maps each rule to its source. Read it before you change a rule. `evals/cases.md` holds the cases that a blind dry run must pass after an edit.
