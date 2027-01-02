---
name: pave-the-road
description: "Prepare a feature, fix, or next increment for implementation. Use at the start of work or when review overturns a design assumption. Identify the highest-value outcome in scope, what to reuse, and the first check that can disprove the approach."
---

# Pave the road

## 1. Understand the change

Apply [eyes on the prize](../principle-eyes-on-the-prize/SKILL.md). Walk a real use case. What must hold, under which conditions, and what would prove it? Separate agreed behavior from assumptions. Pick the smallest useful in-scope result that could change your mind about the design.

Use pragmatic DDD. Trace who owns each rule and how long it holds. When similar cases follow different rules, find the example that explains why before sharing a design.

## 2. Find the shortest credible route

Start from existing decisions. Before pstack's `how` or design work, follow [find-the-wheel](../find-the-wheel/SKILL.md) to decide what research is needed and complete it. Then settle a missing rule or expected result through [find-its-rules](../find-its-rules/SKILL.md) before designing around it, after any lookup on that choice, so the question carries its evidence. Use `find-its-shape` for placement and language.

Compare the direct approach with one that removes work. Walk the same example through both, ongoing cost included. Apply [cheapest disproof](../principle-cheapest-disproof/SKILL.md) to the choice and any proposed deletion within `pace-it-safe`. Parallelize independent investigations only when authorized and consequential, and give each a source and a decisive check.

Trace an uncertain API through a call. Use an approved skeleton to check wiring. Sketches and new skeletons need a request.

For type, function and naming choices, follow [when to consult the Falcon](../ask-the-falcon/SKILL.md#when-to-consult). When `earn-its-place` runs, settle those choices at its step 7.

For design choices, finish any `pstack:architect` work, run `earn-its-place`, then run `pstack:interrogate` on the plan. Both are authorized without a separate request. Resolve verified findings before code or stubs. Skip both for a change with no design choice.

Before the affected edit, show the caller and trade-off for material design choices. For linked alternatives or a requested canvas, use [Design Desk](../design-desk/SKILL.md). Reuse the same evidence and record across slices. Skip the canvas for an obvious local fix.

## 3. Start the first useful slice

Proceed once the change, its proof and the decisions it depends on are clear. A small fix can fit in a sentence. Link existing evidence in the plan and record only consequential gaps. For a planning request, stop here.

For approved implementation, verify the first end-to-end result. Use `find-its-tests` before adding or reviewing tests. Run `drift-review` before committing and before reusing uncommitted design or code. Combine checks that coincide. Between those points, ordinary verification is enough.

When discovery changes the problem, reconsider the whole approach before extending it. Revise affected decisions and proof in place.

[Sources](references/grounding.md)
