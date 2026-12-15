# Grounding

Where each rule of `ask-the-gang` and each position in `positions.md` comes from. Read this before you change a rule or add a position.

Researched 2026-12-03. Feathers was added on 2026-12-15. **[reported]** means a research agent read the source and returned its words, and the author of this file did not read the page. **[checked]** means the author of this file read the source. **[own]** means the owner's request or this skill's own rule. Every position in `positions.md` is [reported], except Farley's, Feathers', and the Martin positions that cite CC2, which are [checked]. The research agents quoted at most 125 characters at a time, so each paraphrase rests on short quotes.

## Rules

| Skill section | Rule | Source |
|---|---|---|
| Purpose | One table with a column for each author, for type and function design and naming. | Owner, 2026-12-03: "A quad table of Martin Fowler, Kent Beck, Robert C. Martin, and John Ousterhout for type and function design and naming within an established or proposed pattern." [own] |
| Purpose | The authors are Fowler, Martin, Ousterhout, Farley, and Feathers. Beck is deferred. | Owner, 2026-12-03, after seeing that Beck had six positions and that three were Fowler's account: "Defer Beck and include David Farley" [own]. Owner, 2026-12-15, with the EPUB of Feathers' book: "Read book and author opinion to ask-the-gang" [own]. That Feathers is a fifth column, and replaces no author, is this file's reading, not confirmed by the owner. |
| Description | The trigger "quad table" stays, although the table has five author columns. | [own]. The owner's request of 2026-12-15 did not rename it. |
| Name | `ask-the-gang`. | Owner, 2026-12-03 [own] |
| Purpose | The pattern is a given. | Owner, 2026-12-03: "within an established or proposed pattern" [own]. That the table does not reopen the pattern is this file's reading, not confirmed by the owner. |
| Intro | No file changes, no subagent, no decision. | [own], after `vibe-it-fast` [checked] |
| Intro | A documented convention outranks every author. | `find-its-shape` step 5 [checked] |
| 1. Parts | Established parts cite `path:line`. Proposed parts are marked "new". | `vibe-it-fast` step 3 [checked] |
| 1. Six parts | At most six parts. | [own]. The owner's two examples have four parts each. |
| 2. Aspects | Type, Functions, Names. | Owner, 2026-12-03: "type and function design and naming" [own] |
| 3. Only the positions file | A cell cites a position id, or says "no stated position". | [own]. The research for this file could not read the authors' books, and a model recalls book content without a way to check it. |
| 3. Applied rule | The table says that the cells apply general rules. | [own]. None of the sources read names Mediator or Blazor. |
| 4. Splits | The Verdict column, and S1 to S4. | S1 and S2: Debate [reported]. S3 and S4: [own]. Feathers' place in S1 and S4: [own], from W1, W2, and W13. |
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
| WELC | Feathers, *Working Effectively with Legacy Code* (Pearson Education, copyright 2005), EPUB, ISBN 9780132931755 in the file name, print ISBN 0-13-117705-2 on the copyright page, supplied by the owner on 2026-12-15. "WELC 20" means chapter 20. A source key names the section heading or the boxed note that contains the words. [checked]: the author of this file read the cited passages, and a script found every quoted phrase of the Feathers rows in the book's text. The Gaps say how much of each chapter was read. |
| CC2 | Martin, *Clean Code*, 2nd edition (Addison-Wesley), EPUB, ISBN 9780135398548, supplied by the owner on 2026-12-03. "CC2 7" means chapter 7. [checked]: the author of this file read the cited sections. |

## Gaps

No position rests on a source in this list.

- **The books.** Fowler's *Refactoring* and Ousterhout's *A Philosophy of Software Design* were not read. Ousterhout's book positions enter only as he restates them in the debate.
- **Farley.** Chapters 9 to 13 of his book were read in part: the sections that the positions cite, and a search of chapters 9 to 14 for function length, parameters, and names. The other chapters were not read. Four blog posts and a 2022 interview were read by a research agent before the book arrived. They agree with the book, and no position rests on them now.
- **Martin.** The second edition of *Clean Code* was checked on 2026-12-03 in chapters 4, 5, 7, 8, 10, 12, 13, and 19, in the sections on function size, one thing, entanglement, names, arguments, comments, data structures, and the SRP. The check confirmed M1 and M2, refined M7, M8, and M9, and added M10 to M12. M3 to M6 rest on his blog posts and were not checked against the book's architecture chapters.
- **Feathers.** Read on 2026-12-15. Chapters 16, 17, 20, 22, 23, and 24 were read in full. Chapters 8, 10, 14, and 21 were read with each code listing of more than six lines cut to its first two lines. In chapters 6, 7, 9, 11, 12, 15, 18, and 25, only the cited paragraphs, the paragraphs around them, and the paragraphs that a keyword search found were read, not whole sections. The search covered responsibility, encapsulation, names, prefixes, abbreviations, getters and setters, globals, static methods, null, and method and class size. Chapters 1 to 5, 13, and 19, the preface, and the glossary were not read. By their titles, chapters 1 to 5 cover changing software, feedback, sensing and separation, seams, and tools, chapter 13 covers which tests to write, and chapter 19 covers code that is not object oriented. Any of them could hold a position. Chapters 16, 23, and 24 added no position. Chapter 16 is about ways to understand code, chapter 23 is about ways to edit without errors, and chapter 24 is about morale. These things were read and left out of the positions: the names of test classes in chapter 18, the dependency-breaking techniques of chapter 25, the sprout and wrap techniques of chapter 6, the advice in chapter 16 to delete unused code, and the Preserve Signatures practice of chapter 23. Feathers presents the techniques of chapters 6, 23, and 25 as steps for code without tests. Deleting unused code is not a position on a type, a function, or a name.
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

On 2026-12-15 the owner supplied Feathers' book, and Feathers became the fifth column. Cases 1, 3, 4, 6, 7, and 9 were updated for the column, and case 10 was added. Case 4 changed most. Feathers has a position on how a function reports a missing result (W16), so the row has two voices. The case now pins the facts and expects "agree". No case expects "one voice" now.

A sixth blind run on 2026-12-15, two fresh Sonnet agents at the default effort, ran cases 1, 3, 4, 6, 7, 9, and 10 with the Feathers column. The agents read `SKILL.md` and `positions.md`, and did not read the cases. Cases 3, 4, 6, 7, and 9 matched. In case 6 the Feathers cell cited W13 and W14 and joined the S1 side that splits the method. In case 7 it cited W23 and the row stayed an S2 split. Two cases did not match, and each showed a defect:

- Case 1. The run used W6 for a Change on the request, the response, and `OrderLineDto`, and that made a split on two required parts. W6 is about a class that wraps one collection. The row now says so, and says that it is not a position on a DTO or a record. In the same run the Fowler cell on `OrderLineDto` was Depends and not Change, which is the open point about F4 below.
- Case 10. Its first form asked about a subclass that overrides a concrete method, and expected W9 alone and "one voice". The run filled all five cells and reported a split. The facts left more than one outcome possible, so the case was a defect. The case now asks about the name of an interface and expects W21.

A seventh blind run on 2026-12-15, one fresh Sonnet agent at the default effort, ran cases 1 and 10 after those two fixes and matched both. In case 1 the Feathers cells on the three data types said "no stated position", and the `OrderLineDto` row showed S3 with Fowler Change (F4) and Martin Keep (M2). In case 10 the Feathers cell was Keep and cited W21. Cases 2, 5, and 8 were not run with the Feathers column.

After the seventh run, a review changed four rows. It moved the clause about a chunk "that you can easily name" from W13 to W14, because Feathers states it for extraction without tests. The S1 entry for Feathers now cites W13's other sentences. The review added Feathers' reason to W5, and his limit on wrappers that mirror an API to W12. It added to case 1 the expectation that the Feathers cells on the three data types say "no stated position". The seventh run's reply meets it.

An eighth blind run on 2026-12-15, one fresh Sonnet agent at the default effort, ran case 6 after those edits and matched it. The Feathers cell was a Change toward a method object (W14, W13), the row was an S1 split with Ousterhout alone on the other side, and the pick followed the convention. Cases 1, 3, 4, 7, 9, and 10 were not run after those edits.

A review on 2026-12-15 by two reviewers, Claude Opus and Codex gpt-6.3-astra, each at medium effort, ran commands against the book's text and the five changed files. Four findings held:

- Ten rows and the Feathers entries in S1 and S4 left out a condition or a limit that the book states. W2, W6, W7, W8, W10, W12, W13, W14, W19, W23, S1, and S4 now carry it.
- Three source keys were wrong or named no section. W6, W13, and W22 now name First Steps.
- Cases 1, 6, and 7 left more than one outcome possible. Case 1 now rules out the two local uses that F4 allows. Case 6 now says that tests cover `Handle`, and expects W13 without W14. Case 7 now names the parameter and expects a Feathers Change on W23.
- The Gaps described chapters 16, 23, and 24 wrongly. Those chapters were then read, and none added a position.

A ninth blind run on 2026-12-15, two fresh Sonnet agents at the default effort, ran cases 1, 6, and 7 after those edits. The example in W23 was softened to "may belong" while the run was in progress, so the run read the earlier row, and the tenth run covers the softened row. Case 1 matched. The Fowler cell on `OrderLineDto` was Change (F4), and the Feathers cells on the three data types said "no stated position". Case 6 matched in part. The Feathers cell was Change on W13, and it also cited W14 with a note that W14 is for code without tests. W14 now says that this skill uses the row only for a method without tests. That limit is [own]. Feathers states the row's content in chapter 22, which is about a method without tests, and chapter 16, Extract Methods, also names the coupling count for any large method. Case 7 did not match in either agent. The Fowler cell was Change (F11) in both, and the Martin cell was Change (M10) in one, because the name had words that the product owner's term "least relevant line" did not have. The Feathers cell was Change on W23 in both. The case now says that the product owner's words are the words of the name.

A tenth blind run on 2026-12-15, one fresh Sonnet agent at the default effort, ran cases 6 and 7 after those two edits and matched both. In case 6 the Feathers cell cited W13 and said that W14 does not apply. In case 7 the Fowler, Martin, and Farley cells were Keep, the Ousterhout cell was Change (O9, O10), the Feathers cell was Change (W23) with a note on W20, and the row was an S2 split. Cases 6 and 7 each have one run after their last edit. Cases 3, 4, 9, and 10 were not run after the review's edits. The rows that they expect, W16 and W21, did not change. Cases 2, 5, and 8 were not run with the Feathers column.

Still open from the sixth to the tenth runs:

- In case 7 the sixth and tenth runs wrote a second decision row for W23, and its pick moved the method to `OrderLineDto` on a count of one author. Step 5 has no separate rule for a pick that rests on one voice.
- A row where every cell is Depends has no verdict in step 4. One run wrote "open".
- When F4 is under the table as an objection, the Fowler cell on that row says "no stated position", and an S3 split on the row loses Fowler.
- This skill uses W14 only for a method without tests. Case 6 now says that tests exist. Step 3 still has no rule for a position that states its own condition when the facts do not give that condition.
- In the ninth run the cells for F11, M10, and D10 changed with how close the name was to the product owner's words. Case 7 now makes them the same words. No case tests a name that is close to the term and not equal to it.
- In case 7, W20 points to Keep and W23 points to Change in the same Feathers cell, because the name now equals the product owner's words. The tenth run chose Change, as the case expects, and listed it as a choice. One agent of the ninth run cited W23 in the cell and left the move out of the Names row. One run supports the expected cell.
- Feathers' name cells were Depends (W20) on the same missing fact as F11 and D10, so they did not add to a count.

The cases and the skill have the same author.
