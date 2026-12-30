---
name: earn-its-place
description: "Before implementing a plan with design choices, decide what to build, defer, or cut. Use to trim scope, weigh later change costs, or separate a first increment from production hardening."
---

# Earn its place

What is the smallest change that proves the agreed outcome? Recommend it in the plan. Building still needs implementation authority.

## 1. List the decisions

Apply YAGNI. Keep improvements that pay off today. For a known future need, act early only if waiting loses something irreplaceable or makes the change much more expensive.

Include removals. Compare each choice with doing nothing or reusing what exists. If the increment still works and verifies without part of a group, judge that part on its own.

## 2. Classify

A walking skeleton proves one path end to end. Hardening makes a working path fit for production. Either can ship as Preview or GA. Establish [release type](../principle-release-type/SKILL.md) first. Cite all three Preview facts. Give each release flag its own decision and a removal trigger at GA or expiry.

## 3. Apply the gates

- **Requirement gate.** Can we deliver and verify the agreed scenario without this decision? Reject options that fail the scenario.
- **Constraint gate.** Reject options that break instructions, security, tenant isolation, integrity, idempotency, or compatibility commitments. Preview relaxes neither gate.
- **Evidence class.** Cite each gate fact. Apply [evidence](../principle-evidence/SKILL.md) to the need separately from proof that the option works. A current caller or agreed outcome can verify need. For Plausible, name what would verify it. For Redundant, cite what already covers it. Discard disproved claims and reassess. Keep missing facts Unknown.

Count necessary tests, local refactoring, and build repairs as enablers. Judge duplicate work and new types, layers, dependencies, settings, and public contracts separately. When a current caller needs a new reusable type, helper or abstraction, the plan names the existing libraries or features compared with it, what each leaves unmet, and whether a run or only a source showed that, or says where a search looked and found none. If it does neither, whether to build it instead of reusing one is Unknown, so the row is a Check and the plan's author runs that comparison.

## 4. Estimate the cost of change

Compare building now with adding, removing, or replacing later. Use [S, M, or L](../principle-cost-of-change/SKILL.md) and name the drivers. Flag either one-way door separately, "waiting loses" or "shipping locks in". On Preview, keep the lock-in flag unless a source confirms disposal before GA.

## 5. Find omissions

What would fail without a change? Trace the whole flow across contracts and trust boundaries. Check [who owns each responsibility and repeated fact](../principle-one-home/SKILL.md). For hardening, turn quality gaps into observable failures. When advancing toward GA, include every open GA gate.

For every new record, what deletes it? What happens when its parent is deleted? A soft delete runs no database cascade. Give each unanswered record one row covering every store, including files, indexes, and caches.

Add each gap with its failure and a check that could show it now. Run changed decisions back through steps 2 to 4.

## 6. Compare the options

For a skeleton, favor visible progress with little code to maintain. For hardening, favor a demonstrated reduction in risk. Prefer deletion or reuse. A shorter option that breaks placement or departs from a cited precedent needs a justification from `find-its-shape` before it counts as simpler.

## 7. Recommend

Check open design questions that could change the recommendation. Reuse earlier answers while their scope and assumptions hold.

1. If the outcome is only a quality label like "scalable", **Ask** for the scenario.
2. **Check** decisive unknown gate facts read-only. Propose a bounded probe under existing permissions if needed.
3. **Cut** failing options, including doing nothing when necessary.
4. **Ask** if none survive, or if the remaining choice changes a product promise the owner hasn't settled.

Use the first applicable rule. If cutting leaves no valid option, Ask.

| Decision | Recommendation |
|---|---|
| Unknown need | Check. |
| Required or necessary enabler | Build the smallest passing option. |
| Redundant | Cut. |
| Waiting loses | Build the smallest capture for Verified or Plausible need. Ask if Speculative. |
| Speculative | Cut. |
| Omission with a check that can show the failure now | Build at S. Otherwise Ask. Recommend Defer as a GA gate only for harm confined to the Preview audience and data. Check uncertain exposure first. |
| Adding later costs L | Decide the shape now. Leave implementation for later. |
| Shipping locks in, or removal or replacement costs L | Build only for Verified need. Otherwise Defer. |
| Other optional work | Build only an S deletion in touched code. Otherwise Defer. |

Before a contested or one-way decision keeps Build, have a read-only subagent confirm its gate facts and evidence class. Give it only the decision row and the cited sources.

For irreversible deletion or overwrite, also get a reader from a different provider family than the plan author **before writing code**. Give it the row, sources, and planned step. Ask only "In what state does this step destroy data that something live still uses?" Give each state its own row through steps 2 to 7. Withhold Build until all are settled. If that reader is unavailable, report it and Ask. Never substitute a same-family reader.

## Output

Keep one row per decision in the plan with its outcome, decisive facts, sources, and relevant costs. Give each Build its expected result: what it should deliver, stated so someone can check it later, such as a number, a behavior or a step removed. A Check or Ask gets one when it becomes Build. Batch an all-Build plan with no one-way doors into one row that still gives each decision its expected result. Give each Check its next test and each Ask a recommendation.

For Decide and Defer, state what makes waiting safe. Its failure is the [reopen condition](../principle-reopen-condition/SKILL.md). Record GA gates against the Preview facts. A deferred [Precedent](../principle-precedent-risk/SKILL.md) needs a fence and a replacement milestone. Reopen if the fence fails or someone copies the example.

[Rule history](references/grounding.md)
