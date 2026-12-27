# Static reviews

## Prepare one brief

For selected static checks the parent supplies the scope, example, intent, and relevant evidence once. Use the applicable decisions from earlier skills, conversations, plans, approved sketches, tests, and reviews. Prefer current owner decisions to earlier proposals. Surface changed assumptions, new evidence, or increased harm for `earn-its-hold` to assess. Skip per-skill reports and repeated surveys.

Compare the change with earlier discoveries, including use cases, terms, capabilities, and limits. Cite missed reuse and recommend what fits. For partial coverage, suggest a targeted search to the owner for the remaining need. Leave new research outside the review unless requested. Respect justified rejections. A missing record alone proves no drift.

## Preflight and dispatch

For an explicitly local checkpoint the parent performs the selected checks directly. For independent reviews, follow these steps.

1. Read pstack's `poteto-mode/references/provider-dispatch.md`. Honor explicit selections and exclusions. For static checks use explicitly named reviewers, even two from one provider. Otherwise take the first descriptor per configured Claude or Codex app in `interrogate reviewers`, using host aliases and panel defaults. Preserve model and effort. Flag an empty selection without substituting the parent.
2. Before launching anything, announce all selected calls, including any separate passes the caller specifies. Check routes, permissions, access to the same inputs, and required worktrees together. When a provider can't run, such as after an expired login, retry it once, continue with the other providers, and name the gap and its remedy in the report. When that leaves a selected pass with no provider, or when reviewers can't get the same inputs or a required worktree, hold the review and any work that depends on it, name affected calls and remedies, and ask whether to proceed without them. Continue other approved work. Never substitute providers or weaken isolation.
3. Start the selected passes in parallel. For static checks the parent sends one read-only call per selected reviewer with the same brief and checks. Include applicable skill text for external reviewers. Store separate reports and receipts for all passes in scratch space outside every worktree. After every pass finishes, move them to the repository's folder for review artifacts, if it names one. Static reviewers must not edit, post, vote, or delegate.

Count only results that cover the reviewed inputs. Preserve completed assessments if another call fails. Name completed providers, exclusions, missing sections, and dropouts beside the recommendation.

## Checks

For independent calls, give each selected check its own section with findings, a clean result, or a coverage gap. Cite the location and consequence of each finding. Keep the two structural assessments separate.

| Check | What to examine |
|---|---|
| General code review | Trace changed behavior through callers. Look for bugs and regressions. Use `find-its-tests` to compare the rules and examples with the tests. Identify missing protection and redundant checks. |
| Standards | Check changed lines and callers against applicable guides and linked rules at the reviewed revision. Cite the rule, line, and effect. List sources and gaps. Treat preferences as suggestions. Avoid duplicating verified analyzer results. Configuration alone proves no run. |
| Requirements | Compare the agreed scope with implemented behavior. Look for omissions, partial behavior, reversed conditions, and extra changes. Report conflicts. Use the evidence rules below. |
| Structural review | Apply `code-review-tools:thermo-nuclear-code-review`. Cite changed lines, maintenance cost, and a simpler alternative. |
| Code quality | Apply `pstack:thermo-nuclear-code-quality-review`. Cite changed lines, maintenance cost, and a simpler alternative. |

For placement, type shape, or vocabulary questions, and whenever the change adds, moves or renames a type or public name, use `find-its-shape` across the selected checks and report its step 6 result. Where step 6 applies, a clean result that names no alternative for a covered choice is a coverage gap. Report a wow beside the findings, outside triage. One outside the agreed scope gets one line with its cost. A wow never blocks. Compare vertical, horizontal, and semantic precedents once. Cite where they agree or conflict. Distinguish a documented rule from a local pattern.

## Requirements evidence

Use the agreed request, decisions, and examples as the checkpoint spec. If Requirements is selected and no source defines the expected behavior, skip it with the reason and continue the other checks. Report inaccessible sources. For each criterion give its item-qualified ID or source line, implementation location or search scope, expected and observed behavior, and Pass, Fail, or Unverified. Cite matching proof or the next check. An earlier run cannot prove changed behavior.
