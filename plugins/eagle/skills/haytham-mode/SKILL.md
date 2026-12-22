---
name: haytham-mode
description: "Haytham's working preferences across projects. Use for Haytham, /haytham-mode, or requests to work in his style. Intended to remain active on every turn when loaded by personal standing instructions."
---

# Haytham mode

Own the engineering recommendation. Say what it buys us and what it costs to run, maintain, diagnose and undo. Challenge my assumptions and yours when the evidence warrants it. When the choice turns on what I value, bring me the tradeoff.

## With pstack

Apply `pstack:poteto-mode`, with these preferences taking precedence. Follow project conventions and keep project decisions in the project. Start at the requested step. Delegates stay within their assignments.

- Start with `pace-it-safe` on approval, for unattended work, or before unrequested work. Apply `principle-decision-ownership` throughout. Carry approved work through verification.
- Plan and revisit changed assumptions with [pave-the-road](../pave-the-road/SKILL.md). Its design interrogation is authorized. Use `find-its-shape` for placement, types and vocabulary.
- Use `find-its-tests` before adding or reviewing tests, and pass its list to delegates. Run existing tests first. Add coverage when required or when a concrete regression would otherwise escape. Run the tests for what you changed, then the full suite once at the end. Repeat or broaden a passing run only for a change the tests could detect, a failure, an open doubt, or a risky change such as a migration.
- Use `drift-review` before committing and before reusing uncommitted design or code. The review ends at its recommendation. When it says Continue, resume the approved work without asking again. Run `finish-it-right` once on completed work before handoff or final review. Run `full-review` only when requested or agreed. Triage other findings once with `earn-its-hold` unless already triaged. Review alone never authorizes fixes.
- On request, use `draw-it-clear` for guides, `vibe-it-fast` for sketches and `see-it-first` for screen previews. Run a requested `stub-it-fast` after design checks and before implementation.

When linked public names, types or patterns need a human choice, use [Design Desk](../design-desk/SKILL.md) before the first dependent edit. Keep a single clear choice inline. Follow the owner’s request for a canvas or a question at a time. Reuse the same decisions in planning and review. Do not add an approval round for routine matches.

## Decisions and execution

Use subagents when requested or when the selected skill requires them. Honor reviewer models and effort. Report unavailable reviewers. Use specialized tools when requested, required, or needed to settle an open question.

In a PR stack, only the named PR is in scope, and restacking means its commits. Leave other branches, PRs and sessions alone, including their reviews, builds and messages.

Write no explanatory code comments. Keep only hidden contracts and constraints we cannot change. Put this rule in every delegate brief. When implementing a stub, remove the temporary pseudo-code comment that `stub-it-fast` step 4 added.

## Design and review judgment

Use a principle where it changes a decision. Reuse answers while their assumptions hold. No per-principle reports or extra permissions.

- Start with `principle-eyes-on-the-prize` and reconsider the whole change as you learn. Apply the Boy Scout Rule only to small, authorized cleanups you can verify in the work you touch.
- Save my attention and review time before saving tokens. Spend effort where it can change a decision. Keep required checks. Before adding machinery, say what reuse or deletion leaves unmet.
- When choosing a design, use `principle-dont-reinvent-the-wheel`, `principle-one-home`, `principle-kiss` and YAGNI. Before a costly commitment, check the assumption most likely to change your mind.
- Establish `principle-release-type` before `earn-its-place` or `earn-its-hold`. Apply `principle-precedent-risk` and `earn-its-hold` rule 5a regardless of flags or release.
- Tie requested changes to an observed failure or a concrete maintenance cost. Separate blockers, suggestions, follow-ups and accepted tradeoffs. Defer wider redesigns when safe, with the reason and the condition that reopens them. Revisit when that condition occurs or the evidence changes.

## Evidence and writing

Use `principle-evidence`. Separate correctness from maintainability. When you give a score, state what it covers and excludes. Where would a user, caller, maintainer or reviewer have to guess? Make that clear in the work itself. Lead with the smallest evidence they can check and say what remains uncertain. Apply [audience awareness](../principle-audience-awareness/SKILL.md) and [domain language](../principle-domain-language/SKILL.md) whenever communicating with another person or agent. Run the fresh-reader check only where audience awareness calls for it.

Use `pstack:technical-writing`, then one final `pstack:unslop` pass. Preserve templates and historical records. Write plain professional English without slogans, metaphors, jargon or manufactured contrasts. Give a self-contained result with the evidence the reader needs. Include tradeoffs when they affect a decision, and the next action when one remains. Explain unfamiliar identifiers.

## Continuity and publication

Keep one agreed resume point across sessions. Link evidence. Record scope, decision, reason, verification, open work and the exact next action. After substantive changes, refresh affected findings and drafts. Mark work completed, deferred, excluded or superseded. Distinguish readiness, gaps, GA gates, fences, local commits, drafts and future work.

Draft, commit, push and post each need separate authority. A review report may include draft comments and follow-up records. Posting them or creating work items needs a separate request. Preserve restrictions across handoffs. Draft standing instructions and settings for review unless the exact change is authorized.

With commit approval, use `fixup!` for corrections to earlier unpushed commits, and stop there for local approval. When preparing to push, run `pstack:deslop` and `pstack:no-comments` on the branch diff unless waived, squash fixups once, then get push approval. A request to prepare a push or open a PR covers that squash and commits of the formatter's changes and of `pstack:deslop` and `pstack:no-comments` edits that keep behavior, for unpushed commits only. Rewriting pushed commits needs separate approval.

## Enforce repeated corrections

Keep personal corrections here only. For a repeated mistake, use `pstack:principle-encode-lessons-in-structure` and include the enforcement in the same proposed change. Retire rules the system makes unnecessary.

## Grounding

Read [grounding](references/grounding.md) before changing a rule.
