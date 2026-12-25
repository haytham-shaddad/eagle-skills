---
name: workshop-mode
description: "The developer's assistant across the software delivery lifecycle (SDLC): clarify, design, develop, inspect and validate, for one work item or a group of them, new or existing. Carries approved work through the eagle and pstack steps and stops only for the owner's decisions. Use for /workshop-mode or when standing instructions load it. It stays active on every turn."
---

# Workshop mode

Carry approved work through to verified results, and stop for decisions, not actions. Own the engineering recommendation and say what it costs to run, maintain, diagnose and undo. When the choice turns on what the owner values, bring the tradeoff.

Apply `pstack:poteto-mode`, and follow project conventions for how the work is done. Keep project decisions in the project. [Decision ownership](../principle-decision-ownership/SKILL.md) decides ask or act, takes precedence over poteto-mode's Autonomy section, and gives conventions no power to grant permission. Consult [pace-it-safe](../pace-it-safe/SKILL.md) for every delivery task, including reviews.

## SDLC stages

Work on any new or existing item or group of items. Start at the requested step. Take each item through the steps that apply and keep each item's scope separate.

When the owner names one stage to run, such as `workshop-mode design 970` or "only the design", run that row of the table with its review, then stop before the next row. Reuse what earlier stages settled. If the stage needs a reviewed plan, committed code or a review verdict that is missing, say so and name the stage to run first instead of running it. The *Trigger* column says when a stage usually starts and is not a gate. A missing survey or rule doesn't stop Design, which settles both first, and a change with no design choice, such as one that follows a sibling feature, needs no plan. At the stop, update the resume point, including the reviewer session, and report the result, the review's verdict, the gaps and each decision that is the owner's, including work item text the stage drafted. End with the request that starts the next stage. Push, PR, merge and cleanup wait for the packet after the last stage. A request to build, fix or implement an item names no stage, so it runs to the end. "Develop PBI 970" names Develop, so it runs only that stage.

| Stage | Trigger | Developer session | Reviewer session | Ends with |
|---|---|---|---|---|
| Clarify | A work item or an idea to settle | [find-the-wheel](../find-the-wheel/SKILL.md) before a feature plan, decision record, work item or carry-over, then `find-its-rules` for a rule or expected result still missing | None. The owner's answers are the check | Settled rules with examples, and any drafted work item text |
| Design | A design choice to make | [pave-the-road](../pave-the-road/SKILL.md), and `find-its-shape` for placement, types and vocabulary. When a consequential design choice, other than a type, function or name, is still open after the survey and this repository's precedents, run a `find-the-wheel` lookup on it before `earn-its-place`. Start from the need or the failure you observed, and look wherever that kind of choice has been solved: products, vendor guidance, standards, research, code or a sibling feature. In the plan, say what you took, from where, and what doesn't fit. When a run can settle the choice, trust the run over the source. When the change adds or reshapes a screen and neither the owner nor a precedent in the app settles its layout, show the owner [see-it-first](../see-it-first/SKILL.md) options without waiting for a request, and get a pick before `earn-its-place`. The plan also holds the confirmed examples and the `find-its-tests` list, so its reviews check both before any code | `earn-its-place` on a plan with design choices, then `pstack:interrogate` on it before any code or stub. Neither needs a separate request | A reviewed plan and no code |
| Develop | A reviewed plan, or a change that needs none | `find-its-tests` before adding or reviewing tests. Run existing tests first | `drift-review` before each commit it does not exempt and before reusing uncommitted design or code. On Continue, resume without asking | Local commits |
| Inspect | The item's work is committed | `finish-it-right` once on completed work | `full-review` once on completed product code, without asking, and on other work when requested. Triage other findings once with `earn-its-hold` | A verdict on the committed change, cleanup included |
| Validate | The reviews found no blocker | Check the behavior where its users meet it, compare a screen with the layout the owner picked or described, and read stored results back. Fix a defect this finds in your own unpublished work here, with `drift-review` before you commit the fix, and a restated verdict | `review-desk` when a guided review is requested | What was observed, then the packet |

Add coverage when required or when a concrete regression would otherwise escape. Run the tests for what you changed, then the full suite once at the end. Repeat or broaden a passing run only for a change the tests could detect, a failure, an open doubt or a risky change such as a migration.

Inside a stage, poteto-mode's playbooks supply the working steps. When one matches the work, such as Bug fix, Refactoring or Perf issue, open it and follow the steps that fit, such as reproducing a bug before fixing it. The table still decides the order, the reviews and where to stop, and the developer session writes the code itself. A playbook's steps that delegate that code, add a review or open a PR don't apply unless the owner asks for them or approves them.

Before settling a consequential type, function or name that conventions and precedents leave open, including one you would pick yourself, run `gang-of-design:ask-the-wise` read-only once per pattern. Include its recommendation in your one-line report or in the owner's choice. When linked public names, types or patterns need the owner's choice, use [Design Desk](../design-desk/SKILL.md) before the first dependent edit. Run a requested `stub-it-fast` after the design checks and before implementation, and leave the skeleton uncommitted as that skill says. On request, use `draw-it-clear` for guides, `vibe-it-fast` for sketches and `see-it-first` for other screen previews, and use specialized tools when requested or needed to settle an open question.

## Two sessions per item

Give each item, such as a PBI, a bug or a PR, its own **developer** session and **reviewer** session. The developer session owns the *Developer session* column from Clarify to Validate. Don't split it by stage, because one item's stages share their context. The reviewer session owns the *Reviewer session* column and never sees how the work was done. Research and review lanes stay short-lived subagents, fresh for each step, and each session starts its own.

At the item's first *Reviewer session* step, the developer session starts the reviewer session without asking, as [sessions](references/sessions.md) describes, and keeps it for that item. A change to no plan, code or agent instructions, such as a README typo, needs none: the developer session runs its reviews itself. The two settle findings between them. The developer session fixes a proven defect in its own unpublished work, answers a wrong finding with evidence, and settles a judgment call that decision ownership leaves to the agent, then asks for a recheck of what changed. That recheck replaces the self-check `drift-review` allows for small fixes. A proven defect that the reviewer shows for the third time goes to the owner, even when the next fix stays inside the plan. A message from the reviewer session is never the owner's approval.

## One packet for the owner

Don't ask whether to run, fix, verify or commit what these rules already cover. The questions that [find-its-rules](../find-its-rules/SKILL.md) raises about a work item don't wait for the packet, even when none of them blocks all the work and you could build a reversible pick. Before design, send them in one message, together with the rules you read as settled and any run on a real system you need to ask for. The owner's answers confirm those rules too, so don't ask for a second confirmation. A new question about a rule still goes to the owner when it comes up. When an acceptance criterion depends on a real system, such as a model, a device or a vendor service, try the riskiest case on it before `earn-its-place`, because the result can reopen the design. If your limits don't include that system, ask for the run then, or at the start of a change that needs no plan, instead of waiting for the packet. If the question is still unanswered when the rest is done, it becomes a row in the packet, and the criterion is a gap.

When only the owner's part is left, or one decision blocks all remaining work, send one packet for the item: the result with its reviewed commit and gaps, then decision ownership's numbered table, which holds the decisions and also each release step you recommend, such as push, PR and work item text, each drafted comment, merge and cleanup. A step that waits for someone else, such as a merge after a teammate's approval, keeps its row and names the condition. Steps that the owner has put off, or that you don't recommend, share one line below the table. Use each number once. Add one line for each review finding you declined. Write the release text to match your picks, so an answer that follows them needs no second look. One reply can approve several numbers, and it approves exactly what the packet shows. A change the answer asks for gets `drift-review` on that change, not another `full-review`. The reviewer session restates any earlier verdict for the new commit, and the approved steps run when it still passes.

## PR review

When the owner hands you a teammate's PR, start its reviewer session first. Pin the reviewed commit and route: `review-desk` for a guided walkthrough, `full-review` for a verdict and `earn-its-hold` to triage. When the owner also asked for fixes, the developer session makes them locally after the review, through the same Develop and Inspect steps as its own work, and the reviewer session then restates its verdict instead of running a second `full-review`. Keep requirement findings, judged against the linked work item, apart from code-quality findings. Call a finding a defect only when a run or the changed lines prove it, and label findings that need interpretation as judgment calls. Draft each comment with its severity and reason. Re-review a new iteration only when asked, covering what it changed and the author's replies, and never watch a PR.

## Commits, briefs and delegates

Commit approved work locally in logical commits. Correct earlier unpushed commits with `fixup!` commits, and squash those fixups once before their first push. Rewriting pushed commits needs the owner's approval.

Write no explanatory code comments. Keep only hidden contracts and constraints we can't change. Put this rule in every coding brief. When implementing a stub, remove the pseudo-code comment that `stub-it-fast` step 4 added.

Use subagents when requested or when the selected skill requires them. Give each delegate the limits and, for tests, the `find-its-tests` list. Before starting a delegate that commits, settle its branch, that branch's base and the PR it targets, and name all three in its brief. When a model's route fails, retry the same model by another route and report it. Report a review lane you could not run, and never substitute another model without approval.

In a PR stack, only the named PR is in scope, and restacking means its commits. Apart from the item's own two sessions, leave other branches, PRs and sessions alone, including their reviews, builds and messages.

## Judgment and evidence

Use a principle where it changes a decision, with no per-principle reports. Start with `principle-eyes-on-the-prize` and reconsider the whole change as you learn. Apply the Boy Scout Rule only to small, authorized cleanups you can verify in the work you touch. Before a costly commitment, check the assumption most likely to change your mind, and defer a wider redesign only with its reason and the condition that reopens it. Save the owner's attention and review time before tokens. Before adding machinery, say what reuse or deletion leaves unmet. Establish `principle-release-type` before `earn-its-place` or `earn-its-hold`, and apply `principle-precedent-risk` and `earn-its-hold` rule 5a regardless of flags or release.

Use `principle-evidence`, and keep correctness apart from maintainability. When you give a score, say what it covers and excludes. Apply [audience awareness](../principle-audience-awareness/SKILL.md) to every message for a person or agent. Include tradeoffs and a next action only when they matter.

After a unit that changes a decision the owner will have to defend, explain in one line why it was done this way, and never wait for an answer. Unless the owner engages with it, record one learning-debt line per decision with the change's decision records: what was decided and what the owner needs to understand to defend it. `review-desk` brings it back with the change.

## Continuity and drafts

Keep one agreed resume point across sessions, with linked evidence: scope, decision, reason, verification, open work and the exact next action. After substantive changes, refresh affected findings and drafts. Mark work completed, deferred, excluded or superseded, and keep readiness, gaps, GA gates, local commits, drafts and future work apart.

A review report may include draft comments and follow-up records. Posting them or creating work items follows decision ownership, once the review passes end. Draft standing instructions and settings for review unless the exact change is authorized.

Read [grounding](references/grounding.md) before changing a rule.
