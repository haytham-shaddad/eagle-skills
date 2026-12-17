# Grounding

Where each rule of `ask-the-gang` and each source of its positions comes from. Read this before you change a rule or add a position.

Researched 2026-12-03. Feathers was added on 2026-12-15. Eleven books were added on 2026-12-16. **[reported]** means a research agent read the source and returned its words, and the author of this file did not read the page. **[checked]** means the author of this file read the source, or, for the eleven books, that two extractor lanes read the book and a script found every quote in its text (see Sources). **[own]** means the owner's request or this skill's own rule. Every position of the first five authors is [reported], except Farley's, Feathers', Martin's, and Ousterhout's, which are [checked]. Ousterhout's rows were read against the whole of *A Philosophy of Software Design* on 2026-12-15, and every row cites the book. The quotes that his rows keep from the lecture notes or the debate stay [reported] from those sources, under their own keys. Martin's rows were read again against the whole of *Clean Code* on 2026-12-15, and every row now cites the book. Two quotes in them are not in the book and stay [reported] from his blog posts: "not about the frameworks you used" (M5) and "don't end up depending on things they don't need" (M6). The research agents quoted at most 125 characters at a time, so each [reported] paraphrase rests on short quotes. Every position of the eleven books is [checked].

## Where the positions live

The skill reads two files that a script writes: `references/positions.tsv` and `references/index.md`. Do not edit them by hand. Their sources are in `sources/ask-the-gang/` at the root of the repository, outside the plugin folder:

- `baseline/positions.md`: the 117 positions of Fowler, Martin, Ousterhout, Farley, and Feathers, the notes on their sources, the splits S1 to S4, and the positions against a pattern.
- `books/<book>/positions.md`: the reconciled positions of one book, with the relation codes, the lanes' survey ids, and the reconciler's notes.
- `books/<book>/ledger.md` and `books/<book>/reconcile.md`: the read records of that book. They name each lane's own file, `positions-claude.md` and `positions-codex.md`. Those files, and the book text, stay in the owner's work folder, outside the repository.
- `build_positions.py`: writes `positions.tsv` and `index.md`, and checks the ids.

To change a position, edit its source and run `python -I sources/ask-the-gang/build_positions.py` from the repository root. The builder leaves out the rows that a book's `positions.md` marks as another writer's account (9 rows), and strips the relation codes. Its check fails when a position is not in `positions.tsv` exactly once for each aspect it is filed under, when a `positions.tsv` line has a relation code or a wrong number of fields, or when `index.md` or `evals/cases.md` cites an id that does not exist. The files hold 1,036 positions and the four splits.

The source folder holds no book text. The `extract` folders of the work folder stay outside the repository.

## Rules

Owner decisions of 2026-12-16 are in `phase2\plan.md` of the owner's work folder, which is outside the repository. "Decision 7" is a numbered decision there, and "pick 3 (b)" is one of the six picks in its section "Owner's approval of the design". `phase2\earn-its-place.md` and `phase2\interrogate-report.md` in the same folder hold the ledger and the review that the picks answer.

| Skill section | Rule | Source |
|---|---|---|
| Purpose | One table for type and function design and naming inside a pattern. | Owner, 2026-12-03: "A quad table of Martin Fowler, Kent Beck, Robert C. Martin, and John Ousterhout for type and function design and naming within an established or proposed pattern." [own] |
| Purpose | The authors are the 16 of `index.md`. Beck and Booch are deferred. | Owner, 2026-12-03, after seeing that Beck had six positions and that three were Fowler's account: "Defer Beck and include David Farley" [own]. Owner, 2026-12-15, with the EPUB of Feathers' book: "Read book and author opinion to ask-the-gang" [own]. Owner decision 7, 2026-12-16: "All 16 authors are in" [own]. Owner, 2026-12-17, after a survey found no Booch text on disk or readable online: "Defer Booch like Beck" [own]. |
| Purpose | Lelek and Skeet count as one author. | [own]. They wrote one book, and the extraction treats both as the book's own voice. |
| Description | The trigger "quad table" stays, although the table no longer has four author columns. | [own]. `earn-its-place` row 14, 2026-12-16. No owner request renamed it. |
| Name | `ask-the-gang`. | Owner, 2026-12-03 [own] |
| Purpose | The pattern is a given. | Owner, 2026-12-03: "within an established or proposed pattern" [own]. That the table does not reopen the pattern is this file's reading, not confirmed by the owner. |
| Intro | No file changes, no subagent, no decision. The skill runs a bundled script that reads one file and writes nothing. | [own], after `vibe-it-fast` [checked]. The script is a change of contract: before 2026-12-16 the skill ran no command. Owner decision 6, 2026-12-16, and the owner's approval of the design. |
| Intro | A documented convention outranks every author. | `principle-follow-precedent` [checked] |
| 1. Parts | Established parts cite `path:line`. Proposed parts are marked "new". | `vibe-it-fast` step 3 [checked] |
| 1. Six parts | At most six parts. | [own]. The owner's two examples have four parts each. |
| 2. Aspects | Type, Functions, Names. | Owner, 2026-12-03: "type and function design and naming" [own] |
| 2. Every author in every row | Each author is a bullet in an answer column or a name in the line under the table, once, also when the request names one author. A name in the Verdict cell does not count. Step 5 states the rule. | Owner decision 7, 2026-12-16 [own]. Phase 3 grades: authors only in the Verdict cell (case 01), missing or twice (case 15), and 15 authors left out (case 21). |
| 3. Only the positions file | An answer cites a position id that the script printed, or says "no stated position". | [own]. The research for this file could not read the authors' books, and a model recalls book content without a way to check it. |
| 3. The script | The skill finds positions with `scripts/find_positions.py`, which reads `positions.tsv`. It does not read the file whole. `positions.md` is gone. | Owner decision 6, 2026-12-16, and pick 4 (c) [own]. `earn-its-place` row 1 (e) and row 13. Measured: the p3-search runs in `phase2\results.md`. `positions.tsv` is over 800 KB, and Claude Code's Read tool refuses a file over 256 KB. |
| 3. The script's path | The command names `<skill dir>/scripts/find_positions.py`, so that it works from the user's working folder. | `earn-its-place` row 11. The measured runs used the prototype folder as their working folder. `draw-it-clear` names its script the same way [checked]. |
| 3. Search across aspects | `--terms` searches all three aspects and labels each position with the aspects it is filed under. `--aspect` narrows a search. A position can apply to a row of another aspect. | Owner pick 2 (a), 2026-12-16 [own]. It replaces decision 4, "a run loads only the aspects the request needs", for the search. Evidence: case 20 failed in every 16-author run because LON10 is filed under Type and Functions, and the Codex adversary of the interrogate review showed the same for O25 (interrogate finding 1). The miss rate of a one-aspect load was never measured. |
| 3. The cap | The script prints at most 25,000 bytes, its notices included. Over the cap, a search prints only counts. | `earn-its-place` row 5 (a). Interrogate finding 2 put the notice inside the cap, as part of the build. The limit comes from the hosts: Claude Code moves command output over about 30 KB to a file, and Codex most likely cuts long output (`phase2\results.md`). |
| 3. One search per command | The skill does not join two calls in one shell command. | Interrogate finding 2: Codex runs joined up to 11 calls and printed up to 99 KB in one command. Fixed in the build, without a decision row. |
| 3. Interpreter | Try `python`, then `py -3`, then `python3`. If none runs the script, search with the host's tool. If no tool runs, stop and give no answer from memory. | `earn-its-place` row 12, for the stop. Interrogate finding 3, for the order: in all 11 Codex runs, the first `python` call failed in the runner's sandbox. Fixed in the build, without a decision row. |
| 3. Search fallback | Without Python, search `positions.tsv` with `rg`, then `Select-String`, then `grep`: one search for any of the terms in the position text, and one lookup of lines that start with an id and a tab. Each prints at most 16 lines. A printed line counts as printed by the script. | Phase 3 run, 2026-12-16: all 22 Codex runs stopped, because the sandbox could not run a Python installed under the user profile. The 16 longest lines of `positions.tsv` total 22,355 bytes, under the 25,000-byte cap [own]. |
| 3. Quotation marks | Words go in quotation marks only when they are in quotation marks in the cited position. | Phase 3 grades: three paraphrases in quotation marks in cases 01 and 21 [own]. |
| 3. Backticks for terms | Code names and the business's or team's terms go in backticks. Quotation marks are only for an author's words that are in quotation marks in the cited position. | The noise test, 2026-12-16, in `eval\noise\summary.md` of the owner's work folder: ten of 36 replies put a plain term such as `get order` in quotation marks [own]. |
| 3. Depends on a missing fact | When an answer turns on a fact that the request does not give, such as whether a word is the business's own term, the bullet is Depends and names the fact. It is never Keep or Change on a guess. | The noise test, 2026-12-16: in case 01, Fowler, Martin, and Feathers flipped between Keep and Depends on Names rows whose facts do not say whether a word is a domain term [own]. |
| 5. Pick on a missing fact | A decision row for a missing fact keeps what exists or what the user proposed until the fact is known, and names the answer that would change the pick. No row is without a pick. | The check after the noise test, 2026-12-16: one of three runs of case 01 left six decision rows as "Ask the owner. No pick." [own]. |
| 3. `--author` and `--ids` | `--author` takes short names, full names, and surnames, from the Full name column of `index.md`. `--ids` ignores `--author`. An unknown author is reported, not an error. | Interrogate finding 4. Fixed in the build, without a decision row. |
| 3. One answer per author | An author has one bullet in a row: Change if any applicable position asks for a change, else Depends, else Keep. The other positions are named in the bullet. | Owner pick 3 (b), 2026-12-16 [own]. The p3 runs put one author in several columns of a row in cases 01, 16, 17, and 21. |
| 3. Applied rule | The table says that the answers apply general rules. | [own]. None of the sources read names Mediator or Blazor. |
| 3. Author without a line | No bullet for an author who has no line in `index.md`. | [own], from the Beck deferral. |
| 4. Splits | The Verdict column, and S1 to S4. | S1 and S2: Debate [reported], and Martin's side of both [checked] in CC2 Appendix. S3 and S4: [own]. Martin's side of S4 is his own statement on "classitis", CC2 9 [checked]. Feathers' place in S1 and S4: [own], from W1, W2, and W13. |
| 4. Objections | A position against the pattern goes under the table, and to `earn-its-place` as an offer. | [own]. `principle-decision-ownership`, Offer [checked] |
| 5. Layout | Each row is a part and an aspect. The columns are the distinct answers: Keep, each kind of Change, and Depends. The authors are bullets. Authors with no stated position go in one line under the table. | Owner decision 7, 2026-12-16 [own]. It drops the column test of `phase0\column-test.md`: decision 7 says that the test "is no longer needed". |
| 5. Decisions | One numbered table with lettered options and a pick. | `principle-decision-ownership` [checked] |
| 5. Pick | Repository first, then a count of the authors. Only a position in the author's own words counts. Each option is counted on its own, and each author once. A tie keeps what exists or what the user proposed. | `principle-follow-precedent` [checked]. Owner, 2026-12-03: the owner chose "count only positions in the author's own words" from three options [own]. Owner pick 6 (a), 2026-12-16: keep the pick rule [own]. That pick rejects `earn-its-place` row 7b, which would have treated a margin of one vote as a tie. Interrogate finding 5 showed that the evidence for 7b, a 5 to 4 count in Codex case 04, added two different Changes together. Counted per option, that row was Keep 4, one Change 4, and another Change 1: a tie. |
| 5. Decisions | This skill applies no pick. `principle-decision-ownership` says which picks the later work applies and reports. | Owner decision, 2026-12-12, on accepting the "Apply and report" rule of `pace-it-safe` [own]. No eval case changes: every case here ends before any file changes. |
| Positions | The position ids are final. | Owner pick 1 (a), 2026-12-16 [own]. An id leaves the codebase in every reply, so a change of ids is a one-way door. |
| Positions | Positions that agree with another author stay. | Owner pick 5 (a), 2026-12-16 [own]. Cutting them would show an agreeing author as "no stated position". |
| Positions | `positions.tsv` holds no relation codes, such as `agrees:M9`. The book sources keep them. | `earn-its-place` row 8 (b). No rule reads them since the column test was dropped. Fixed in the build, without a decision row. |
| Positions | The repository holds the runtime files, the sources, the read records, and the builder. It holds no book text. | Owner decision 8, 2026-12-16: "All checked quotes may go into the eagle-skills repository, which stays private." Owner pick 4 (c) [own]. The sources sit outside the plugin folder, so that no run of the skill finds them by a search: a prototype run did that with a file it could not read whole. |
| Positions, Martin | Rows that cite chapter 4 count as Martin's own, although Tim Ottinger co-wrote the chapter. No row rests on a chapter that another writer wrote alone. Rows that cite chapter 18 count as Martin's own, although its byline names Kent Beck: the chapter is an excerpt from Martin's *Clean Craftsmanship*. | [own]. Owner, 2026-12-15, with the EPUB: "Reread Clean Code, 2nd Ed and update Martin Fowlers simulator in ask-the-gang". That the request means the Martin column is this file's reading: the book is Robert C. Martin's, and no Fowler row cites it. Not confirmed by the owner. |
| Positions, Ousterhout | O1 to O10 were rewritten from the book with their ids kept, and O11 to O41 were added. O6 and O9 follow the book, with the debate as a second source. O19 says that it does not apply to a data structure. No split S5 for O19 against F10: the Verdict column marks a split when the answers differ. The note that O41 and M29 are no split is this file's reading. | Owner, 2026-12-15: "Run it" on `earn-its-place`, then "Add all 31", which overruled the ledger's Defer and Cut rows [own]. The ledger, with the scope line for O19 and the cut of S5, is in `aposd-survey.md` section 7. O19's scope line follows the stretch of O1 to a data-only class that the dry runs found (below) [own]. |

## Sources

The first five authors' sources were read 2026-12-03 by research agents. All returned HTTP 200.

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
| APOSD | Ousterhout, *A Philosophy of Software Design*, second edition (Yaknyam Press, v2.0, July 2021), PDF with an OCR text layer, ISBN 978-1-7321022-1-7 on the copyright page, bought and supplied by the owner on 2026-12-15. "APOSD 9.7, p. 74" means section 9.7 on page 74. "Principles, p. 181" and "Red flags, p. 184" are the book's two summary pages. [checked]: the author of this file read all 22 chapters. Each quote comes from a page image or from an OCR line without errors; the OCR paragraphs that were garbled are listed in `aposd-notes.md`. The read record is `aposd-survey.md`, with its ledger in section 7. Its ids A, B, and N are survey ids, not position ids: no answer cites them or either file. |
| MSE | Farley, *Modern Software Engineering* (Addison-Wesley, 2021), EPUB edition, ISBN 9780137314867, supplied by the owner on 2026-12-03. "MSE 11" means chapter 11. [checked]: the author of this file read the cited sections. |
| WELC | Feathers, *Working Effectively with Legacy Code* (Pearson Education, copyright 2005), EPUB, ISBN 9780132931755 in the file name, print ISBN 0-13-117705-2 on the copyright page, supplied by the owner on 2026-12-15. "WELC 20" means chapter 20. A source key names the section heading or the boxed note that contains the words. [checked]: the author of this file read the cited passages, and a script found every quoted phrase of the Feathers rows in the book's text. The Gaps say how much of each chapter was read. |
| CC2 | Martin, *Clean Code*, 2nd edition (Addison-Wesley), EPUB, ISBN 9780135398548, supplied by the owner on 2026-12-03 and again on 2026-12-15. "CC2 7" means chapter 7, and "CC2 Appendix" means the appendix, "The Clean Code Debate". A source key names the section heading that contains the words. [checked]: the author of this file read the cited chapters on 2026-12-15, and a script found every quoted phrase of the Martin rows in the book's text, except the two blog quotes named above. The script matched without regard to letter case, curly quotes, and line breaks. The Gaps say how much of each chapter was read. |

The eleven books were supplied by the owner as EPUB files and read on 2026-12-15. For each book, two extractor lanes, one Claude and one Codex, read the book and wrote its positions. A reconciler matched the two lanes' rows and wrote the book's `positions.md`. A script found every quoted phrase of each book's `positions.md` in the book's text and reported no quote over 15 words. The check was run again on the copies in the repository on 2026-12-16: 2,272 phrases in the eleven books, none missing, none over 15 words. In a source key, "ch 2" means chapter 2, and the section title and its anchor follow it. Each book has one key. The read record of a book is `sources/ask-the-gang/books/<book>/ledger.md`, which lists the documents each lane read, and `reconcile.md` in the same folder, which matches the lanes' rows.

| Key | Source | Folder under `sources/ask-the-gang/books/` |
|---|---|---|
| CLP | Jort Rodenburg, *Code like a Pro in C#* (Manning Publications, 2021). [checked] | `code-like-a-pro-csharp` |
| FLC | Christian Clausen, *Five Lines of Code: How and when to refactor* (Manning Publications, 2021). [checked] | `five-lines` |
| GCBC | Tom Long, *Good Code, Bad Code* (Manning Publications, 2021). [checked] | `good-code-bad-code` |
| ODSG | Matthias Noback, *Object Design Style Guide* (Manning Publications, 2020). [checked] | `object-design-style-guide` |
| PWT | Vlad Riscutia, *Programming with Types: Examples in TypeScript* (Manning Publications). [checked] | `programming-with-types` |
| RELS | Chris Birchall, *Re-Engineering Legacy Software* (Manning Publications). [checked] | `reengineering-legacy` |
| CTF | Mark Seemann, *Code That Fits in Your Head* (Addison-Wesley, 2022). [checked] | `seemann-ctfiyh` |
| SGS | Marco Faella, *Seriously Good Software: Code that works, survives, and wins* (Manning Publications, 2021). [checked] | `seriously-good-software` |
| SOOD | Maurício Aniche, *Simple Object-Oriented Design* (Manning Publications). [checked] | `simple-oo-design` |
| SMT | Tomasz Lelek and Jon Skeet, *Software Mistakes and Tradeoffs* (Manning Publications, 2022). [checked] | `software-mistakes-tradeoffs` |
| STC | Sedat Kapanoglu, *Street Coder* (Manning Publications, 2022). [checked] | `street-coder` |

## Gaps

No position rests on a source in this list.

- **The books.** Fowler's *Refactoring* was not read. Ousterhout's *A Philosophy of Software Design* was read in full on 2026-12-15 (key APOSD).
- **Farley.** Chapters 9 to 13 of his book were read in part: the sections that the positions cite, and a search of chapters 9 to 14 for function length, parameters, and names. The other chapters were not read. Four blog posts and a 2022 interview were read by a research agent before the book arrived. They agree with the book, and no position rests on them now.
- **Martin.** The second edition of *Clean Code* was first checked on 2026-12-03, in parts of eight chapters. It was read again on 2026-12-15.
  - Read in full, with each code listing of more than eight lines cut to its first eight lines: chapters 3, 4, 5, 7 to 13, 18, 19, 20, 23 to 27, and the opening of Part III.
  - Read in part: the appendix. Its introductions, every turn of Martin's in the sections on method length and on comments, the three summaries, and the closing remarks were read. Ousterhout's turns outside the summaries and the body of the section on test-driven development were not read. Martin's turns in "John's Rewrite of PrimeGenerator", "A Tale of Two Programmers", and "Bob's Rewrite of PrimeGenerator2" were read only after the review below. They state no position on a type or a function. On comments they add three sentences. M9 now holds two: the one on Javadocs that the review found, and that he trusts a comment only if the code validates it. The third, his dislike of a description or a `@param` that is obvious from the signature, is left out.
  - Searched by keyword and not read: chapters 1, 2, 6, 14 to 17, 28 to 37, Part IV, and the afterword. The search covered getters and setters, DTOs and data structures, interfaces, static members, null, exceptions, inheritance, arguments, responsibility, cohesion, coupling, encapsulation, abstraction, and immutability. It missed one: chapter 6 says that protected variables should be avoided, and the review below found it. M28 holds it. Chapter 6 is still not read in full; only the paragraph that M28 cites and its section were read.
  - Not read: chapters 21 and 22, the prefaces, and the foreword. Jeff Langr wrote chapter 21 and Brett Schuchert wrote chapter 22.
  - Other writers' chapters. Chapters 13 (Jeff Langr) and 26 (James Grenning) were read and no row rests on them. Chapter 13 says that tiny classes with one to three methods are fine, and chapter 26 says to wrap third-party code in an adapter. An answer must not give either as Martin's position. In chapter 13 Martin adds one note, that over-small classes are "one of John Ousterhout's fears". Chapter 18 carries the byline "by Kent Beck" in this EPUB. Its text says that it is an excerpt from *Clean Craftsmanship*, which is Martin's book, and it speaks of "Kent Beck and I". This file reads it as Martin's text. That reading is [own].
  - What changed. The read confirmed M1 to M12 and moved M3 to M6 onto the book: chapter 27 holds M3 and M4, chapter 24 holds M5, and chapter 19 holds M6. M2 lost the blog sentence on database rows and gained the book's sentence on what an ORM loads. M9 first lost "only when absolutely necessary", because the appendix sections that were read do not hold it. The review below found the phrase in an appendix section that had not been read, and M9 now quotes it for Javadocs. M13 to M27 are new. M28 and M29 were added after the review below, at the owner's decision.
  - Left out. The Common Closure and Common Reuse principles and the stability metrics of chapter 20 are about deployable components, not types. The rule to keep one class in one source file is Langr's. The comment rules of chapter 5 beyond M9 are not positions on a type, a function, or a name, except the one on a pattern's canonical names, which M29 holds.
- **Feathers.** Read on 2026-12-15. Chapters 16, 17, 20, 22, 23, and 24 were read in full. Chapters 8, 10, 14, and 21 were read with each code listing of more than six lines cut to its first two lines. In chapters 6, 7, 9, 11, 12, 15, 18, and 25, only the cited paragraphs, the paragraphs around them, and the paragraphs that a keyword search found were read, not whole sections. The search covered responsibility, encapsulation, names, prefixes, abbreviations, getters and setters, globals, static methods, null, and method and class size. Chapters 1 to 5, 13, and 19, the preface, and the glossary were not read. By their titles, chapters 1 to 5 cover changing software, feedback, sensing and separation, seams, and tools, chapter 13 covers which tests to write, and chapter 19 covers code that is not object oriented. Any of them could hold a position. Chapters 16, 23, and 24 added no position. Chapter 16 is about ways to understand code, chapter 23 is about ways to edit without errors, and chapter 24 is about morale. These things were read and left out of the positions: the names of test classes in chapter 18, the dependency-breaking techniques of chapter 25, the sprout and wrap techniques of chapter 6, the advice in chapter 16 to delete unused code, and the Preserve Signatures practice of chapter 23. Feathers presents the techniques of chapters 6, 23, and 25 as steps for code without tests. Deleting unused code is not a position on a type, a function, or a name.
- **The eleven books.** Each book's `ledger.md` lists the documents of the book and whether each lane read it in full. A document counts as read when either lane read it in full. The ledgers, not this file, hold the gaps of each book.
- **Aspects.** The aspect that a position is filed under is the extractors' reading. On 2026-12-16, 62 positions mentioned a name and were not filed under Names. The search covers all aspects, so the filing does not hide them. No one has reviewed those rows.
- **Beck, deferred.** The owner deferred Beck on 2026-12-03. Only two of his sources could be read: Fowler's page on Beck's design rules, which is Fowler's account, and "Mastering Programming" (https://newsletter.kentbeck.com/p/mastering-programming). His Medium essay "What To Tidy" and the O'Reilly pages of *Tidy First?* refused the fetch (HTTP 403), and the C2 wiki pages returned no text. Reopen Beck when the owner supplies text from *Implementation Patterns*, *Smalltalk Best Practice Patterns*, or *Tidy First?*.
- **Booch, deferred.** The owner deferred Grady Booch on 2026-12-17. No text of his own could be read. No Booch book is in the owner's book folder. His 1986 paper "Object-oriented development" (IEEE Transactions on Software Engineering, doi 10.1109/tse.1986.6312937) is behind a paywall, and only its abstract was read. A lecture page (https://atomicobject.com/oo-programming/oo-quality) lists his five measures of class quality, coupling, cohesion, sufficiency, completeness, and primitiveness, and cites no Booch book; it is another writer's account. A university copy of the second edition of *Object-Oriented Analysis and Design with Applications* was not fetched. Faella's and Aniche's books mention Booch, and those are accounts too. Reopen Booch when the owner supplies text from *Object-Oriented Analysis and Design with Applications*. The third edition (2007) names co-authors, so the owner then decides whose voice counts, as for Lelek and Skeet.
- **Ousterhout.** The book closes the two gaps that the lecture pages left: getters and setters (O19) and how many exceptions an interface may expose (O7). Some paragraphs of the PDF's OCR text are garbled; no quote comes from one unless a page image was checked. The wrap-up slides for winter 2023 could not be read as text.
- **The patterns.** No source read here names Mediator, MediatR, Blazor, or code-behind. The list "Positions that speak against a pattern" in `index.md` is [own].

To add a position, read its source, add the row with a new id to its file in `sources/ask-the-gang/`, add the source here with its read date, mark it [checked] or [reported], and run the builder.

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

An eleventh blind run on 2026-12-15, two fresh Sonnet agents at the default effort, ran cases 1, 2, 4, 6, 7, 10, and 11 after the Martin rows were rewritten from the full read of *Clean Code*. The agents read `SKILL.md` and `positions.md`, and did not read the cases. Six matched, and case 10 matched in part.

- Case 4. The Martin cell was Keep (M17), the Ousterhout cell Keep (O7), the Feathers cell Keep (W16), the Fowler and Farley cells said "no stated position", and the verdict was "agree".
- Case 10. The Martin cell was Change (M13), the Feathers cell Keep (W21), the verdict was a split of Martin against Feathers with no S id, and the pick kept the prefix from the precedent. The run added a second decision row for the Depends cells on whether "Reader" is a domain term, where the case expects one row.
- Case 11. The Martin cell on the Type row was Change (M24): `Total` becomes a formatted string. The run cited no rule from another writer's chapter.
- Case 1. The Martin cells on the request and the response cited M2 and M24, and the `OrderLineDto` row showed S3.
- Case 6. The Martin cell cited M7 and M20, and said that a move to a class fits the convention. The pick followed the convention.
- Case 2. The Martin cell on `ApplyFilterAsync` was Keep (M11). The Martin cell on the Type row of `InvoiceRowViewModel` was Depends (M24), on whether `Total` is a formatted string.
- Case 7. The Martin cell was Keep (M8, M10). The Ousterhout cell cited O9 and O10, where the case names O8 and O9.

Cases 3, 5, 8, and 9 were not run after the Martin rows changed.

Still open from the eleventh run:

- M14 lists the noise words Manager, Processor, Data, and Info. Both agents asked whether `Dto`, `State`, and `ViewModel` are noise words, and both chose Keep on M10 or M24. No case tests it.
- In case 11 the Martin cell is a Change about formatting, and the Farley and Feathers cells are Keep about the role of the type. The run wrote "split" for cells that answer different questions. Step 4 has no rule for that.

A review on 2026-12-15 by two reviewers, Claude Opus and Codex gpt-6.3-astra, each at medium effort, ran commands against the book's text and the three files that the Martin rewrite changed. Thirteen findings held when their commands were run again. The owner then decided the fixes one at a time. Each entry below says whether it is fixed.

- A statement in the Gaps above is false. The book's appendix holds "only when absolutely necessary", in Martin's turn under "John's Rewrite of PrimeGenerator": he writes Javadocs "only when absolutely necessary". That section was not read. Both reviewers found this. Fixed: the Gaps are corrected, and M9 holds the sentence.
- M23 leaves out one of Martin's conditions for a `switch`: it sits in a concrete module such as `main`. Both reviewers found this. Fixed.
- The source key of "should hide the implementation" in M8 names the section Nameable. The words are under Descriptive. Both reviewers found this. Fixed.
- M27 leaves out half of the book's definition of a pure function: its behavior depends on nothing other than its arguments. Fixed.
- M21 and the paragraph after the splits say that Martin's module is one class or several. The book adds "or no classes at all". Fixed.
- M18 states the order of functions without the book's footnote: a language that needs a declaration before its use reverses the order. Fixed.
- M2 says that getters and setters "add nothing". The book says "usually". Fixed.
- M6 cites the Stable Abstractions Principle of chapter 20, and its first quote is also under the Common Reuse Principle there. The Gaps leave both out as rules about deployable components. Fixed: M6 no longer cites chapter 20 and no longer says to depend in the direction of abstraction.
- Chapter 18 carries the byline "by Kent Beck", and M21, M25, M26, and M27 cite it. The chapter says that it is an excerpt from Martin's *Clean Craftsmanship*, and it speaks of Beck in the third person. `positions.md` did not say so. Fixed: the Martin section of `positions.md` and the rule row above now say so.
- The Gaps do not list the appendix section "A Tale of Two Programmers", which has turns of Martin's.
- The Gaps say that the comment rules of chapter 5 hold no position on a name. Chapter 5 says that a Singleton accessor keeps the pattern's canonical name, which ends in `Instance`. Fixed: M29 holds it, at the owner's decision.
- The Gaps say that the keyword search found no new position in chapter 6. Chapter 6 says that "protected variables should be avoided". Fixed: M28 holds it, at the owner's decision.
- Case 10 expects one decision row. The facts do not say whether "Reader" is a domain term, so F11 and D10 give Depends cells and a second row. The eleventh run wrote that second row. Fixed: the case now says that "order reader" is a term that developers and business users share.

A twelfth blind run on 2026-12-15, one fresh Sonnet agent at the default effort, ran cases 1, 7, and 10 after the review's fixes. Cases 7 and 10 matched. In case 10 the Fowler and Farley cells were Keep on the new fact, and the decisions had one row. Case 1 matched in part and is open:

- The Martin cell on the Type row of `OrderLineDto` was Depends (M2, M3), on whether the DTO crosses an architectural boundary. The case expects Keep (M2). The eleventh run wrote Keep on the same facts. The facts say that the DTO stays in the process, and do not say whether it crosses a boundary between layers.
- The Ousterhout cell on that row was Change (O1), which is the stretch of O1 to a data-only class that earlier runs showed. With Fowler's Change, the verdict was "agree" and not the S3 split.
- The run cited M29 for the affixes `Handler`, `Request`, and `Response`, as names that the Mediator pattern gives. M29's example is the Singleton accessor. The cells were Keep, so no outcome changed.
- The run cited M14 for a Change on the name `OrderLineDto`, because it differs from `OrderLine` only by `Dto`. This is the open point about noise words above.

Case 1 then gained a fact, at the owner's decision: `GetOrderResponse` holds a list of `OrderLineDto`, and the handler returns the response from the application layer to the endpoint in the web layer. The DTO stays in the process, so F4 still applies, and it crosses a boundary between layers, so M3 applies.

A thirteenth blind run on 2026-12-15, one fresh Sonnet agent at the default effort, ran case 1 after that edit and matched it. The Type row of `OrderLineDto` was an S3 split: Fowler Change (F4), Martin Keep (M2, M3), Farley Keep (D6). The Ousterhout cell and the Feathers cells on the three data types said "no stated position". F4 on the request and the response was under the table. The run again cited M29 for the pattern's affixes and M14 for a Change on the name `OrderLineDto`. Case 1 has one run after its last edit. Cases 2, 4, 6, and 11 were not run after the review's fixes, and cases 3, 5, 8, and 9 were not run after the Martin rows changed.

A fourteenth set of blind runs on 2026-12-15, four fresh Sonnet agents at the default effort, ran cases 2, 4, 6, and 7 after Ousterhout's rows were rewritten from the book and O11 to O41 were added. The agents did not read `evals/cases.md`, this file, or the survey files.

- Case 2 matched. The new rows appeared in cells: O17 on the three parameters of `ApplyFilterAsync`, O37 and O41 on the names, and O25 on the view model. O19 was not applied to the view model or the state class. The Ousterhout cell on the Type row of `InvoicesState` was Change (O1, O24), which merges a class of three properties into the code-behind. That is again a stretch of O1 to a data-only class, and the case does not test it.
- Case 4 matched. Ousterhout Keep (O7), Martin Keep (M17), Feathers Keep (W16), Fowler and Farley "no stated position", verdict "agree", no decisions.
- Case 6 matched. The row was an S1 split, Ousterhout Keep (O6) with the four shared locals as the observation, Martin Change (M7), Feathers Change (W13) and not W14. Each Change that adds private helpers was marked against `docs/conventions.md:22`, and the pick followed the convention.
- Case 7 matched except for the Feathers cell. The row was an S2 split: Martin Keep (M8), Fowler Keep (F11), Ousterhout Change (O9, O10, with O37 on the predicate form). The Feathers cell was Depends (W23), on whether the body reads only `orderLine`, where the case expects Change (W23). No Feathers row changed in this edit, and the tenth run gave Change. One run cannot show whether this is variance or a gap in the case's facts.
- Case 10 was run once more, blind, after an interrogate review argued that O30 and O41 pull its Ousterhout cell in opposite directions. It matched: Feathers Keep (W21), Martin Change (M13), Ousterhout Keep (O30) beside Feathers, a split with Martin on one side, one decision row, and a pick that keeps the prefix from the repository's precedent. O41 was not applied to the prefix.

On 2026-12-16 the skill grew from 5 to 16 authors. The records of that work are in the owner's work folder, outside the repository. `phase2\results.md` there holds the measurements, `phase2\earn-its-place.md` the ledger, `phase2\interrogate-report.md` the review, and `phase2\plan.md` the owner's decisions.

- **Measured.** Four structures were measured on Claude Sonnet and Codex gpt-6.3-astra, both at medium effort: one file, one file per author and aspect, a helper agent per author, and a search script. The search script, the structure of this skill, ran 11 cases (01, 04, 07, 13, and 15 to 21) on each host. It had 9 matches, 1 partial (case 07), and 1 miss (case 20) on Sonnet, and 10 matches and 1 partial (case 20) on Codex. No run cited an id that does not exist or an answer from memory. Matches on cases 01, 04, and 15 rested on defects in those cases, which are now fixed.
- **Cost.** On Sonnet a search run cost about as much as a run of the five-author skill. On Codex the total input was 1.4 to 3.1 times higher, and the uncached input 0.65 to 0.80 times, on cases 01, 04, and 07 (interrogate correction to `results.md`).
- **Changed after the runs.** The search covers all aspects, which closes the cause of the case 20 failures. Each author has one bullet in a row. The interpreter order, the one search per command, the cap that holds its notices, and the full names for `--author` came from the interrogate review. The prototype ran from its own folder with the path to `SKILL.md` given in the prompt. This skill gives the script's path from its own folder.
- **Not run.** No case has run blind on this `SKILL.md`. Cases 2, 3, 5, 6, 8 to 12, 14, and 22 have never run on 16 authors. No run has shown that the path `<skill dir>/scripts/find_positions.py` resolves on each host when the working folder is a user's project.

A blind run of all 22 cases on 2026-12-16, on Claude Sonnet and Codex gpt-6.3-astra, is graded in the owner's work folder, `phase3\grades-sonnet.md`. Sonnet had 13 matches, 7 partials, and 2 misses. Every Codex run stopped, because no Python launcher could run in its sandbox. Fixed after the run: the search fallback in step 3, the rule that each row accounts for all 16 authors once, and the rule for quotation marks. Two case defects were fixed:

- Case 06: the facts now say that only the parse part writes the four locals, and that each part is one level below `Handle` and has a name, which is meant to close a Martin Depends on M7. A Martin Change that leads with M20, a move to a class, is not closed: no fact about `Handle` rules it out.
- Case 17: the facts now say that the business calls an order line an item, which is meant to close a Martin Depends on M10.
- Case 04, after the 2026-12-16 rerun: the facts now say that the interface comment of `Handle` documents the exception, which closes an Ousterhout Depends on O10.
- Case 06, after the 2026-12-16 rerun: the facts now say that validate and save each read and change all four locals. This replaces the earlier fact that only the parse part writes them, which let Ousterhout agree with Martin and removed the S1 split. The Martin bullet may cite M20 beside M7, and the Ousterhout bullet is Keep (O6).

No case has run blind after these fixes.

Still open after 2026-12-16:

- The stretch of O1 to a data-only class, from the runs above.
- Noise words: whether `Dto`, `State`, and `ViewModel` are noise words under M14. No case tests it.
- Whether a pick on a count of 16 authors moves away from what exists more often than with five. Case 04 tests the count rule, and no run has measured how often a count decides.

A noise test on 2026-12-16 ran cases 01, 07, 12, 15, 16, and 18 six times each on Sonnet, and is graded in `eval\noise\summary.md` of the owner's work folder. Its graders found three case defects, fixed after the test:

- Case 07: the Ousterhout bullet now cites O9, and may name O8, because only O9 asks for a comment and no run cited O8. A new fact, that the method reads only `orderLine`, settles Feathers on Change (W23) over Keep (W20).
- Case 01: every decision row now has a pick. Two replies left a row without one.
- Case 15: a pick now counts each option within one row only. One reply added Changes from two rows into one count.

The counts of Beck's and Farley's general positions are closed: Beck is deferred, and Farley's positions come from his book.

The cases and the skill have the same author.

## Review checks, 2026-12-16

The shared principles review requested blind evidence for the decision table. Fresh readers exercised all 22 cases with the checkout script and case inputs only. They applied the source rules in steps 3–5 and the shared decision and precedent principles. The counts varied with the additional positions each reader found.

- Cases 1, 12 and 15 covered nine rows for the same four parts. The readers counted each alternative within its row and kept objections to required parts outside the vote. They found S3 on the optional DTO.
- In case 4 one reader counted a nullable return and an optional wrapper together. Step 5 now separates edits to the caller as well as to the part. A fresh run counted six for the exception, three for the wrapper and one for nullable. Three depended on missing facts and three had no position.
- In 6 the convention at `docs/conventions.md:22` won over private helpers. In 7 the reader kept the domain term and counted shortening, moving and removing the repeated type separately. In 10 repository usage settled the interface prefix.
- A repeat of case 20 missed W18 after dropping `database` from an oversized search. Step 3 now requires checking omitted terms before calling an author silent. The query `implementation detail,database,storage,leak,what it does,how it` hit the cap with 79 positions. Searching `database` separately recovered all 79 distinct IDs across both searches. A fresh reader cited W18 and LON10.
- In a later run of 2 and 20, the searches missed F7 and W18. The script matches substrings. For Fowler, `arguments,parameters,filter` found no position and `parameter` found F7. Section 3 now recommends singular terms and the underlying mechanism. A fresh paired run found F7 for grouping dates and W18 and LON10 for removing the storage detail.
- Cases 3, 5, 8, 9, 11, 13 and 14 covered scope, proposed parts, objections and unavailable authors. Cases 16–19 used the repository examples for the picks. Cases 21 and 22 covered the async suffix and field names from a Type position.

## Review loop, 2026-12-17

The owner asked to batch costly author questions after related work converges. The [consultation rule](../../ask-the-wise/references/when-to-consult.md) also covers explicit requests, decisions that are about to become expensive to undo, and reuse. Blind [cases 12 and 13](../../drift-review/evals/cases.md) distinguished exploration from an agreed public contract.

## Author advice, 2026-12-17

The owner kept the full comparison for explicit invocation only. The [Codex policy](https://developers.openai.com/codex/skills/) and [Claude Code frontmatter](https://code.claude.com/docs/en/skills#control-who-invokes-a-skill) disable implicit invocation. The [search instructions](find-positions.md) serve both skills. The position IDs, sources, and comparison rules stay the same. See the [consultation checks](../../ask-the-wise/references/grounding.md#validation).
