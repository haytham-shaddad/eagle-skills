---
name: full-review
description: "Review correctness, repository standards, requirements, code structure, and reproducible failures on a pull request, branch, or commit range. Use when asked for a full review, all reviews, or every review lane. Works on Claude Code and Codex."
---

# Full review

Review one pinned change. Leave the user's checkout untouched. Do not fix code, stage, commit, post comments, or vote.

Run two independent passes in parallel by default. Each configured app performs all five static reviews in one read-only call. Run `pstack:interrogate` separately and unchanged. Honor subsets and exclusions. Skip any pass with no selected reviews.

## 1. Pin the scope and check access

1. Record the target branch and target and head SHAs. For PRs, including merged PRs, use the reviewed iteration's target and source. For branches use target and tip. Diff their merge base to head. For `A..B`, diff A to B. Record Preview or GA per `earn-its-hold`. Default to GA.
2. Create a clean detached checkout at the pinned head. Exclude working changes. Keep reports and receipts in the repository's temporary agent folder or host scratch space outside the worktrees.
3. Read pstack's `poteto-mode/references/provider-dispatch.md`. Resolve the `interrogate reviewers` panel with pstack's defaults and host aliases. Announce selected calls and check their routes, permissions, and any required adversary worktree access before dispatch. If blocked, name the affected calls and remedies. Stop and ask whether to proceed without them. Never substitute providers or weaken isolation.

## 2. Dispatch selected passes from the parent

### Static reviews

Follow `provider-dispatch.md` in `read-only` mode. Use the first descriptor per configured Claude or Codex app unless explicitly overridden. Preserve model and effort, list excluded entries, and flag an empty selection. Dispatch apps in parallel with distinct reports and receipts. Give each the same pinned scope, intent, evidence, and selected instructions. Include the selected structural skill text for external reviewers. No nested dispatch.

Require a separate section per selected review with findings, an explicit clean result, or a coverage gap.

- **General code review.** Review the supplied diff for bugs and regressions.
- **Standards.** Check changed lines and callers against applicable guides and linked rules at the reviewed revision. Cite rule, path, line, and effect. List sources and gaps. Treat preferences as suggestions. Avoid duplicating verified analyzer results. Configuration alone proves no run.
- **Requirements.** The parent supplies the spec, linked work items, decisions, revisions, and proof through the repository's tracker workflow. For branches or ranges follow commit references or repository specs. Each app checks the agreed slice for missing, partial, incorrect, or extra behavior. Flag conflicts. For each criterion give its item-qualified ID or source line, implementation location or search scope, observed result, Pass/Fail/Unverified, and proof or next check. Require matching head evidence. Report inaccessible sources. Skip with reason if no spec exists.
- **Structural review.** Apply both `code-review-tools:thermo-nuclear-code-review` and `pstack:thermo-nuclear-code-quality-review` unless narrowed. Report each separately with changed lines, maintenance cost, and proposed simplification.

### Adversarial review

Invoke `pstack:interrogate` once on the pinned range from the clean checkout. Leave its panel, worktrees, brief, verification, and dropout rules intact. Save its report as `interrogate.md`. Keep static findings outside its executable-proof filter.

## 3. Optional Claude security review

Offer this when authentication, authorization, tenant isolation, secrets, or cryptography change. Run only on request alongside the selected passes from the clean checkout. In Git Bash set `MSYS_NO_PATHCONV=1`.

`claude -p "/security-review Review only git diff <base SHA> HEAD" --permission-mode plan --allowedTools "Read,Grep,Glob,Bash(git diff:*),Bash(git log:*),Bash(git show:*),Bash(git status:*)"`

Save `security-review.md` or record the failure.

## 4. Triage and report

Account for every selected call and section. A dropout affects only that call. Preserve completed results from the same app. Run `earn-its-hold` once on static findings, verified interrogate findings, and any security results. Retain all contributing apps and reviews when merging duplicates.

Report scope, coverage by app and review with counts, gaps and report paths, ledger, and verdict. Put dropouts and unverified criteria beside the verdict. If no adversary completed, including when interrogate was omitted, replace the merge verdict with "Incomplete: no adversarial lane ran".

## 5. Clean up

On every exit remove only remaining worktrees created for this run with `git worktree remove <path>`. Preserve reports and receipts. Disclose cleanup failures.

## Grounding

`references/grounding.md` maps the rules added since 2026-12-15 to their sources. Read it before you change a rule.
