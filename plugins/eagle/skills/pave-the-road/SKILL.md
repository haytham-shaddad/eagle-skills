---
name: pave-the-road
description: "Prepare a feature, fix, or next increment for implementation. Use at the start of work or when review overturns a design assumption. Identify the highest-value outcome in scope, what to reuse, and the first check that can disprove the approach."
---

# Pave the road

## 1. Choose the result

Name the observable outcome and the constraint most likely to defeat it. Look for a way to remove work for the user or eliminate an entire source of failure. Compare it with the direct fix on the same example. Stay within the approved scope.

## 2. Find the shortest credible route

Start with current decisions and examples. Use `principle-dont-reinvent-the-wheel` for a focused lookup. For a feature plan, decision record, work item, or carry-over, apply the [survey rules](../find-the-wheel/SKILL.md) before pstack's `how` or design work. Use `find-its-shape` for placement and vocabulary.

Test the riskiest assumption early. Trace a real caller, reproduce the failure, or run a focused experiment within scope. Stay within `pace-it-safe` limits. When authorized, investigate independent questions in parallel if their answers can change the decision. Give each the relevant source and a check that settles its question. Resolve disagreement against the evidence.

For an uncertain API, trace a concrete call before choosing a signature. Use an already approved skeleton to check wiring. Creating a sketch or skeleton for the owner requires a request.

Collect unresolved questions about types, functions, and names. Once the pattern and its parts are clear, use [ask-the-wise](../ask-the-wise/SKILL.md) for consequential choices under the [consultation rule](../ask-the-wise/references/when-to-consult.md). When running `earn-its-place`, consult there once in step 7.

For a plan with design choices, run `earn-its-place` after the design is ready (including any `pstack:architect` work). Then run `pstack:interrogate` on the plan and incorporate verified findings before any code or stubs. A straightforward fix with no design choice skips both. Use `find-its-tests` before adding or reviewing tests.

## 3. Start the first useful slice

Proceed when the next change, its proof, and any decisions it depends on are clear. A small fix can fit in one sentence. For larger work, link the existing decisions, examples, and evidence in the plan or brief. Record only consequential choices missing from those sources. No separate handoff document.

Stop with the plan for a planning request. For approved implementation, build and verify the first end-to-end example.

Run `drift-review` after each meaningful increment, before copying a pattern, or before relying on a changed assumption. One checkpoint covers coincident triggers. Check even a small fix before copying it. An isolated fix can use ordinary verification alone unless review is requested or due.

Revisit only the decision behind a failed assumption. Otherwise continue to the next increment. Run `full-review` only when requested or agreed.

[Rule sources and validation](references/grounding.md).
