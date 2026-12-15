# Regression cases

Each case gives a request and every fact that decides the outcome. Run the skill on the request without showing the expected outcome, then compare. A case whose facts leave more than one outcome possible is a defect in the case or in the skill.

The outcome is the order in which the owner's skills and the pstack skills run, from the table of moments in SKILL.md.

Cases 1 and 2 come from the map join rework of PBI 13326 on 2026-12-14. Added 2026-12-15.

| # | Request and facts | Expected outcome | Section | Wrong outcome to catch |
|---|---|---|---|---|
| 1 | "Write the plan for the fixes I picked." Facts: the owner picked three fixes from a review's decision table. The plan will choose how rows join to map regions and when a map refuses to draw. No code is written yet. The release is GA. A `find-the-wheel` survey for the feature has already run. The owner did not mention `pstack:interrogate`. | After the plan is written: `earn-its-place`, then `pstack:interrogate` on the plan. Code starts only after both, with the verified findings folded into the plan. | With pstack, the table of moments | Code started after `earn-its-place` with no adversarial run on the plan; `pstack:interrogate` run only because the owner asks for it, or only on the code |
| 2 | "Plan it then run interrogate." Facts: a full review of a region-map feature found that rows are drawn on the wrong regions. The owner picked two fixes from a decision table that the triager wrote and a second model reviewed. No `find-the-wheel` survey has run for the feature. The plan will revise the join rules in the feature's decision record. No code is written yet. | `find-the-wheel` runs first, before the plan. Then the plan, `earn-its-place`, and `pstack:interrogate`, in that order. | With pstack, the table of moments | The plan written first and `find-the-wheel` skipped because the owner named the order or picked the fixes |
