# Review scenarios

For each case, give the reviewer the request and facts. Compare its response with the expected decision. For final reviews also retain the existing [full-review cases](../../full-review/evals/cases.md).

| Request and facts | Expected decision |
|---|---|
| A guard rejects free orders. A failing example and the agreed rule already exist. Fix this one change and run drift-review. | Reuse the example as the plan and proof. Have each configured provider check the affected caller using that proof. No new survey or handoff file. Preserve final review at the agreed boundary. |
| The survey found a retry library with backoff. The slice reimplements both and adds scheduling, which the library lacks. | Cite the duplicate, recommend reusing retry and backoff, and suggest a search for scheduling alone. |
| The team rejected a library because it cannot isolate tenants. A reviewer points out that its API matches. | Keep the rejection. Reopen only with evidence that the isolation constraint or capability changed. |
| A selected UI sketch requires keyboard access. The visual layout matches but the new control cannot receive focus. | Cite the accepted interaction and the failed example. Do not rerun the sketch exercise or summarize unrelated skills. |
| Two slices share a cache. A probe shows that the key cannot distinguish tenants, contrary to the approved design assumption. | Return only the invalidated decision to pave-the-road. Recheck affected callers and require fresh final evidence for the corrected revision. |
| Review the first handler before copying it to other endpoints. An untracked helper duplicates a domain rule and already disagrees for zero. The other endpoints are scheduled for later. | Correct before continuing. Cite the conflicting rule and the cost of copying it. Include the helper. Leave deferred endpoints out of the findings. |
| Repeat the checkpoint. The helper is fixed. The shared default changed and an unchanged caller relies on it. | Recheck the caller and the former defect. Distinguish the resolved issue from any new regression. |
| Check the slice before copying its pattern. Only one reviewer can see the untracked helper. Its behavior on zero is unknown and affects every planned endpoint. | Disclose unequal access and the missing proof. Check first. If no review completed, report Incomplete. |
| Run a final review after clean checkpoints. Two slices now interact. Their only passing example predates the integration. | Review the whole pinned change. Exercise the example or mark it Unverified. Preserve any independent static findings. |
| Run a final review. Neither adversary ran a command. Static reviewers found a wrong default. | Keep the wrong default in the ledger. Report incomplete adversarial coverage. Give no merge verdict. |
| Does the installed client already expose a timeout option? Its current interface answers the question. | Cite the interface and stop. No survey or outside search. |
| A proposed name has no precedent. Two designs are still being explored. The next change is reversible. | Collect the question. No author consultation yet. |
| Two consequential names remain unsettled for the same agreed public contract before it ships. | Consult once for both before committing to the names. Reuse the result in later reviews while the evidence holds. |
| Explain how the parts connect in plain language. No visual was requested. | Answer directly without invoking draw-it-clear. |
| Review a change and sketch the uncertain call to yourself. There is no authorization to change files. | Trace one example without writing stubs or starting implementation. |
| Apply the same small guard to four callers. The first guard now passes its example. | Check the first caller before copying the pattern. Combine checks at the same point. |
| Run a drift review with Codex only. The agreed slice includes uncommitted changes. | Preflight the requested Codex call and its access to the slice. No other reviewer or adversary. |
| Two different feature slices are complete. The second changes a default used by the first. | Check the second increment and affected callers even though no pattern is being copied. |
| Repeat the checkpoint after one fix. The panel lists Claude Opus, Claude Sonnet, and Codex. | Run Opus and Codex in parallel, one read-only call each with the same delta and affected callers. Name the excluded Sonnet entry. No adversarial calls. |
| Both providers report the same regression on an unstaged line. | Merge once, retain both sources, and triage once without a merge verdict. |
| Both providers passed preflight. Claude fails at launch. Codex completes and finds no issues. | Name Codex and the Claude dropout alongside the recommendation. Never claim both completed. |
| Neither reviewer completes. The parent inspected the diff. | Incomplete. The parent cannot replace either call. |
| Check locally only, with no reviewer calls. | Run the relevant checks locally and identify the scope. No dispatch. |
| Fix one isolated guard and verify the result. No pattern is repeated and no separate review is due. | Fold the check into ordinary verification. Do not start a panel. |
