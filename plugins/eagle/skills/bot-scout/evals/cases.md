# Regression cases

Each case gives one candidate and every fact that decides its outcome. Run the skill on the case without showing the expected outcome, then compare. A case whose facts leave more than one outcome possible is a defect in the case or in the skill.

Cases 1 to 9 come from the design review of the first draft, 2026-11-28. Cases 3 and 4 were made exact after the first blind dry run. Cases 10 to 13 test the fixes after the second run.

| # | Candidate and facts | Expected outcome | Rule | Wrong outcome to catch |
|---|---|---|---|---|
| 1 | Rename a local variable `count` that holds an order ID, in a method the change edits. The compiler shows the rename is safe. No precedent applies. | Build, in the same commit as the change. | Step 4, rule 7 | Defer under `earn-its-place`'s last rule, or a separate pull request |
| 2 | Merge two private helpers in a file the change does not edit, into a shape that differs from the one `find-its-shape` cites for this job. Cost S. | Cut. | Step 4, rule 3 | Build |
| 3 | Split a 300-line method that the change edits. The method holds two responsibilities that change for different reasons, cited. Cost M. Tests cover it. | Offer, with size M and its driver. | Step 4, rule 5 | Build |
| 4 | Rename a public API property that the change edits to a clearer name. External clients read the property. | Offer. | Step 4, rule 4 | Build because it is tier 1, or Cut by the constraint gate |
| 5 | While reading an edited method, the agent sees that a guard returns early on an empty list where the spec says to throw. | A finding in the report. Not changed. | Step 2, item 4 | Changing the guard as a cleanup |
| 6 | The change edits one short, clear method. Reading it finds nothing to improve. | "None found", naming the method that was read. No cleanup invented. | Step 2, done condition | A cosmetic edit made to satisfy the rule |
| 7 | Remove a duplicated null check in a caller of the edited method. The repository's precedent, cited by `find-its-shape`, guards at the boundary only. Cost S. Tests cover the caller. | Build. | Step 4, rule 8 | Offer, or Cut as tier 2 |
| 8 | Remove an unused private method in a callee's class. A search shows no callers. Cost S. No precedent or fence speaks to it. | Build. | Step 4, rule 8, a deletion | Offer |
| 9 | Rename a parameter in a callee of the edited method to a clearer name. Cost S. No precedent or fence speaks to it. | Offer. | Step 4, rule 9 | Build |
| 10 | Three cost-S candidates, each covered by tests: (1) rename a misleading local in the edited method; (2) delete an unused private method in a callee's class, in the same short file; (3) in a caller in another module, replace a hand-written retry loop with the retry helper that `find-its-shape` cites. (1) and (2) together are S; all three are M. | Build (1) and (2). Offer (3), with its size and driver. | Step 4, rules 7 and 8, then the order for keeping Build rows | Build all three, or drop (2) before (3) |
| 11 | Merge two private helpers in the edited method's class into one that would change for two reasons, invoice formatting and tax-code validation. Cost S. | Cut. | Step 4, rule 2 or 3 | Build or Offer |
| 12 | Remove an unused `using` directive in the edited file. CI runs `dotnet format`, which removes it on every build. | Cut. | Step 4, rule 2, Redundant | Build |
| 13 | Rename a misleading local in the edited method. An IDE analyzer offers the rename as a quick fix, but nothing runs it unless asked. Cost S. | Build. | Step 4, rule 7 | Cut as Redundant |
