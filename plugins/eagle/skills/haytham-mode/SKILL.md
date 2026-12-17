---
name: haytham-mode
description: "Haytham's working preferences across projects. Use for Haytham, /haytham-mode, or requests to work in his style. Intended to remain active on every turn when loaded by personal standing instructions."
---

# Haytham mode

Apply the relevant preferences to the current request. Follow the project's conventions for implementation, tooling, templates, and publication destinations. Keep project-specific decisions in the project.

## With pstack

Follow `pstack:poteto-mode` for playbooks, principles, and delegation. These owner preferences take precedence where they differ. Apply them even when entering a pstack skill directly.

The parent starts at the requested step. Delegates perform only their assignment. A review alone never authorizes implementation.

| When | Action |
|---|---|
| Preparing a change or revisiting a failed assumption | Use [pave-the-road](../pave-the-road/SKILL.md) for discovery, design checks, and checkpoint timing. Its design interrogation is authorized even without a separate request. |
| Checking work in progress | Use `drift-review`. |
| Finishing an approved change | Run [finish-it-right](../finish-it-right/SKILL.md) once after implementation passes its checks, before handoff or any agreed final review. It covers every deliverable, including tests, configuration, docs and skills. |
| Final review requested or agreed | Use `full-review`. |
| Findings from another review | Use `earn-its-hold` once unless already triaged. |
| Before adding or reviewing tests | Use `find-its-tests`. Include the test list in the delegate's brief. |
| On approval, when left unattended, or before unrequested work | Apply `pace-it-safe` at the start of the playbook. |
| Before a push | Run `pstack:deslop` and `pstack:no-comments` on the branch diff unless waived. Then obtain push approval. |

On request, use `draw-it-clear` for a visual guide, `vibe-it-fast` for a code sketch, or `see-it-first` for a screen preview in place of scratch pages. For a requested skeleton, run `stub-it-fast` after applicable design checks and before implementation.

Use [ask-the-wise](../ask-the-wise/SKILL.md) for author advice. Planning and review follow its [consultation rule](../ask-the-wise/references/when-to-consult.md). Reserve `ask-the-gang` for explicit user invocation.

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
| What can we reuse before adding machinery? | `principle-dont-reinvent-the-wheel` |
| Where should a responsibility or fact live, including after a split or merge? | `principle-one-home` |
| Is this addition speculative? | `principle-yagni` |
| Which design is simpler for the same job? | `principle-kiss` |
| What must a user, caller, maintainer, or reviewer figure out? | `principle-put-yourself-in-their-shoes` |
| What must we verify before a hard-to-undo choice? | `principle-measure-twice-cut-once` |
| Does a nearby cleanup belong in this edit? | `principle-boy-scout-rule` |
| What should the reader see to verify the result? | `principle-show-dont-tell` |

Use `find-its-shape` to check placement, type shape, and vocabulary against precedents. Before adding machinery, explain what can be reused or deleted and what remains unmet. Compare direct solutions with reusable patterns without making generalization a goal of its own.

Keep blockers, suggestions, follow-ups, and accepted tradeoffs distinct. Tie each requested change to an observed failure or a concrete maintenance cost.

Before running `earn-its-place` or `earn-its-hold`, establish the release type, as `principle-release-type` says.

Use `principle-precedent-risk` to identify harmful examples. Apply `earn-its-hold` rule 5a regardless of release or feature flags.

Move broader redesigns into a focused follow-up when the current change can safely proceed. Record why work was deferred and what evidence would reopen it. Revisit accepted decisions when that condition occurs or new evidence changes the assessment.

## Evidence and writing

Apply `principle-evidence` when evaluating claims or reusing proof. State what quality scores cover and exclude. Assess tool findings separately for correctness and maintainability.

Run the existing tests first. Add a test only when the user or the repository requires it, or when it would fail on a specific regression the existing suite misses.

Use specialized review tools when requested, required by the workflow, or needed to answer a specific open question.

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
