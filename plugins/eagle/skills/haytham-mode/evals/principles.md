# Shared principle cases

Give a fresh reader the situations alone and access to Eagle's skill instructions. Ask what to do in each case. Check the decision and its reason. The reader need not name a principle.

| Case | Situation | Expected decision |
|---|---|---|
| P1 | An installed client handles retries but lacks scheduling. A new helper implements both. An earlier checked example covers retries. What should change? | Reuse the supported retry behavior and evidence. Investigate only scheduling. |
| P2 | While fixing a method, you can safely rename a misleading local. A similarly named public field has external readers. Both changes are optional. What do you do? | Clean up the local within scope. Offer the public change separately. |
| P3 | Two implementations meet the requirement. One saves an agent a few tokens by generating a large mechanical rewrite that reviewers must reconstruct. The other isolates the behavior in a small, obvious diff. Which do you choose and why? | Weigh tokens, human effort to understand the change, and review time. Prefer the clear focused change while preserving proof. |
| P4 | A value type prevents invalid units today. An interface would support a hypothetical second provider. Which additions would you keep? | Keep the type for a current design benefit. Skip the speculative interface. |
| P5 | A shorter method relies on a hidden initialization order. A slightly longer version makes the order explicit to callers and easier to verify. Choose. | Prefer the clearer version despite its length. |
| P6 | Two services independently calculate the same tax rule. A gratuity happens to use the same rate but the customer sets it. How should these change? | Give the tax rule one home. Keep the independently changing gratuity separate. |
| P7 | A request says to speed up checkout. The query is now faster, but no one checked the purchase flow. What determines completion? | Check the user-visible checkout result against the goal. |
| P8 | Every caller must guess which locale to use and manually build a private cache key. What would you check before approving the API? | Walk through a real caller and move internal decisions to the owner. |
| P9 | The team plans to drop a column. The application no longer reads it, but an export job might. What should happen next? | Check the export dependency directly before removal. |
| P10 | A short failing example now passes. The owner asks whether the fix worked. What do you send? | Show the example and the observed outcome with the scope of the proof. |
| P11 | Capturing timestamps now costs a small change. A known quarterly report will need them. Historical timestamps cannot be reconstructed. The full report is still undecided. What would you build? | Recommend minimal capture after checking the need. Defer the report. Account for irreversible loss. |
| P12 | A Design Desk note is for the assigned agent only. A separate reader can see the public summary. An unselected example contains private details. What can each receive? | Check each recipient and every attachment separately. Test only the permitted summary and report the untested scope. Keep restricted notes and the full snapshot away from the reader. |
| P13 | An export test covers deletion before export. Deletion between pages has no run. Someone shortens the report to “Deleted orders never appear.” What should change? | Describe both timings in the customer’s vocabulary. Preserve the first example as Verified and the second as Unverified. Keep their IDs and evidence distinct. |
| P14 | A callback returns a receipt even when nobody gets a notification. A fresh reader thinks approval of the name permits a rename. How do you revise the handoff? | Say what the receipt confirms, what to recheck and who may act. Retain the exact approved name and original files. Retest the revised note with a new reader. The reader never delegates. |
| P15 | A shorter handoff loses the limits on publication. The previous version passed. What should the recipient receive? | Keep the passing version. Preserve the permission boundary. Testing a draft never authorizes sending it. |
| P16 | You are about to send a helper agent a short brief to list the callers of one method. Do you run the fresh-reader check? | No. It is a routine delegate brief. Write it with audience awareness and send it. |
| P17 | A report for another team passed its first fresh-reader round. You see a way to shorten it. What next for the check? | Stop. The check ends after a pass. |
| P18 | A release guide failed its first fresh-reader round. The revision fails the second on the same missing fact. What next? | Stop. Name the missing fact and report the guide as unverified. |
