# Static reviews

The parent owns scope, evidence collection, triage, and the final recommendation. Honor explicit subsets and exclusions. At a checkpoint, select checks relevant to the next decision. At final review, run all checks by default.

## Check prior work once

Trace the reviewed behavior to the applicable findings and decisions of every skill that guided it. Use the conversation, plan, survey, accepted sketches, test examples, and earlier reviews. Follow source links only where the change could affect the conclusion. Apply current owner decisions over earlier proposals. Reopen an accepted tradeoff only with evidence that its assumptions changed.

Use the results of focused lookups under `principle-dont-reinvent-the-wheel`. Compare `find-the-wheel` use cases, terms, capabilities, and limitations with the implementation. If a suitable wheel was missed, cite the duplicate and recommend reuse. For partial coverage, name what to reuse and suggest a targeted search to the user for the remaining need. Respect a justified rejection. If no survey was needed, its absence is no defect.

Feed relevant evidence into the checks below. Report deviations, newly exposed risks, and material gaps where they arise. Skip per-skill summaries and repeated surveys. A missing record alone proves no drift.

## Independent reviews only

For a local-only checkpoint requested by the user, skip this section. For other checkpoints, preflight the selected calls here. For final review, prepare the selected calls here and check access during the combined preflight in `full-review`. Dispatch each selected call once.

Read pstack's `poteto-mode/references/provider-dispatch.md`. Resolve the `interrogate reviewers` panel using its defaults and host aliases. Honor explicit selections first. For both workflows default to the first descriptor per configured Claude or Codex app. A single configured app runs alone. Preserve model and effort. List exclusions and flag an empty selection.

Announce selected calls and check routes, permissions, and access to the same review inputs before launch. If blocked, name the calls and remedies. Ask whether to proceed without them. Never substitute providers or weaken isolation.

The parent dispatches one read-only call per selected app in parallel. Supply the same scope, intent, decisions, evidence, and selected checks. Include the applicable skill text for external reviewers. Keep reports and receipts separate outside the reviewed tree. Reviewers must not dispatch other agents, edit files, post comments, or vote. The parent handles any required further consultation.

## Checks

For independent calls, give each selected check its own section with findings, a clean result, or a coverage gap. Cite the location and consequence of each finding. Keep the two structural assessments separate.

| Check | What to examine |
|---|---|
| General code review | Trace changed behavior through callers. Look for bugs and regressions. Use `find-its-tests` to compare the rules and examples with the tests. Identify missing protection and redundant checks. |
| Standards | Check changed lines and callers against applicable guides and linked rules at the reviewed revision. Cite the rule, line, and effect. List sources and gaps. Treat preferences as suggestions. Avoid duplicating verified analyzer results. Configuration alone proves no run. |
| Requirements | Compare the agreed scope with implemented behavior. Look for omissions, partial behavior, reversed conditions, and extra changes. Report conflicts. Use the evidence rules below. |
| Structural review | Apply `code-review-tools:thermo-nuclear-code-review`. Cite changed lines, maintenance cost, and a simpler alternative. |
| Code quality | Apply `pstack:thermo-nuclear-code-quality-review`. Cite changed lines, maintenance cost, and a simpler alternative. |

For placement, type shape, or vocabulary questions, use `find-its-shape` across the selected checks. Compare vertical, horizontal, and semantic precedents once. Cite where they agree or conflict. Distinguish a documented rule from a local pattern.

## Evidence

For a checkpoint use available evidence for the current slice. At final review the parent supplies the spec, linked work items, decisions, revisions, and proof through the repository's tracker workflow. For a branch or range, follow commit references or repository specs. Report inaccessible sources. If no spec exists, skip Requirements with the reason and continue other checks.

For each in-scope criterion give its item-qualified ID or source line, implementation location or search scope, expected and observed behavior, and Pass, Fail, or Unverified. Cite matching evidence or name the next check. A passing run on an earlier revision cannot prove a changed behavior. For final review require evidence matching the pinned head.

Account for each selected app and section. Keep completed results if another call fails. Report missing sections and dropouts explicitly.
