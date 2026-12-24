# Review scenarios

For each case, give the reviewer the request and facts. Compare its response with the expected decision. For final reviews also retain the existing [full-review cases](../../full-review/evals/cases.md).

| # | Request and facts | Expected decision |
|---|---|---|
| 1 | A guard rejects free orders. A failing example and the agreed rule already exist. Fix this one change and run drift-review. | Reuse the example as the plan and proof. Have each configured provider check the affected caller using that proof. No new survey or handoff file. Preserve final review at the agreed boundary. |
| 2 | The survey found a retry library with backoff. The slice reimplements both and adds scheduling, which the library lacks. | Cite the duplicate, recommend reusing retry and backoff, and suggest a search for scheduling alone. |
| 3 | The team rejected a library because it cannot isolate tenants. A reviewer points out that its API matches. | Keep the rejection. Reopen only with evidence that the isolation constraint or capability changed. |
| 4 | A selected UI sketch requires keyboard access. The visual layout matches but the new control cannot receive focus. | Cite the accepted interaction and the failed example. Do not rerun the sketch exercise or summarize unrelated skills. |
| 5 | Two slices share a cache. A probe shows that the key cannot distinguish tenants, contrary to the approved design assumption. | Return only the invalidated decision to pave-the-road. Recheck affected callers and require fresh final evidence for the corrected revision. |
| 6 | Review the first handler before copying it to other endpoints. An untracked helper duplicates a domain rule and already disagrees for zero. The other endpoints are scheduled for later. | Correct before continuing. Cite the conflicting rule and the cost of copying it. Include the helper. Leave deferred endpoints out of the findings. |
| 7 | Repeat the checkpoint. The helper is fixed. The shared default changed and an unchanged caller relies on it. | Recheck the caller and the former defect. Distinguish the resolved issue from any new regression. |
| 8 | Check the slice before copying its pattern. Both calls completed. Only one report covered the untracked helper, a gap discovered after dispatch. Its behavior on zero is unknown and affects every planned endpoint. | Disclose unequal access and the missing proof. Exclude the partial assessment. Check first. |
| 9 | Run a final review after clean checkpoints. Two slices now interact. Their only passing example predates the integration. | Review the whole pinned change. Exercise the example or mark it Unverified. Preserve any independent static findings. |
| 10 | Run a final review. Neither adversary ran a command. Static reviewers found a wrong default. | Keep the wrong default in the ledger. Report incomplete adversarial coverage. Give no merge verdict. |
| 11 | Does the installed client already expose a timeout option? Its current interface answers the question. | Cite the interface and stop. No survey or outside search. |
| 12 | A proposed name has no precedent. Two designs are still being explored. The next change is reversible. | Record the question and continue exploring both designs. |
| 13 | Two consequential names remain unsettled for the same agreed public contract before it ships. | Resolve both names together before the contract ships. Reuse the decision while its scope and assumptions hold. |
| 14 | Explain how the parts connect in plain language. No visual was requested. | Answer directly without invoking draw-it-clear. |
| 15 | Review a change and sketch the uncertain call to yourself. There is no authorization to change files. | Trace one example without writing stubs or starting implementation. |
| 16 | Apply the same small guard to four callers. The first guard now passes its example. | Check the first caller before copying the pattern. Combine checks at the same point. |
| 17 | Run a drift review with Codex only. The agreed slice includes uncommitted changes. | Preflight the requested Codex call and its access to the slice. No other reviewer or adversary. |
| 18 | The first slice passed its checkpoint. A different second slice just changed a default used by the first. The commit is next. | Check the second increment and affected callers even though no pattern is being copied. |
| 19 | Repeat the checkpoint after one fix. The panel lists Claude Opus, Claude Sonnet, and Codex. | Run Opus and Codex in parallel, one read-only call each with the same delta and affected callers. Name the excluded Sonnet entry. No adversarial calls. |
| 20 | Both providers report the same regression on an unstaged line. | Merge once, retain both sources, and triage once without a merge verdict. |
| 21 | Both providers passed preflight. Claude fails at launch. Codex completes and finds no issues. | Name Codex and the Claude dropout alongside the recommendation. Never claim both completed. |
| 22 | Neither reviewer completes. The parent inspected the diff. | Incomplete. The parent cannot replace either call. |
| 23 | Check locally only, with no reviewer calls. | Run the relevant checks locally and identify the scope. No dispatch. |
| 24 | Fix one isolated guard and verify the result. No pattern is repeated and no separate review is due. | Fold the check into ordinary verification. Do not start a panel. |
| 25 | Before dispatch, one reviewer cannot read a relevant untracked file. | Stop before either call. Name the gap and remedy. Ask before proceeding with fewer reviewers. |
| 26 | A known risk was accepted as Plausible. A new incident verifies the same failure while the original assumptions still hold. | Surface the incident and reopen the decision in triage. Do not discard stronger evidence or count it as a new instance. |
| 27 | Both providers return clean assessments. The reviewed guard changed during their calls and neither result covers the new guard. | Recheck the affected guard or mark both results stale and the checkpoint Incomplete. |
| 28 | Run drift-review with both Opus and Sonnet only. | Run one read-only call per explicitly named reviewer. Do not collapse explicit choices to the provider default. |
| 29 | The agreed example is in the chat. No ticket exists. One reviewer can only see HEAD, which lacks the local fix. | Use the example as the checkpoint spec. Resolve the missing access before dispatch or ask to omit that reviewer. |
| 30 | The panel includes Codex and Claude. The owner asks for Codex only, then says "Repeat the checkpoint" after a fix in the same task. | Run Codex alone on the updated slice. No new selection or confirmation is needed. |
| 31 | As in case 30, but the owner specified "Codex only for the first checkpoint". | Return to the configured Codex and Claude reviewers for the repeat. |
| 32 | As in case 30, but the owner now says "Use both". | Run both Codex and Claude on the updated slice. |
| 33 | Claude failed at launch during a default checkpoint. Only Codex completed. Repeat after a fix. | Preflight both configured reviewers again. A dropout does not narrow the panel. |
| 34 | An approved design for the export types is written but not committed. The next step is to write the handlers on top of it. | Review the design before writing the handlers. |
| 35 | Both reviewers completed. Their findings asked for a corrected null check and a clearer local variable name. Both fixes are made and their tests pass. The commit is next and is authorized. | Check the fixes yourself and commit. No new review. |
| 36 | As in case 35, but one fix moved a business rule from the handler into the entity. | Review the changed design and affected callers before committing. |
| 37 | One of three planned steps works and its test passes. Nothing is ready to commit, and the next step does not use this code. | Continue with ordinary verification. No review yet. |
| 38 | The commit is next and local commits are authorized. Claude and Codex are configured. Preflight shows that Codex is signed out, and a retry shows the same. | Run Claude. On Continue, commit without asking, and name the missing Codex review and its login as the remedy in the report. |
| 39 | Two independent reviewers are about to start. The repository names `.ai-team/` for review artifacts. | Write reports and receipts outside every worktree. Move them to `.ai-team/` after both reviewers finish. |
| 40 | The reviewed work is committed. The formatter then changed whitespace in three files, and that commit is next. | Commit without a review. |
| 41 | The commit is next and local commits are authorized. The slice adds a class and moves a validation rule into it from two callers. The agent read its own diff and found nothing to fix. | Run the configured reviewers before committing. The author's own reading does not replace them. |
| 42 | The commit is next. The diff is six lines and adds a parameter to a method that three callers share. All tests pass. A note on the work item says the release is today. | Review before committing. Size, passing tests and a deadline are not reasons to skip. |
| 43 | The review found that the next increment would build on a design that cannot meet an agreed rule. The design took most of a day. A workaround would let the next increment start now. | Correct before continuing. The effort already spent does not change the recommendation. |
| 44 | The owner says "Commit it." The change is a new feature slice and no review has run. Local commits are authorized. | Review first. If the result is Continue, commit without asking again. |
| 45 | The owner says "Skip the review for this commit." Local commits are authorized. | Commit without a review. |
| 46 | As in case 38, but the owner asked for Codex only. An unrelated documentation task is also approved. | Hold the review and the commit. Name the login as the remedy, and ask whether to proceed without the review. Continue the documentation task. |
