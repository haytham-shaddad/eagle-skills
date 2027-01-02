---
name: earn-its-hold
description: "Triage review findings into merge blockers, suggestions, follow-ups, or accepted tradeoffs. Reconsider a recorded decision when a change, incident, test, or measurement challenges it."
---

# Earn its hold

What would go wrong if this merged today? Judge the findings you were given and recommend a verdict.

Without a live change, report current harm, whether the prior decision still applies, and what to do next. Skip origin, merge rules, blocking labels, and votes. At GA, list every outstanding GA gate and the check that closes it.

## 1. Close the rows

Group duplicates by mechanism and keep their sources. Split independent failures. Send unsupported claims back to the finder. Carry a sourced conditional failure into step 2.

Check repository instructions, requirements, and [relevant records](references/lookup.md), including resolved items. Report the search scope and gaps. After grouping findings, check open questions about types, functions, and names against documented conventions and precedents. Cite any ask-the-falcon advice the caller supplies. Advice alone establishes neither harm nor a precedent. Wait until triage before choosing a remedy.

- Drop a claim when current evidence shows it resolved, refuted, or no longer applicable, and propose updating the record. Closure alone proves nothing.
- **Recorded** preserves an authorized Accept or Follow up for the same instance. Cite the decision, the scope it covers, its harm and evidence class, and current proof that its assumption holds. Skip repeat triage. A ticket or proposed decision alone is not enough.
- **Reopened** follows [principle-reopen-condition](../principle-reopen-condition/SKILL.md). Greater harm counts even within the same harm class. Check scheduled deferrals and GA gates too.
- **Recurrence** means another instance of the same mechanism. Cite the earlier one. Its acceptance stays local to that instance.

Triage reopened, recurring, and incompletely documented findings normally. Missing details alone prove neither reopening nor harm. Once intake closes, read only to settle findings. Add Production failures you notice afterward. List other discoveries under "Not triaged".

## 2. Record the facts

Cite harm, [evidence](../principle-evidence/SKILL.md), and origin separately as needed. Use the [release type](../principle-release-type/SKILL.md) established before triage.

| Harm | What the evidence shows |
|---|---|
| Production | An error on a supported user, deployment, or documented operator path. Lost, corrupt, or wrong data. A security or tenant breach. Failure of an agreed new capability or explicit operating requirement, even when it appears to succeed. |
| Regression | Unrequested loss of existing behavior, of coverage for surviving behavior, or of accuracy in a durable record. Restating lost functionality as a criterion keeps it here unless independent Production harm applies. |
| Health | A concrete cost to a reader, caller, or test with no current user or operator effect. |

For a breached requirement, cite the criterion, supported conditions, expected result, and actual result. For a changed name, identify who depends on its exact value. A workaround changes the remedy, never the harm.

**Verified** needs a reproduction, a failing test, or lines that show the effect with no further condition. **Plausible** needs a supported path, a mechanism, the missing condition, and a way to check it. Unsupported scenarios are **Speculative**. Treat Health as Speculative only when it has neither an observed effect nor a written standard. A placement principle alone supplies neither a standard nor a Precedent source.

Compare the consequences of the same scenario on target and head. **Introduced** covers newly reachable or materially worse harm, failed new promises, and failures caused by merging into the source branch. Cite the causal difference. **Pre-existing** means the same harm was reachable on target and did not worsen. Reopening alone establishes no origin.

### Uncertainty

Make one focused read-only check. Earlier checks count. Keep unresolved facts as Unknown.

- **Check** a missing fact. Name the test, who can run it, and the decision on each result. Propose probes that need code or access under existing permissions.
- **Ask** the owner about risk acceptance or a changed requirement. Recommend a choice and explain its consequence.

Label each independently. Block only when a cited mechanism on supported inputs connects the change to Production harm or lost user behavior and the answer could change that finding's merge effect. Unknown agreement can qualify when a named applicable source would settle a demonstrated violation. Give the Hold and Drop branches. A proposed requirement or cheap fix proves nothing.

Otherwise apply the known rule or use a non-blocking Check.

## 3. Apply the rules

First match wins. Assess blockers across the whole review before handling suggestions. Send late Production discoveries back through the blocking rules. On a later round, revisit only affected findings and refresh the verdict.

| Rule | Finding | Action |
|---|---|---|
| 1 | Refuted | Drop with the contrary evidence. |
| 2 | Introduced Verified Production | Hold. |
| 3 | Introduced Plausible Production | Check the condition once. Hold if confirmed, Drop if impossible, otherwise use step 2. |
| 4 | Pre-existing Verified or Plausible Production | Follow up as a defect. |
| 5 | Verified or Plausible user-visible Regression | For Plausible, use step 2. For Verified, Hold at S. At M or L, Ask whether to Hold or Follow up. |
| 5a | Introduced Verified Health with [Precedent](../principle-precedent-risk/SKILL.md) Yes | Hold even behind a flag or on Preview. Cite the source. Unknown Precedent after lookup gets a non-blocking Check. |
| 6 | Speculative | Drop. |
| 7 | Regression in tests or a durable record | Fix at S or M. Otherwise Follow up. |
| 8 | Introduced Health with one remedy | Fix at S, or at M if later cost Grows. Otherwise continue. |
| 9 | Pre-existing Health with one S remedy in an edited file | Optional Fix. |
| 10 | Health with a Design choice or later cost that Grows | Follow up on the problem. Leave design to planning. |
| 11 | Other Health | Propose Accept if future work will meet it and recording costs less than fixing. Otherwise Drop. |

Use [future costs](../principle-cost-of-change/SKILL.md) only where needed. Deletion is S. Mention restacking separately. Cost stays the Same, or Grows with a concrete driver such as live copies or accumulating data. A shipping lock-in is One-way and L later. A Design choice changes what callers see or who owns the responsibility. Variations inside one member count as one remedy.

### What lifts a Hold

Cite a verified fix, a documented operational step proven to remove the harm, or explicit owner acceptance for this scope. List viable remedies for the author to choose from. A proposal lifts nothing.

**Rule 5a** lifts only with a verified fix or a scheduled deferral. Require explicit owner acceptance, an installed fence, and a linked Follow up naming who will fix it and by which milestone. Then change Hold to Follow up. Reopen on a missed milestone, a copy, or a fence that is removed or contradicted. Draft any fence on an out-of-scope original separately.

**Preview, rules 2 and 3.** Keep Holds and blocking Checks or Asks. Mark a GA gate candidate only if the harm stays within the cited Preview audience and data, shipping does not lock it in, and no Preview commitment fails. Say when only the owner's decision limits exposure. A release flag must default off, have one reader, be tested off, and name its removal trigger. Verify that off blocks outside access before counting it as mitigation.

Only explicit owner acceptance for this Preview turns a candidate into a Follow up owed before GA. Link it to the feature with the three Preview facts and the reopening conditions. Widening exposure introduces the newly reachable failure. Other accepted Holds become Accept, subject to rule 5a.

## 4. Record what waits

Draft a [retrievable entry or update](references/lookup.md) for every Follow up and Accept. Include the place, mechanism, harm, evidence class, testable assumption with its evidence, scope, and authorizing source. Mark unconfirmed decisions proposed. Give each follow-up an action, a reason, and a suggested owner.

Keep earlier decisions when updating reopened records. Attach unsettled facts without claiming a broken assumption. Propose retirement or consolidation only with evidence. A recurrence alone creates no record obligation or cost increase. Reconcile outstanding work, even on closed items.

## 5. Choose the prevention

Consider prevention once for each recurrence or demonstrated Production failure that warranted a Hold, even after the Hold lifts. Wait for open Checks and Asks. Reuse a guard that works.

Otherwise, use `pstack:principle-encode-lessons-in-structure` and only the prevention order from `pstack:correct`: architecture, types, lint or CI, behavior tests, then written guidance for judgment calls. Recommend a proportionate option or explain why the lesson alone is enough. Do not run `pstack:correct`.

Draft one comment per Hold or Fix mechanism. Say whether it blocks, where it happens, and why, with evidence. A Fix never blocks. If declined, keep it only if Follow up or Accept is justified. Link follow-ups or label pending drafts. Skip comments for Accept and Drop.

## Output

Lead with the technical recommendation.

- **Hold** ("Wait for author" in Azure DevOps) for any Hold or blocking Check or Ask. Separate proven failures from pending decisions.
- **Approve with suggestions** for remaining Fixes without blockers.
- **Approve** otherwise.

State the Preview scope beside the verdict. Group findings that share a mechanism and outcome. Include the finder, decisive facts, sources, rule, disposition, and what lifts each blocker. Show any gates, fences, milestones, drafts, and prevention decisions. Keep pending owner actions, publication, assignment, and external policy apart from technical readiness. Mark uninspected policy Unknown.

[Rule history](references/grounding.md)
