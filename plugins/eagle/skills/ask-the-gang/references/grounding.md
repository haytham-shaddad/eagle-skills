# Grounding

Where each rule of `ask-the-gang` and each position in `positions.md` comes from. Read this before you change a rule or add a position.

Researched 2026-12-03. **[reported]** means a research agent read the source and returned its words, and the author of this file did not read the page. **[checked]** means the author of this file read the source. **[own]** means the owner's request or this skill's own rule. Every position in `positions.md` is [reported], except Farley's and the Martin positions that cite CC2, which are [checked]. The research agents quoted at most 125 characters at a time, so each paraphrase rests on short quotes.

## Rules

| Skill section | Rule | Source |
|---|---|---|
| Purpose | One table with a column for each of four authors, for type and function design and naming. | Owner, 2026-12-03: "A quad table of Martin Fowler, Kent Beck, Robert C. Martin, and John Ousterhout for type and function design and naming within an established or proposed pattern." [own] |
| Purpose | The authors are Fowler, Martin, Ousterhout, and Farley. Beck is deferred. | Owner, 2026-12-03, after seeing that Beck had six positions and that three were Fowler's account: "Defer Beck and include David Farley" [own] |
| Name | `ask-the-gang`. | Owner, 2026-12-03 [own] |
| Purpose | The pattern is a given. | Owner, 2026-12-03: "within an established or proposed pattern" [own]. That the table does not reopen the pattern is this file's reading, not confirmed by the owner. |
| Intro | No file changes, no subagent, no decision. | [own], after `vibe-it-fast` [checked] |
| Intro | A documented convention outranks every author. | `find-its-shape` step 5 [checked] |
| 1. Parts | Established parts cite `path:line`. Proposed parts are marked "new". | `vibe-it-fast` step 3 [checked] |
| 1. Six parts | At most six parts. | [own]. The owner's two examples have four parts each. |
| 2. Aspects | Type, Functions, Names. | Owner, 2026-12-03: "type and function design and naming" [own] |
| 3. Only the positions file | A cell cites a position id, or says "no stated position". | [own]. The research for this file could not read the authors' books, and a model recalls book content without a way to check it. |
| 3. Applied rule | The table says that the cells apply general rules. | [own]. None of the sources read names Mediator or Blazor. |
| 4. Splits | The Verdict column, and S1 to S4. | S1 and S2: Debate [reported]. S3 and S4: [own]. |
| 4. Objections | A position against the pattern goes under the table, and to `earn-its-place` as an offer. | [own]. `pace-it-safe` step 1, "Offer, do not start" [checked] |
| 5. Decisions | One numbered table with lettered options and a pick. | `haytham-mode` [checked] |
| 5. Pick | Repository first, then a count of the authors. Only a position in the author's own words counts. | `find-its-shape` step 5 [checked]. Owner, 2026-12-03: the owner chose "count only positions in the author's own words" from three options [own]. |
| 5. Decisions | This skill applies no pick. `pace-it-safe` step 1 says which picks the later work applies and reports. | Owner decision, 2026-12-12, on accepting the "Apply and report" rule of `pace-it-safe` [own]. No eval case changes: every case here ends before any file changes. |
| 3. Author without a section | No column for an author who has no positions in the file. | [own], from the Beck deferral. |

## Sources

Read 2026-12-03 by research agents. All returned HTTP 200.

| Key | Source |
|---|---|
| FunctionLength | Fowler, Function Length (2016). https://martinfowler.com/bliki/FunctionLength.html |
| CodeSmell | Fowler, Code Smell (2006). https://martinfowler.com/bliki/CodeSmell.html |
| LocalDTO | Fowler, Local DTO (2004). https://martinfowler.com/bliki/LocalDTO.html |
| DataTransferObject | Fowler, Data Transfer Object (2003). https://martinfowler.com/eaaCatalog/dataTransferObject.html |
| AnemicDomainModel | Fowler, Anemic Domain Model (2003). https://martinfowler.com/bliki/AnemicDomainModel.html |
| ValueObject | Fowler, Value Object (2016). https://martinfowler.com/bliki/ValueObject.html |
| DataClump | Fowler, Data Clump (2006). https://martinfowler.com/bliki/DataClump.html |
| PresentationModel | Fowler, Presentation Model (2004). https://martinfowler.com/eaaDev/PresentationModel.html |
| CommandQuerySeparation | Fowler, Command Query Separation (2005). https://martinfowler.com/bliki/CommandQuerySeparation.html |
| TellDontAsk | Fowler, Tell Don't Ask (2013). https://martinfowler.com/bliki/TellDontAsk.html |
| UbiquitousLanguage | Fowler, Ubiquitous Language (2006). https://martinfowler.com/bliki/UbiquitousLanguage.html |
| Yagni | Fowler, Yagni (2015). https://martinfowler.com/bliki/Yagni.html |
| SRP | Martin, The Single Responsibility Principle (2014). https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html. Also [checked] in `find-its-shape`'s grounding, P1. |
| ObjectsAndDataStructures | Martin, Classes vs. Data Structures (2019). https://blog.cleancoder.com/uncle-bob/2019/06/16/ObjectsAndDataStructures.html |
| OOvsFP | Martin, OO vs FP (2014). https://blog.cleancoder.com/uncle-bob/2014/11/24/FPvsOO.html |
| CleanArchitecture | Martin, The Clean Architecture (2012). https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html |
| ScreamingArchitecture | Martin, Screaming Architecture (2011). https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html |
| SolidRelevance | Martin, Solid Relevance (2020). https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html |
| Debate | Ousterhout and Martin, A Philosophy of Software Design vs Clean Code (discussions from September 2024 to February 2025). https://github.com/johnousterhout/aposd-vs-clean-code. Read in full from the raw `README.md`. Both authors speak for themselves in it. |
| ModularDesign | Ousterhout, CS 190 lecture notes, Modular Design (winter 2018). https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=modularDesign |
| Exceptions | Ousterhout, CS 190 lecture notes, Exception Handling (winter 2018). https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=exceptions |
| Names | Ousterhout, CS 190 lecture notes, Choosing Names (winter 2018). https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=names |
| Comments | Ousterhout, CS 190 lecture notes, Writing Comments (winter 2018). https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=comments |
| AposdDiscussion | Ousterhout, CS 190, Discussion of "A Philosophy of Software Design" (winter 2024). https://web.stanford.edu/~ouster/cs190-winter24/lectures/aposd. Only the "judiciously" note in O7 comes from it. |
| MSE | Farley, *Modern Software Engineering* (Addison-Wesley, 2021), EPUB edition, ISBN 9780137314867, supplied by the owner on 2026-12-03. "MSE 11" means chapter 11. [checked]: the author of this file read the cited sections. |
| CC2 | Martin, *Clean Code*, 2nd edition (Addison-Wesley), EPUB, ISBN 9780135398548, supplied by the owner on 2026-12-03. "CC2 7" means chapter 7. [checked]: the author of this file read the cited sections. |

## Gaps

No position rests on a source in this list.

- **The books.** Fowler's *Refactoring* and Ousterhout's *A Philosophy of Software Design* were not read. Ousterhout's book positions enter only as he restates them in the debate.
- **Farley.** Chapters 9 to 13 of his book were read in part: the sections that the positions cite, and a search of chapters 9 to 14 for function length, parameters, and names. The other chapters were not read. Four blog posts and a 2022 interview were read by a research agent before the book arrived. They agree with the book, and no position rests on them now.
- **Martin.** The second edition of *Clean Code* was checked on 2026-12-03 in chapters 4, 5, 7, 8, 10, 12, 13, and 19, in the sections on function size, one thing, entanglement, names, arguments, comments, data structures, and the SRP. The check confirmed M1 and M2, refined M7, M8, and M9, and added M10 to M12. M3 to M6 rest on his blog posts and were not checked against the book's architecture chapters.
- **Beck, deferred.** The owner deferred Beck on 2026-12-03. Only two of his sources could be read: Fowler's page on Beck's design rules, which is Fowler's account, and "Mastering Programming" (https://newsletter.kentbeck.com/p/mastering-programming). His Medium essay "What To Tidy" and the O'Reilly pages of *Tidy First?* refused the fetch (HTTP 403), and the C2 wiki pages returned no text. Reopen Beck when the owner supplies text from *Implementation Patterns*, *Smalltalk Best Practice Patterns*, or *Tidy First?*.
- **Ousterhout.** The lecture pages have no rule on getters and setters, and none on how many exceptions an interface may expose. The wrap-up slides for winter 2023 could not be read as text.
- **The patterns.** No source read here names Mediator, MediatR, Blazor, or code-behind. The list "Positions that speak against a pattern" is [own].

To add a position, read its source, add the row with a new id, add the source here with its read date, and mark it [checked] or [reported].

## Dry runs

One blind dry run on 2026-12-03, two fresh Sonnet agents at high effort, cases in `evals/cases.md`. The agents read `SKILL.md` and `positions.md`, and did not read the cases.

Cases 3 to 7 matched. In case 3, the Beck cell cited B1 and B2 and nothing from memory. In case 5, the run made no rows and did not answer whether to drop MediatR. In case 6, the pick followed the convention.

Cases 1, 2, and 8 matched in part, and each mismatch was a defect in the case:

- Case 1 expected a split on the request and response Type rows and also expected F4 under the table. The run put F4 under the table, so those rows had no split. The run showed S3 on `OrderLineDto`. The case now expects that.
- Case 2 expected F8 in a cell. The run put F8 under the table, because F8 would merge the state class into one presentation model. The case now expects that.
- Case 8 did not say whether the parts exist. The case now says that they do.

Fixes to the skill after the run, from the points the agents marked as unclear: the "one voice" verdict, the Depends cell, the rows for a request about one part or one author, the reply to a request that asks only about the pattern, the test for an objection to the pattern (it removes or merges a part), "No decisions", the tie rule, and the columns of the decisions table. All of these are [own].

A review after those fixes found that the objection test contradicted case 1. The test became "it removes a required part", step 1 gained the required and optional marks, and case 2 now expects F8 in a cell. Case 7 was made exact: the name is a private method, and the product owner's term is given. Six position rows were corrected against the research reports: F1, F4, F9, F10, the S1 note, and the count of Beck's positions.

A second blind run on 2026-12-03, one fresh Sonnet agent at high effort, ran cases 1, 2, 4, and 7 and matched all four. Cases 3, 5, 6, and 8 were not run again after the fixes.

Still open from the runs:

- In the first two runs, Beck's general positions gave Keep or Change on almost every row and decided the count in cases 1 and 7. Beck is now deferred. In the third run, Farley's blog positions were as general and had the same effect. The book positions that replaced them are specific, and no run has yet shown whether the effect is gone.
- Both runs stretched O1 to say that a data-only class should be merged. O1 speaks of interfaces and depth, and the lecture pages have no rule on data-only types.
- A cell for F4 or F11 can be Keep or Depends on the same facts, when the facts do not say whether a model mismatch exists or whether a name is a domain term.

The first two runs used a Beck column. On 2026-12-03 the owner renamed the skill from `ask-the-four`, deferred Beck, and added Farley. Case 3 was rewritten for Farley, and case 9 was added.

A third blind run on 2026-12-03, one fresh Sonnet agent at high effort, ran cases 1, 3, 7, and 9 with the Farley column and matched all four. In case 9 the run added no Beck column and gave no Beck rule. The run wrote four decision rows for one missing fact, whether "Order" is a domain term. Step 5 now says that Depends cells on the same fact share one row. No run has checked that fix. Cases 2, 4, 5, 6, and 8 were not run with the Farley column.

A fourth blind run on 2026-12-03, one fresh Sonnet agent at high effort, ran cases 1, 3, and 6 after the book positions replaced the blog positions, and matched all three. Farley's cells cited D5 for function length and D10 for names, and his name cells were Depends on whether the name is a business term, so they did not add to a count. The run still stretched O1 to a data-only class. Cases 2, 4, 5, 7, 8, and 9 were not run with the book positions.

A fifth blind run on 2026-12-03, one fresh Sonnet agent at high effort, ran cases 2, 6, and 7 after the *Clean Code* check, and matched all three. Martin's cells cited M11 for the three-argument signature in case 2 and M8 for the private method name in case 7. In case 6 the pick chose between two options that the convention allows, and said that this part of the pick was a count. Cases 1, 3, 4, 5, 8, and 9 were not run after the *Clean Code* check.

The cases and the skill have the same author.
