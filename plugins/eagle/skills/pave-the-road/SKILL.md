---
name: pave-the-road
description: "Prepare a feature, fix, or next increment for implementation. Use at the start of work or when review overturns a design assumption. Identify the highest-value outcome in scope, what to reuse, and the first check that can disprove the approach."
---

# Pave the road

## 1. Understand the change

Apply [eyes on the prize](../principle-eyes-on-the-prize/SKILL.md). Walk a real use case. What must hold, under which conditions, and what would prove it? Separate agreed behavior from assumptions. Pick the smallest useful in-scope result that could change your mind about the design.

Use pragmatic DDD. Trace who owns each rule and how long it holds. When similar cases follow different rules, find the example that explains why before sharing a design.

## 2. Find the shortest credible route

Start from existing decisions. Use `principle-dont-reinvent-the-wheel` for focused lookup. For a feature plan, decision record, work item or carry-over, apply [find-the-wheel](../find-the-wheel/SKILL.md) before pstack's `how` or design work. Use `find-its-shape` for placement and language.

Compare the direct approach with one that removes work. Walk the same example through both, ongoing cost included. Challenge the riskiest assumption first. Before a costly commitment, including a deletion, run the cheapest check that could prove you wrong. Trace a caller or run a focused probe within `pace-it-safe`. Parallelize independent investigations only when authorized and consequential, and give each a source and a decisive check. Settle disagreements against evidence.

Trace an uncertain API through a call. Use an approved skeleton to check wiring. Sketches and new skeletons need a request.

Once the pattern is clear, group consequential questions about types, functions and names that conventions and precedents leave open. Address them before the choice becomes costly to undo. When `earn-its-place` runs, use step 7.

For design choices, finish any `pstack:architect` work, run `earn-its-place`, then run `pstack:interrogate` on the plan. Resolve verified findings before code or stubs. Skip both for straightforward fixes with no design choices.

Before the affected edit, show the caller and trade-off for material design choices. For linked alternatives or a requested canvas, use [Design Desk](../design-desk/SKILL.md). Reuse the same evidence and record across slices. Group conventional names and show any exception with its scope and check. Skip the canvas for an obvious local fix.

## 3. Start the first useful slice

Proceed once the change, its proof and the decisions it depends on are clear. A small fix can fit in a sentence. Link existing evidence in the plan and record only consequential gaps. For a planning request, stop here.

For approved implementation, verify the first end-to-end result. Use `find-its-tests` before adding or reviewing tests. Run `drift-review` after meaningful increments, before copying even a small change, and before relying on a changed assumption. Combine checks that coincide. An isolated fix needs only ordinary verification unless review is due.

When discovery changes the problem, reconsider the whole approach before extending it. Revise affected decisions and proof in place. Keep moving on independent work.

[Sources](references/grounding.md)
