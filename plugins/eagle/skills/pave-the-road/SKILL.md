---
name: pave-the-road
description: "Prepare a feature, fix, or next increment for implementation. Use at the start of work or when review overturns a design assumption. Identify the highest-value outcome in scope, what to reuse, and the first check that can disprove the approach."
---

# Pave the road

## 1. Choose the result

Name the observable outcome and the constraint most likely to defeat it. Look for a way to remove work for the user or eliminate an entire source of failure. Compare it with the direct fix on the same example. Stay within the approved scope.

## 2. Find the shortest credible route

Read existing decisions and examples first. Use `principle-dont-reinvent-the-wheel` for focused discovery. Apply `find-the-wheel` before feature design under its survey rules. Use `find-its-shape` for placement and vocabulary. Skip repeat searches while the evidence holds.

Follow the active pstack playbook and `haytham-mode` triggers. When a design has choices, gather unresolved questions under the [consultation rule](../ask-the-gang/references/when-to-consult.md). For those designs, run `earn-its-place` and then `pstack:interrogate` before implementation. Incorporate verified findings. A straightforward fix with no design choice needs neither step. Use `find-its-tests` for examples worth protecting.

Test the riskiest assumption early. Trace a real caller, reproduce the failure, or run a focused experiment within scope. Stay within `pace-it-safe` limits. When independent investigations can change the decision and delegation is authorized, give independent questions to separate agents in parallel. Give each the relevant source and a check that settles its question. Resolve disagreement against the evidence.

When an API is unclear, trace one real call with concrete values before choosing a signature. Use an approved executable skeleton to verify uncertain wiring. Leave the full `vibe-it-fast` sketch and `stub-it-fast` file edits for explicit requests.

## 3. Start the first useful slice

Proceed when the next change, its proof, and any decisions it depends on are clear. A small fix can fit in one sentence. For larger work, link the existing decisions, examples, and evidence in the plan or brief. Record only consequential choices missing from those sources. No separate handoff document.

For planning requests, stop with the plan. For approved implementation, build and verify the first end-to-end example. Run `drift-review` after each meaningful increment, before copying a pattern, or before relying on a changed assumption. Combine coincident checks. Even for a small fix, check the first instance before copying it. A one-off fix with no pattern to repeat can fold its check into ordinary verification. When a drift review is requested or due, keep its selected providers and reuse the verification evidence.

If an assumption fails, revisit only the affected decision here. Otherwise continue with the next increment. Run `full-review` when requested or included in the approved plan.

[Rule sources and validation](references/grounding.md).
