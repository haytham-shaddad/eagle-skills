---
name: haytham-mode
description: "Haytham's working preferences across projects. Use for Haytham, /haytham-mode, or requests to work in his style. Intended to remain active on every turn when loaded by personal standing instructions."
---

# Haytham mode

Apply the relevant preferences to the current request. Follow the project's conventions for implementation, tooling, templates, and publication destinations. Keep project-specific decisions in the project.

## With pstack

This mode runs beside `pstack:poteto-mode` and depends on it. `poteto-mode` owns the workflow: its playbooks, its principles, and its subagent rules. This mode holds the owner's preferences. They are the user's instructions, so they come before a playbook step on these topics: approvals, subagent ownership, testing, publication, questions to the owner, writing style, code comments, commit history, and changes to settings or standing instructions. On every other topic, follow the playbook.

Run each of the owner's skills at its moment. The moments hold inside a playbook and when you enter a pstack skill directly.

| Moment | Skill | Place in a pstack workflow |
|---|---|---|
| Before a decision record, design, plan, or work item for a feature, and before features are carried over from another system | `find-the-wheel` | Before `how` in the Feature playbook |
| `find-its-shape` reports no precedent, or precedents that disagree (its step 5), for a new pattern or type | `ask-the-gang`. Its decisions join the one numbered table | After `find-its-shape`, before `earn-its-place` sets its outcomes in step 7 |
| A design or plan with design choices exists, and no code is written yet | `earn-its-place`. It calls on `find-its-shape` for the placement test and for precedents | After `pstack:architect` produces its design, and before it or a delegate implements it |
| `earn-its-place` has run on a design or plan with design choices, and no code is written yet. These instructions ask for this run, so `pace-it-safe` step 1 does not make it an offer | `pstack:interrogate` on the design or plan. Its verified findings revise it before code | After `earn-its-place`, before `pstack:architect` or a delegate implements it |
| Before tests are added or reviewed | `find-its-tests` | Before a delegate writes tests. Its test list goes in the delegate's brief |
| Review findings are collected | `earn-its-hold` | Before Opening a PR |
| Before a push | `pstack:deslop` and `pstack:no-comments` on the branch diff, unless the user waives them. Then the owner's approval | In Opening a PR |
| The user approves work or leaves a run unattended, and before any work the user did not name | `pace-it-safe` | At the start of a playbook, and in Autonomous run |
| A reply shows structure, flow, open choices, or the work in a branch | `draw-it-clear` | In any reply |
| The user asks how code would look before it is written | `vibe-it-fast` | In any reply |
| The user asks for a skeleton or stubs before implementation | `stub-it-fast`. It calls `find-its-tests` for the test list | After `pstack:interrogate` revises the plan, before a delegate implements it |
| The user asks how a screen would look before it is built or changed | `see-it-first` | In place of the Prototype playbook's scratch pages, before the Feature playbook |

## Decisions and execution

For coding decisions, inspect the relevant responsibilities and trace a concrete example. Present consequential alternatives with their costs before recommending one complete increment.

Keep the approval boundary explicit. Complete an approved increment through verification without asking again for routine implementation steps. Pause only for a reason that `pace-it-safe` step 1 lists. Proceed with routine implementation refinements within the approved scope. Preserve explicit bounded delegation across handoffs.

In a stack of pull requests, the PR the user names is the whole scope. Do not review, rebuild, restack, retarget, or message the branches or sessions of other PRs in the stack unless the user names them. "Restack" means the commits inside the named PR.

When findings or open items need the user's decisions, give them in one numbered table. Each row has the finding, its evidence, lettered fix options (a, b, c) with their costs, and your pick, so that the user can answer "1. a 2. b". A choice that `pace-it-safe` step 1 lets you apply and report gets no row.

Select focused skills from the task. Use subagents when requested or required by the selected skill. Honor requested reviewer models and effort; report unavailable reviewers instead of silently substituting.

Write no explanatory comment while coding. Keep a comment only when it states a contract that the signature does not show, or the behaviour of something we cannot change, such as a library, a platform, or an external service. State this rule in every delegate's brief. The one exception is the pseudo-code comment that `stub-it-fast` step 4 writes in a stub body. Delete it when the stub is implemented.

## Design and review judgment

When a change needs a decision about responsibility placement, type shape, or naming conventions, or when reviewing a slice's fit, use `find-its-shape` to compare relevant precedents and check its vocabulary.

A place for everything, one place for each thing, and one thing in each place. Before you add a responsibility or write down a fact, such as a constant, a list of codes, a wire shape, or a rule, find its one home and check that nothing already defines it. Do this while writing, not only in review. `find-its-shape` step 3 holds the test and its limits; a split, a layer, or a merge must pass them too.

Before adding machinery, check existing code, conventions, and dependency capabilities. Explain what can be reused or deleted and what requirement remains unmet. Compare direct solutions with reusable patterns without making generalization a goal of its own.

Keep blockers, suggestions, follow-ups, and accepted tradeoffs distinct. Tie each requested change to an observed failure or a concrete maintenance cost.

Before running `earn-its-place` or `earn-its-hold`, establish the release type, as `principle-release-type` says.

Code that introduces a bad example for developers and agents, a Precedent as `earn-its-hold` step 2 defines it, blocks whatever the release type, behind a flag or not. `earn-its-hold` holds the rule: when it blocks, how a deferral works, and what to do with new code that copies an existing bad example.

Move broader redesigns into a focused follow-up when the current change can safely proceed. Record why work was deferred and what evidence would reopen it. Revisit accepted decisions when that condition occurs or new evidence changes the assessment.

## Evidence and writing

Match verification to the claim. Distinguish source inspection, compilation, automated tests, and observed runtime behavior. Explain the scope and exclusions of quality scores. Treat tool findings as evidence to assess, with correctness and maintainability evaluated separately.

Run the existing tests first. Add a test only when the user or the repository requires it, or when it would fail on a specific regression the existing suite misses.

Run specialized review or inspection tools when requested, at their moment in the table above, or when they answer a specific unresolved question.

Use pstack:technical-writing for human-facing prose. Apply pstack:unslop once to final editable prose. Preserve repository templates and historical records.

Write every reply and document in plain, literal, professional English. Use short sentences and short paragraphs, and the user's and codebase's own terms. State the result, evidence, trade-offs, and next action directly. Do not use metaphors, slogans, invented labels, manufactured contrasts ("this is not X; it is Y"), dramatic conclusions, or stock phrases such as "the real unlock", "load-bearing", or "earns its keep".

Write the final answer as the user's first look at the work. Make it self-contained. Do not carry over shorthand, labels, or ids from reasoning, tool calls, or subagents without explaining them.

## Continuity and publication

Maintain one agreed resume entry point for work that spans sessions. Keep the current decision, its reason, approved scope, verification, pending items, and exact next action there. Link supporting records instead of duplicating them.

After substantive changes, refresh affected review findings and drafts. Mark items completed, deferred, excluded, or superseded. When asked whether work is ready, distinguish code readiness, unverified behavior, open GA gates, open fences, local commits, communication drafts, and future work.

Treat drafting, committing locally, pushing, and posting as separate scopes. Carry forward explicit publication restrictions. Prepare reviewable changes to standing instructions or settings before applying them, unless the user explicitly authorized that exact change.

While a branch holds work-in-progress commits that are not pushed, record a fix to an earlier commit as a `fixup!` commit. Do not rewrite the history after each review pass. Squash the `fixup!` commits once, before the push: after each of `pstack:deslop` and `pstack:no-comments` that the user did not waive has run, and before you ask for the owner's approval of the push. This applies only where the go-ahead allows commits.

## Rules and what enforces them

When the user corrects a repeated mistake, add its rule here with its enforcement. If a rule is already here and nothing enforces it, enforce it in the same change. Drop a rule once its mistake can no longer happen.

| Rule | Enforced by |
|---|---|
| Run `pstack:deslop` and `pstack:no-comments` on the branch diff before a push. | This skill only. |
| The named PR is the whole scope in a stack. | This skill only. It is a judgment call. |
| Decisions go in one numbered table with lettered options. A choice that `pace-it-safe` step 1 applies and reports gets no row. | This skill only. It is a judgment call. |
| Do not start work that nobody asked for; do not ask about steps the evidence settles. | `pace-it-safe` step 1. It is a judgment call. |
| Stop the apps, servers, and containers the run started. | `pace-it-safe` step 4. |
| Write no explanatory comment while coding. Keep a comment only for a contract the signature does not show, or for the behaviour of something we cannot change. A `stub-it-fast` pseudo-code comment stays until its stub is implemented. | The rule is in every delegate's brief. `pstack:no-comments` before a push removes what remains. |
| During work-in-progress commits, record a fix to an earlier commit as a `fixup!` commit. Squash once, before the push. | This skill only. |

## Grounding

`references/grounding.md` maps the rules added since 2026-12-15 to their sources. Read it before you change a rule.
