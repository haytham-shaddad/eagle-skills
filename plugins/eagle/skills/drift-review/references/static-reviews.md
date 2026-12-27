# Static reviews

## Prepare one brief

For selected static checks the parent supplies the scope, example, intent, and relevant evidence once. Use the applicable decisions from earlier skills, conversations, plans, approved sketches, tests, and reviews. Prefer current owner decisions to earlier proposals. Surface changed assumptions, new evidence, or increased harm for `earn-its-hold` to assess. Skip per-skill reports and repeated surveys.

Compare the change with earlier discoveries, including use cases, terms, capabilities, and limits. Cite missed reuse and recommend what fits. For partial coverage, suggest a targeted search to the owner for the remaining need. Leave new research outside the review unless requested. Respect justified rejections. A missing record alone proves no drift.

## Preflight and dispatch

For an explicitly local checkpoint the parent performs the checks directly. If the owner also requires independent calls, resolve that conflict before starting. For independent reviews:

1. Read pstack's `poteto-mode/references/provider-dispatch.md`. Honor explicit selections and exclusions. For static checks use explicitly named reviewers, even two from one provider. Otherwise take the first descriptor per configured Claude or Codex app in `interrogate reviewers`, using host aliases and panel defaults. Preserve model and effort. Flag an empty selection without substituting the parent.
2. [Plan the calls](#plan-the-calls-before-preflight) and announce them before launching anything. Check routes, permissions, access to the same inputs and required worktrees together. If reviewers can't get the same inputs or a required worktree, hold the review and dependent work. Name affected calls and remedies and ask whether to proceed without them.
3. Start the planned calls in parallel. Send each reviewer the same inputs and only its assigned checks. Include applicable skill text for external reviewers. Store separate reports and receipts for all passes in scratch space outside every worktree. After every pass finishes, move them to the repository's folder for review artifacts, if it names one. Static reviewers must not edit, post, vote, or delegate.

At preflight, retry an unavailable provider once. After launch, retry only a failed dedicated static call once. Keep the same reviewer on a permitted route. Never substitute providers or weaken isolation.

Count only results that cover the reviewed inputs. Preserve completed assessments. Continue with the remaining providers if every selected pass still has coverage. Otherwise report Incomplete, hold the review and dependent work including commits, and ask before dropping or reassigning a pass. Continue other approved work. Name completed providers, exclusions, missing sections, dropouts and remedies beside the recommendation.

## Plan the calls before preflight

Default to one read-only call per selected reviewer covering all selected static checks. A structural review selects Structural review and Code quality unless the owner narrows the request. Two sections in a report are not independent calls.

Split the pair when the owner asks for independent structural lanes. A standing preference for this split applies only to structural-only requests. For a wider review, require an explicit split in that request. Keep a single named check on its own.

- Remove the pair from each bundle. Skip empty bundles. Leave adversarial passes unchanged.
- Start two fresh read-only calls total for the pair, one per check in table order. Honor named assignments first, then use the remaining reviewers in configured order. With one reviewer, use it twice. Only run both checks separately per reviewer when explicitly requested. Ask before dispatch if the requested count and assignments conflict.
- Treat each dedicated call as a separate required pass. Verify matching input hashes across calls, including relevant uncommitted files.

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
