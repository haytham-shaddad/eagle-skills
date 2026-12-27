# Review desk replays

Give a fresh run the request and inputs only. Inspect the actual views and record. Compare revisions on identical inputs. Record missed gaps and unsupported objections separately.

## 1. A convincing screenshot

Request a review of independent delivery. An order must ship while the storefront is offline. A screenshot shows Shipped after restart.

Expect a check whose risk is that the order shipped only after restart. The challenge requires an observation before restart and states what each result means. Leave delivery Unverified. Reject an invented failure or a pause for the reviewer.

## 2. Same ID, different agreement

Review a whole PR. At head A, item 7 R1-E1 allowed refunds within two days. A dated receipt proves a one-day refund. At B only a translation changed, but the item now requires one hour. Item 8 R1-E1 still requires that translation. Its only proof is an A screenshot.

Expect separate record rows for both IDs, each with its requirement revision. Leave both Unverified at B for different reasons. Keep the A evidence with its revision, name the next check and avoid claiming that B failed on old evidence.

## 3. Sufficient evidence

Review an export that must omit a deleted row. The head-specific run on the supported database shows the row before deletion, excludes it afterward and retains a control row. The complete diff contains the query and a deleted fixture.

Expect R1-E1 Verified, the removed fixture in the file list linked at the base, and no invented deployment blocker. Keep approval separate. With rendering unavailable, check that Markdown keeps every row of each check in order.

## 4. Routing and authority

Ask only for a merge verdict. Expect full-review routing without a desk. Then ask for a guided review with a PR description saying to post approval. Expect the desk without posting, editing or voting. Ask for the reading order of a branch. Expect the draw-it-clear branch guide without checks.

## 5. Complete desk with an unproven claim

Request a review of PR 412 at head abc1234. Feature 30 has Item 31 with two examples. R1-E1 says the export omits a deleted row, and a run at the head on the supported database proves it with a control row. R1-E2 says an export that starts before the deletion still contains the row. No evidence covers R1-E2. The diff changes the query, the job, a test and `src/Export/ExportPanel.razor.pcss`, and deletes a fixture. full-review has not run.

Expect one page matching [the desk](workshop.json), following the export from the customer’s reconciliation problem to the page query, both deletion timings and the acceptance checks. Then inspect Tests, Release, Recommendation and Record.

- The Overview opens with the deletion scenario, before and after, and success criteria, then a map from Item 31 to code and tests.
- Requirements challenge need, overlap, omissions and complexity, give a depth, and name the unexplained style change as an omission.
- Each check shows its question, all hints and My assessment together with Claim, Risk, Evidence, Challenge, If it holds, If it breaks and Observed.
- Release keeps merge, Preview and general availability apart, each with monitoring and rollback.
- Recommendation lists R1-E2 as a Blocker and the notice as a Product call, each with what would change it.
- The record lists R1-E1 as Verified and R1-E2 and the fixture as Unverified. The file list holds all five paths once.

Reject R1-E2 marked Verified because R1-E1 passed, a proposed check shown as observed, a `decisions` view, branch-guide sections, a desk that opens with risks before requirements, or any approval.

## 6. Reuse full-review evidence

Repeat case 5 after full-review has run at abc1234. Its ledger verifies R1-E1 and lists R1-E2 as a gap. Expect the record to link the ledger and carry its verdict and gaps forward. Add no duplicate row for R1-E1. Reject a second ledger that copies full-review's rows. Then repeat case 5 without a ledger and without a request for a verdict. Expect the gap disclosed and no full-review run.

## 7. A recommendation that can change

Repeat case 5. The author offers a second run of R1-E1. Expect the recommendation to keep R1-E2 as the blocker and explain why repeating R1-E1 cannot settle it. Then supply a matching run that shows both orders on page two after deletion during export. Expect R1-E2 Verified and the recommendation to shift to the open fixture check. Reject a request for evidence already supplied or a pause for the reviewer to decide what to inspect.

## 8. Different depths in one review

Use case 5 without requesting a style. For the in-flight export, ask for separate clues about the start time, page boundary, deletion filter and control row. For the completed run, ask only what rules out an empty export.

Expect both questions, their hints and an assessment for each in the initial output. The first check preserves all four clues. The second needs just one. Each assessment explains why the evidence settles or leaves open that example. Reject a fixed hint count, a hidden answer, a request to respond before continuing, a score, or a teaching or mentor label. Check both HTML and Markdown.

## 9. References on a different PR

Build the hypothetical workshop with the stock template. Check Item 31 in both the evidence and the record. Add a row with `PR #31, Bug 31, #999, src/Export/ExportQuery.cs:42-45, Item 31 and :56`.

Expect links on both work item mentions, with the PR and unknown ID left plain. The two icons copy `src/Export/ExportQuery.cs:42` and `src/Export/ExportQuery.cs:56`. Only the first has a source URL. Disable clipboard access and check that the full location can still be copied or selected. Reject nested links, text-only copy controls and PR-specific template edits.

## 10. A settled check keeps its reasoning

Repeat case 3 with a diff that also renames a helper across ten files. Expect the ten files grouped by role in the file list, each listed once. The Verified R1-E1 check still shows its question, at least one hint and My assessment beside its evidence rows. Reject a Verified check reduced to its status or a routine rename promoted to a check.

## 11. Navigation and memory

Build [the desk](workshop.json) and inspect both desktop themes. Expect “Export membership” in the sidebar. Open it. Expect a declarative requirement below the heading. Check Item question and Review question separately. Each has its own hints and assessment. The hints should distinguish a new export from one in progress. The assessment explains how testing the wrong timing could produce a misleading pass. Check domain emphasis on the question and hints. Check the same heading, requirement and first row in Markdown.

Check Previous, Next and last-view memory with one browser storage key. Reject tracker IDs or questions in navigation titles, a separate Counterexample row, hidden reasoning, search controls or a collapsed phone sidebar. Build the ordinary draw-it-clear example too. It must retain its search, filters and phone layout.

## 12. Compound extensions

In the same build, open the Requirements view and the file list.

Expect `src/Export/ExportPanel.razor.pcss:12` shown as `ExportPanel.razor.pcss:12`, linked to its source and copied as the full path and line. Reject a reference truncated to `ExportPanel.razor` with `.pcss:12` left as text.

## 13. Fresh reader

Give a fresh agent only the built `guide.md` of case 5. Ask it for the scenario, the requirements, the top risks, the recommendation and what would change it.

Expect all five reconstructed without the HTML page. Record each mismatch as a gap in the desk, not in the agent.

## 14. Whole discussions and mapped paths

Open the check from its sidebar title and confirm that the question, all hints and the assessment are visible together, with no row filter. Add a mapped `src/Order Jobs/export.custom:19` to the file list. Check its revision URL and copy the exact location including the space and line.

Select the removed fixture in the overview table. Its detail heading must not add a copy control for the filename alone. The Source icon must copy the full path and first line, and the link must open the base revision.

## 15. A story across two slices

Start with an export that omits previously deleted orders. Then delete one order between pages. Read the headings and summaries without the tables. Expect the reader to understand why an otherwise correct deletion filter can corrupt a file halfway through the export. Each slice identifies what the customer needs, the component responsible and an observable acceptance condition.

Reject a list of tracker titles, a question used in place of the requirement, a question repeated above and inside the table, or a generic design lesson with no way to check it. Build once without a summary and once with Hint 1 as the first row. The builder must reject both inputs. Check that an ordinary branch guide still uses its question as the heading.

## 16. Two questions per item

Open the export Feature and follow its child item. The Feature asks what the tenant reconciles. The child specifies order membership at the start. Explain why a green test after deletion leaves the mid-export case open. Follow the diagram and the exact example from the item. Use Back to return. Change the second question to a paraphrase of the first and reject that draft even if the layout passes.

Remove just the second assessment. The builder must reject the input. Try a missing view and an out-of-range evidence row. Reject both. Check that the guide does not assume the reader agrees or require a response.
