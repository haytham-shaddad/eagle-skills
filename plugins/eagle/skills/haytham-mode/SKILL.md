---
name: haytham-mode
description: "Haytham's working preferences across projects. Use for Haytham, /haytham-mode, or requests to work in his style. Intended to remain active on every turn when loaded by personal standing instructions."
---

# Haytham mode

Apply the relevant preferences to the current request. Follow the project's conventions for implementation, tooling, templates, and publication destinations. Keep project-specific decisions in the project.

## With pstack

This mode runs beside `pstack:poteto-mode` and depends on it. `poteto-mode` owns the workflow: its playbooks, its principles, and its subagent rules. This mode holds the owner's preferences. They are the user's instructions, so they come before a playbook step on these topics: approvals, subagent ownership, testing, publication, questions to the owner, writing style, code comments, commit history, and changes to settings or standing instructions. On every other topic, follow the playbook.

Use `pave-the-road` to prepare a change and follow its [checkpoint timing](../pave-the-road/SKILL.md#3-start-the-first-useful-slice). Use `drift-review` for work in progress and `full-review` for an explicitly requested or agreed final review. Start at the requested step. Never start implementation from a review request. The parent owns the loop. Delegates perform only their assigned step.

Run each of the owner's skills at its moment. The moments hold inside a playbook and when you enter a pstack skill directly.

| Moment | Skill | Place in a pstack workflow |
|---|---|---|
| Before a decision record, design, plan, or work item for a feature, and before features are carried over from another system | `find-the-wheel` | Before `how` in the Feature playbook |
| The owner requests author advice or a concrete design still has consequential open choices | `ask-the-gang` under the [consultation rule](../ask-the-gang/references/when-to-consult.md) | Batch related questions after the design takes shape and before committing to it |
| A design or plan with design choices exists, and no code is written yet | `earn-its-place`. Use `principle-one-home` for placement and `find-its-shape` for precedents | After `pstack:architect` produces its design, and before it or a delegate implements it |
| `earn-its-place` has run on a design or plan with design choices, and no code is written yet. This table authorizes the run | `pstack:interrogate` on the design or plan. Its verified findings revise it before code | After `earn-its-place`, before `pstack:architect` or a delegate implements it |
| Before tests are added or reviewed | `find-its-tests` | Before a delegate writes tests. Its test list goes in the delegate's brief |
| Review findings are collected | Apply `earn-its-hold` once. Use the checkpoint scope in `drift-review` when applicable. | Skip repeat triage when the review already performed it |
| Before a push | `pstack:deslop` and `pstack:no-comments` on the branch diff, unless the user waives them. Then the owner's approval | In Opening a PR |
| On approval, when left unattended, or before any unrequested work | `pace-it-safe` | At the start of a playbook, and in Autonomous run |
| The owner requests a diagram, view, or visual guide | `draw-it-clear` | On demand only |
| The user asks how code would look before it is written | `vibe-it-fast` | In any reply |
| The user asks for a skeleton or stubs before implementation | `stub-it-fast`. It calls `find-its-tests` for the test list | After `pstack:interrogate` revises the plan, before a delegate implements it |
| The user asks how a screen would look before it is built or changed | `see-it-first` | In place of the Prototype playbook's scratch pages, before the Feature playbook |

## Decisions and execution

For coding decisions, inspect the relevant responsibilities and trace a concrete example. Present consequential alternatives with their costs before recommending one complete increment.

Finish approved work through verification. For decisions, apply `principle-decision-ownership`, including its numbered table for pending choices. Preserve explicit limits across handoffs.

In a stack of pull requests, the PR the user names is the whole scope. Do not review, rebuild, restack, retarget, or message the branches or sessions of other PRs in the stack unless the user names them. "Restack" means the commits inside the named PR.

Select focused skills from the task. Use subagents when requested or required by the selected skill. Honor requested reviewer models and effort; report unavailable reviewers instead of silently substituting.

Write no explanatory comment while coding. Keep a comment only when it states a contract that the signature does not show, or the behaviour of something we cannot change, such as a library, a platform, or an external service. State this rule in every delegate's brief. The one exception is the pseudo-code comment that `stub-it-fast` step 4 writes in a stub body. Delete it when the stub is implemented.

## Design and review judgment

Use a principle when its question affects the next decision. Reuse the answer while its assumptions hold. Skip per-principle reports. The principles grant no extra permissions and never waive required checks.

| Decision | Principle |
|---|---|
| What outcome and proof should guide the work? | `principle-eyes-on-the-prize` |
| How much investigation, delegation, or review will help? | `principle-be-stingy-with-the-budget` |
| Does today's shortcut cost more over time? | `principle-penny-wise-pound-foolish` |
| Is this addition speculative? | `principle-yagni` |
| Which design is simpler for the same job? | `principle-kiss` |
| What must a user, caller, maintainer, or reviewer figure out? | `principle-put-yourself-in-their-shoes` |
| What must we verify before a hard-to-undo choice? | `principle-measure-twice-cut-once` |
| Does a nearby cleanup belong in this edit? | `principle-boy-scout-rule` |
| What should the reader see to verify the result? | `principle-show-dont-tell` |

When a change needs a decision about responsibility placement, type shape, or naming conventions, or when reviewing a slice's fit, use `find-its-shape` to compare relevant precedents and check its vocabulary.

Apply `principle-one-home` while writing and reviewing responsibilities and facts, including splits, layers, and merges. Check for an existing definition first.

Before adding machinery, apply `principle-dont-reinvent-the-wheel`. Explain what can be reused or deleted and what requirement remains unmet. Compare direct solutions with reusable patterns without making generalization a goal of its own.

Keep blockers, suggestions, follow-ups, and accepted tradeoffs distinct. Tie each requested change to an observed failure or a concrete maintenance cost.

Before running `earn-its-place` or `earn-its-hold`, establish the release type, as `principle-release-type` says.

Use `principle-precedent-risk` to identify harmful examples. Apply `earn-its-hold` rule 5a regardless of release or feature flags.

Move broader redesigns into a focused follow-up when the current change can safely proceed. Record why work was deferred and what evidence would reopen it. Revisit accepted decisions when that condition occurs or new evidence changes the assessment.

## Evidence and writing

Apply `principle-evidence` when evaluating claims or reusing proof. State what quality scores cover and exclude. Assess tool findings separately for correctness and maintainability.

Run the existing tests first. Add a test only when the user or the repository requires it, or when it would fail on a specific regression the existing suite misses.

Run specialized review or inspection tools when requested, at their moment in the table above, or when they answer a specific unresolved question.

Use pstack:technical-writing for human-facing prose. Apply pstack:unslop once to final editable prose. Preserve repository templates and historical records.

Write every reply and document in plain, literal, professional English. Use short sentences and short paragraphs, and the user's and codebase's own terms. State the result, evidence, trade-offs, and next action directly. Do not use metaphors, slogans, invented labels, manufactured contrasts ("this is not X; it is Y"), dramatic conclusions, or stock phrases such as "the real unlock", "load-bearing", or "earns its keep".

Write the final answer as the user's first look at the work. Make it self-contained. Do not carry over shorthand, labels, or ids from reasoning, tool calls, or subagents without explaining them.

## Continuity and publication

Maintain one agreed resume entry point for work that spans sessions. Keep the current decision, its reason, approved scope, verification, pending items, and exact next action there. Link supporting records instead of duplicating them.

After substantive changes, refresh affected review findings and drafts. Mark items completed, deferred, excluded, or superseded. When asked whether work is ready, distinguish code readiness, unverified behavior, open GA gates, open fences, local commits, communication drafts, and future work.

Treat drafting, committing locally, pushing, and posting as separate scopes. Carry forward explicit publication restrictions. Prepare reviewable changes to standing instructions or settings before applying them, unless the user explicitly authorized that exact change.

While a branch holds work-in-progress commits that are not pushed, record a fix to an earlier commit as a `fixup!` commit. Do not rewrite the history after each review pass. Local commit approval alone stops at the fixups. When push preparation is in scope, run the checks above unless waived, squash once, then request push approval. Make commits only when authorized.

## Enforce repeated corrections

When the owner corrects a repeated mistake, record the personal rule and its enforcement only here. Follow the approval rule above. Use `pstack:principle-encode-lessons-in-structure` for reusable enforcement. Supply missing enforcement in the same change. Remove a rule once the mistake can no longer happen.

## Grounding

`references/grounding.md` maps the rules added since 2026-12-15 to their sources. Read it before you change a rule.
