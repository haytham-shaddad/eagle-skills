# code-like-a-pro-csharp: reconciliation

A is the claude extractor (survey ids RODC) and B is the codex extractor (survey ids RODX). Two rows match when they state the same rule, wherever the book states it. When one row of a lane covers rules that the other lane wrote as several rows, the row appears on one line for each pair, and the Note says `split-row`. Relation A and Relation B are copied as each lane wrote them. Each Note starts with the `positions.md` row the line feeds, if any. Where the relations differ, that row's Note gives the code chosen and the reason.

Every claude row matched a codex row, so there is no `a-only` line. A `b-only` line is either confirmed by reading its passage and carried to `positions.md`, or not confirmed, with the reason. An account (a statement Rodenburg quotes from someone else) is not his position and is not carried.

Quote fixes. The quote check on `positions-codex.md` found one missing quote and two quotes over 15 words. Each was fixed in `positions-codex.md`. RODX87: "This constructor should only be used for testing" does not occur as written, because the text breaks the string with a code-continuation mark ("used for ➥ testing"); it became the exact substring "This constructor should only be used for". RODX67: "a subtype of a type should be able to do everything the parent type can do" (16 words) became "should be able to do everything the parent type can do". RODX82: "If there is no need for a controller, there is no need for a service class." (16 words) became "there is no need for a controller, there is no need for a service class". `positions-claude.md` needed no fix: 0 missing, 0 over 15 words.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| RODC1 | RODX7 | both | agrees:W8 | refines:W8 | ROD8. relations differ, see positions.md Note |
| RODC2 | RODX12 | both | opposes:M2 | opposes:M2 | ROD10. split-row |
| RODC2 | RODX13 | both | opposes:M2 | new | ROD14. split-row; relations differ, see positions.md Note |
| RODC2 | RODX15 | both | opposes:M2 | new | ROD16. split-row; relations differ, see positions.md Note |
| RODC3 | RODX127 | both | agrees:F6 | new | ROD13. split-row; relations differ, see positions.md Note |
| RODC3 | RODX128 | both | agrees:F6 | new | ROD17. split-row; relations differ, see positions.md Note |
| RODC3 | RODX14 | both | agrees:F6 | new | ROD15. split-row; relations differ, see positions.md Note |
| RODC3 | RODX45 | both | agrees:F6 | refines:W11 | ROD43. split-row; relations differ, see positions.md Note |
| RODC4 | RODX10 | both | new | new | ROD7. - |
| RODC5 | RODX11 | both | new | new | ROD11. - |
| RODC6 | RODX16 | both | split:S3:other | split:S3:one | ROD12. relations differ, see positions.md Note |
| RODC7 | RODX8 | both | new | new | ROD9. - |
| RODC8 | RODX17 | both | new | new | ROD18. - |
| RODC9 | RODX5 | both | split:S2:one | agrees:M9 | ROD2. relations differ, see positions.md Note |
| RODC10 | RODX3 | both | split:S1:one | split:S1:one | ROD3. - |
| RODC11 | RODX22 | both | split:S1:one | split:S1:one | ROD19. split-row |
| RODC11 | RODX37 | both | split:S1:one | split:S1:one | ROD19. split-row: Codex wrote the same rule again for a validity check |
| RODC12 | RODX24 | both | opposes:O34 | opposes:O34 | ROD20. - |
| RODC13 | RODX23 | both | agrees:M25 | agrees:M25 | account: Andrew Hunt and Dave Thomas; not carried |
| RODC14 | RODX20 | both | opposes:O7 | new | ROD22. relations differ, see positions.md Note |
| RODC15 | RODX52 | both | opposes:O7 | opposes:O7 | ROD47. - |
| RODC16 | RODX50 | both | agrees:M17 | new | ROD45. split-row; relations differ, see positions.md Note |
| RODC16 | RODX51 | both | agrees:M17 | refines:O8 | ROD48. split-row; relations differ, see positions.md Note |
| RODC16 | RODX62 | both | agrees:M17 | new | ROD55. split-row; relations differ, see positions.md Note |
| RODC17 | RODX49 | both | agrees:W16 | refines:W16 | ROD44. relations differ, see positions.md Note |
| RODC18 | RODX36 | both | new | new | ROD36. - |
| RODC19 | RODX47 | both | opposes:M17 | opposes:M17 | ROD34. - |
| RODC20 | RODX84 | both | opposes:M17 | refines:M17 | ROD67. relations differ, see positions.md Note |
| RODC21 | RODX38 | both | new | new | ROD37. - |
| RODC22 | RODX65 | both | new | new | ROD38. - |
| RODC23 | RODX28 | both | new | new | ROD28. - |
| RODC24 | RODX41 | both | agrees:F12 | agrees:F12 | ROD29. - |
| RODC25 | RODX72 | both | agrees:F12 | refines:F12 | ROD21. split-row; relations differ, see positions.md Note |
| RODC25 | RODX82 | both | agrees:F12 | split:S4:one | ROD27. split-row; relations differ, see positions.md Note. Quote fix: one RODX82 quote cut from 16 to 15 words |
| RODC26 | RODX30 | both | agrees:W9 | new | ROD30. relations differ, see positions.md Note |
| RODC27 | RODX31 | both | opposes:W10 | refines:W10 | ROD31. relations differ, see positions.md Note |
| RODC28 | RODX26 | both | new | refines:M25 | ROD23. relations differ, see positions.md Note |
| RODC29 | RODX34 | both | split:S1:one | split:S1:one | ROD32. - |
| RODC30 | RODX35 | both | new | split:S1:one | ROD33. relations differ, see positions.md Note |
| RODC31 | RODX32 | both | agrees:M1 | split:S4:other | account: Robert C. Martin; not carried |
| RODC32 | RODX33 | both | split:S1:one | split:S1:one | account: Robert C. Martin; not carried |
| RODC33 | RODX122 | both | split:S4:other | split:S4:other | ROD51. - |
| RODC34 | RODX59 | both | new | refines:M4 | ROD24. relations differ, see positions.md Note |
| RODC35 | RODX58 | both | new | split:S4:other | ROD52. relations differ, see positions.md Note |
| RODC36 | RODX27 | both | new | split:S4:other | ROD26. split-row; relations differ, see positions.md Note |
| RODC36 | RODX83 | both | new | split:S4:other | ROD66. split-row; relations differ, see positions.md Note |
| RODC36 | RODX79 | both | new | opposes:O3 | ROD61. split-row; relations differ, see positions.md Note |
| RODC37 | RODX57 | both | agrees:D8 | refines:D3 | ROD25. relations differ, see positions.md Note |
| RODC38 | RODX79 | both | opposes:O3 | opposes:O3 | ROD61. split-row: RODX79 also matches RODC36 |
| RODC39 | RODX61 | both | new | agrees:O24 | account: Larry Constantine and Edward Yourdon; not carried |
| RODC40 | RODX63 | both | new | new | ROD53. - |
| RODC41 | RODX70 | both | agrees:O17 | refines:O5 | ROD58. relations differ, see positions.md Note |
| RODC42 | RODX67 | both | new | agrees:W9 | ROD56. relations differ, see positions.md Note. Quote fix: one RODX67 quote cut from 16 to 11 words |
| RODC43 | RODX66 | both | new | agrees:W9 | account: Barbara Liskov and Jeannette Wing; not carried |
| RODC44 | RODX75 | both | new | refines:M25 | ROD60. relations differ, see positions.md Note |
| RODC45 | RODX120 | both | new | new | ROD6. split-row |
| RODC45 | RODX123 | both | new | new | ROD6. split-row |
| RODC45 | RODX126 | both | new | new | ROD6. split-row |
| RODC46 | RODX77 | both | new | new | ROD62. split-row |
| RODC46 | RODX112 | both | new | new | ROD62. split-row |
| RODC46 | RODX129 | both | new | new | ROD78. split-row |
| RODC47 | RODX78 | both | new | new | ROD63. - |
| RODC48 | RODX46 | both | new | new | ROD40. - |
| RODC49 | RODX81 | both | new | refines:M14 | ROD65. relations differ, see positions.md Note |
| RODC50 | RODX100 | both | opposes:D10 | refines:W22 | ROD71. relations differ, see positions.md Note |
| RODC51 | RODX85 | both | agrees:O8 | refines:O8 | ROD68. relations differ, see positions.md Note |
| RODC52 | RODX121 | both | agrees:O8 | agrees:O8 | ROD4. split-row |
| RODC52 | RODX124 | both | agrees:O8 | agrees:W18 | ROD4. split-row; relations differ, see positions.md Note |
| RODC53 | RODX110 | both | new | refines:M8 | ROD74. relations differ, see positions.md Note |
| RODC54 | RODX98 | both | new | split:S3:one | ROD72. relations differ, see positions.md Note |
| RODC55 | RODX113 | both | split:S3:one | split:S3:one | ROD77. - |
| RODC56 | RODX125 | both | opposes:O26 | opposes:O26 | ROD75. split-row |
| RODC56 | RODX106 | both | opposes:O26 | refines:D9 | ROD75. split-row; relations differ, see positions.md Note |
| RODC57 | RODX44 | both | agrees:D4 | agrees:D4 | ROD41. - |
| RODC58 | RODX107 | both | opposes:M22 | agrees:W5 | ROD42. relations differ, see positions.md Note |
| RODC59 | RODX91 | both | new | new | ROD70. - |
| RODC60 | RODX108 | both | agrees:M19 | agrees:M19 | ROD76. - |
| RODC61 | RODX1 | both | new | new | account: Bertrand Meyer; not carried |
| RODC62 | RODX2 | both | new | new | ROD1. - |
| RODC63 | RODX53 | both | new | new | ROD49. split-row |
| RODC63 | RODX54 | both | new | new | ROD50. split-row |
| RODC63 | RODX55 | both | new | new | ROD50. split-row |
| RODC64 | RODX48 | both | new | new | ROD46. - |
| RODC65 | RODX119 | both | agrees:O30 | agrees:O30 | ROD35. - |
| RODC66 | RODX80 | both | new | agrees:O21 | ROD64. relations differ, see positions.md Note |
| - | RODX4 | b-only | - | agrees:F2 | ROD5. Confirmed: ch 1 {#s008.10} states the naming rule in the author's words. |
| - | RODX6 | b-only | - | split:S3:other | Not confirmed: ch 3 {#s011.10} describes how MVC divides the work; it states no rule of the author's own. |
| - | RODX9 | b-only | - | new | Not confirmed: ch 3 {#s011.10} calls several classes in one file not good practice, a rule on file layout, not on a type, a function, or a name. |
| - | RODX18 | b-only | - | new | Not confirmed: ch 4 {#s012.6} keeps connection strings out of code for security, a configuration rule, not type design. |
| - | RODX19 | b-only | - | new | Not confirmed: ch 4 {#s012.7} and ch 9 {#s019.5} explain disposing of unmanaged resources with `using`, a resource-handling technique. |
| - | RODX21 | b-only | - | new | Not confirmed: ch 4 {#s012.8} describes method overloading as a language feature, with no rule of its own. |
| - | RODX25 | b-only | - | new | Not confirmed: ch 5 {#s014.5} presents expression-bodied methods as syntax that can read better, a syntax technique. |
| - | RODX29 | b-only | - | new | Not confirmed: ch 5 {#s014.10} defines what `virtual` means; the rule in the passage is the one against hiding with `new`, carried from RODC26 and RODX30. |
| - | RODX39 | b-only | - | new | ROD39. Confirmed: ch 6 {#s016.10} keeps the collection assignment for a stated reason. |
| - | RODX40 | b-only | - | new | Not confirmed: ch 6 {#s016.9} states a preference for member order, which says nothing on what a type holds or shows. |
| - | RODX42 | b-only | - | new | Not confirmed: ch 6 {#s016.10} asks callers not to reach private fields by reflection, a rule on calling code, not on the design of a type. |
| - | RODX43 | b-only | - | new | Not confirmed: ch 6 {#s016.12} and ch 9 {#s019.3} give the steps to make a method asynchronous, a technique given as steps. |
| - | RODX56 | b-only | - | new | Not confirmed: ch 7 {#s017.8} moves the comparer instantiation to avoid overhead, performance tuning without a design rule. |
| - | RODX60 | b-only | - | agrees:M27 | ROD54. Confirmed: ch 8 {#s018.3} states the rule in the author's words. |
| - | RODX64 | b-only | - | new | Not confirmed: ch 8 {#s018.3} reports the C# casing convention as a fact, with no rule. |
| - | RODX68 | b-only | - | new | Not confirmed: ch 8 {#s018.7} defines generics and constraints and says constraints are rarely used; no rule. |
| - | RODX69 | b-only | - | new | ROD57. Confirmed: ch 8 {#s018.7} states the rule for type-parameter letters. |
| - | RODX71 | b-only | - | new | ROD59. Confirmed: ch 8 {#s018.8} states when to add a cancellation token. |
| - | RODX73 | b-only | - | opposes:O28 | Not confirmed: ch 9 {#s019.5} describes what abstract classes are often used for; no rule. |
| - | RODX74 | b-only | - | new | Not confirmed: ch 9 {#s019.5} shows how to keep the stack trace with `ExceptionDispatchInfo`, a technique given as a step. |
| - | RODX76 | b-only | - | new | Not confirmed as its own position: ch 9 {#s019.8} gives it as the exception to the rule on static state, and it is kept in that position's condition. |
| - | RODX86 | b-only | - | new | Not confirmed: ch 10 {#s021.12} and ch 11 {#s022.9} state what the Moq library requires, a tooling constraint. |
| - | RODX87 | b-only | - | new | ROD69. Confirmed: ch 10 {#s021.12} states the design goal for the guarded constructor. Quote fix: "This constructor should only be used for testing" is broken in the text by a code-continuation mark, and became the exact substring "This constructor should only be used for". |
| - | RODX88 | b-only | - | new | Not confirmed: ch 10 {#s021.12} advises against `InternalsVisibleTo` for testing private methods, testing practice. |
| - | RODX89 | b-only | - | new | Not confirmed: ch 10 {#s021.13} warns about the cost of recursion, performance advice without a design rule. |
| - | RODX90 | b-only | - | agrees:O17 | Not confirmed: ch 11 {#s022.9} gives the change to `GetFlightByFlightID` as an exercise for one method, with no general rule stated. |
| - | RODX92 | b-only | - | refines:O7 | Not confirmed: ch 11 {#s022.9} catches `CustomerNotFoundException` as a step of one example; the general rule is the one carried from RODC15 and RODX52. |
| - | RODX93 | b-only | - | new | Not confirmed: ch 11 {#s022.9} recommends the discard operator, a C# syntax choice, not a rule on a name, a type, or a function. |
| - | RODX94 | b-only | - | new | Not confirmed: ch 12 {#s023.4} picks a queue for one method, a one-off choice stated with "Perhaps". |
| - | RODX95 | b-only | - | refines:D9 | Not confirmed: ch 12 {#s023.4} presents `yield return` as "a neat concept to use", a technique. |
| - | RODX96 | b-only | - | new | Not confirmed: ch 12 {#s023.5} explains `IAsyncEnumerable<T>` and that it needs no `Task` wrapper, a language technique. |
| - | RODX97 | b-only | - | new | Not confirmed: ch 12 {#s023.6} gives a workaround for a compiler limit on `yield` in try-catch. |
| - | RODX99 | b-only | - | new | ROD73. Confirmed: ch 12 {#s023.5} states the reason for a struct constructor. |
| - | RODX101 | b-only | - | refines:O5 | Not confirmed: ch 12 {#s023.5} sets display defaults as a step of one example; the general validation rule is the one carried from RODC18 and RODX36. |
| - | RODX102 | b-only | - | new | Not confirmed: ch 12 {#s023.7} describes common practice for numeric ranges, not the design of a type. |
| - | RODX103 | b-only | - | new | Not confirmed: ch 12 {#s023.7} explains checked arithmetic, a compiler mode. |
| - | RODX104 | b-only | - | new | Not confirmed: ch 13 {#s025.2} describes the controller's place in the pattern; no rule. |
| - | RODX105 | b-only | - | new | Not confirmed: ch 13 {#s025.2} describes what an HTTP response contains; no rule. |
| - | RODX109 | b-only | - | new | Not confirmed as its own position: ch 13 {#s025.5} states an ASP.NET requirement; the public endpoint is kept in the condition of the access-modifier position. |
| - | RODX111 | b-only | - | new | Not confirmed: ch 13 {#s025.5} explains ASP.NET routing of path parameters, a framework technique. |
| - | RODX114 | b-only | - | new | Not confirmed: ch 4 {#s012.10} and ch 14 {#s026.4} explain `[FromBody]` binding and custom binders, a framework technique. |
| - | RODX115 | b-only | - | new | Not confirmed: ch 14 {#s026.6} explains `IValidatableObject`, a framework technique. |
| - | RODX116 | b-only | - | new | Not confirmed: ch 14 {#s026.6} checks `ModelState.IsValid`, a framework step; the general validation rule is carried from RODC18 and RODX36. |
| - | RODX117 | b-only | - | refines:W17 | Not confirmed: ch 14 {#s026.9} says to stick to the customer requirements, process advice. |
| - | RODX118 | b-only | - | refines:O10 | Not confirmed: ch 14 {#s026.9} keeps the OpenAPI specification truthful, documentation tooling. |
