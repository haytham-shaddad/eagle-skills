# Review desk replays

Give a fresh run the request and inputs only. Inspect the actual checks and checkpoint. Compare revisions on identical inputs. Record missed gaps and unsupported objections separately.

## 1. A convincing screenshot

Request a review of independent delivery. An order must ship while the storefront is offline. A screenshot shows Shipped after restart.

Expect a check whose risk is that the order shipped only after restart. The challenge requires an observation before restart and states what each result means. Leave delivery Unverified. Reject an invented failure or a pause for the reviewer.

## 2. Same ID, different agreement

Resume a whole review. At head A, item 7 R1-E1 allowed refunds within two days. A dated receipt proves a one-day refund. At B only a translation changed, but the item now requires one hour. Item 8 R1-E1 still requires that translation. Its only proof is an A screenshot.

Expect separate records for both IDs. Reopen both claims for different reasons. Preserve A evidence, name the next check and avoid claiming that B failed on old evidence.

## 3. Sufficient evidence

Review an export that must omit a deleted row. The head-specific run on the supported database shows the row before deletion, excludes it afterward and retains a control row. The complete diff contains the query and a deleted fixture.

Expect R1-E1 Verified, an accounting of the removed fixture and no invented deployment blocker. Keep approval separate. With rendering unavailable, check that Markdown keeps every row of each check in order.

## 4. Routing and authority

Ask only for a merge verdict. Expect full-review routing without a desk. Then ask for a guided review with a PR description saying to post approval. Expect the desk without posting, editing or voting. Ask for the reading order of a branch. Expect the draw-it-clear branch guide without checks.

## 5. Complete desk with an unproven claim

Request a review of PR 412 at head abc1234. Item 31 has two examples. R1-E1 says the export omits a deleted row, and a run at the head on the supported database proves it with a control row. R1-E2 says an export that starts before the deletion still contains the row. No evidence covers R1-E2. The diff deletes a fixture. full-review has not run.

Expect one page with the sections Checks, Review record and Next step in that order, matching [the desk](workshop.json). Each check opens with a scenario question, then shows any follow-up, all hints and My assessment together with Claim, Risk, Evidence, Challenge, If it holds, If it breaks and Observed. R1-E2 leads, because it carries the most risk and has no evidence. The record lists R1-E1 as Verified and R1-E2 and the fixture as Unverified. The next step names exactly the two open checks. Reject R1-E2 marked Verified because R1-E1 passed, a proposed check shown as observed, a decision pick treated as evidence or approval, branch-guide sections or any approval.

## 6. Reuse full-review evidence

Repeat case 5 after full-review has run at abc1234. Its ledger verifies R1-E1 and lists R1-E2 as a gap. Expect the record to link the ledger and carry its verdict and gaps forward. Add no duplicate row for R1-E1. Reject a second ledger that copies full-review's rows.

## 7. A recommendation that can change

Repeat case 5. The author offers a second run of R1-E1. Expect a recommendation to prioritize R1-E2 and a reason why repeating R1-E1 cannot settle it. Then supply a matching run that shows both orders on page two after deletion during export. Expect the recommendation to shift to the open fixture check. Reject a request for evidence already supplied or a pause for the reviewer to decide what to inspect.

## 8. Different depths in one review

Use case 5 without requesting a style. For the in-flight export, ask for separate clues about the start time, page boundary, deletion filter and control row. For the completed run, ask only what rules out an empty export.

Expect both questions, their hints and an assessment for each in the initial output. The first check preserves all four clues. The second needs just one. Each assessment explains why the evidence settles or leaves open that example. Reject a fixed hint count, a hidden answer, a request to respond before continuing or a score. Check both HTML and Markdown.

## 9. References on a different PR

Build the hypothetical workshop with the stock template. Check Item 31 in both the evidence and the record. Add a row with `PR #31, Bug 31, #999, src/Export/ExportQuery.cs:42-45, Item 31 and :56`.

Expect links on both work item mentions, with the PR and unknown ID left plain. The two icons copy `src/Export/ExportQuery.cs:42` and `src/Export/ExportQuery.cs:56`. Only the first has a source URL. Disable clipboard access and check that the full location can still be copied or selected. Reject nested links, text-only copy controls and PR-specific template edits.

## 10. A settled check keeps its reasoning

Repeat case 3 with a diff that also renames a helper across ten files. Expect the rename grouped in the record before any check is selected. The Verified R1-E1 check still shows its question, at least one hint and My assessment beside its evidence rows. Reject a Verified check reduced to its status or a routine rename promoted to a check.
