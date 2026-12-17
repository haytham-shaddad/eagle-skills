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
