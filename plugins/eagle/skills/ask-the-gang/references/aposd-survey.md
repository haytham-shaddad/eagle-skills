# Find the wheel: books for an OOP, FP, and Naming extension of ask-the-gang

Date: 2026-12-15. Input: the books that Claude Code session `877fc43c` (Rider Air thread "Ask-the-gang book sources", 2026-12-04) recommended. This is a survey record. It makes no design decision. `earn-its-place` judges what is worth building.

Evidence labels: **Read**, meaning this session read the owning source. **Reported**, meaning a research agent read it and returned a summary. The fetch tool also summarizes pages, so every quote must be checked against the page. **Stated**, meaning recall or the earlier session's notes.

## 1. Need

People who use `ask-the-gang` to decide type, function, and naming questions inside a pattern (the owner, not stated whether others too) need author positions on OOP, FP, and naming that rest on book text someone has read, beyond the five current authors and their current sources.

## 2. Other products

The owner was not asked before the survey. No answer is recorded. The search found BookSummarizer (below) on disk. It is not the owner's answer. See question 1.

## 3. The five places

| # | Place | Result |
|---|---|---|
| 1 | Recorded decisions and gaps | **Found.** `ask-the-gang/references/grounding.md`, Gaps: *Refactoring* and *A Philosophy of Software Design* unread. M3 to M6 not checked against *Clean Architecture*. Beck deferred until text from *Implementation Patterns*, *Smalltalk Best Practice Patterns*, or *Tidy First?* is supplied. Only text the author of the file read counts (Read). |
| 2 | Repository docs and earlier agent notes | **Found.** `find-its-shape/references/grounding.md:10` cites *Refactoring* (Feature Envy, Shotgun Surgery) as "[unverified, book]". `bot-scout/references/grounding.md:29` cites one *Tidy First?* newsletter page as [reported] (Read). Session `877fc43c` holds the recommendation list (Read). A Codex thread of 2026-09-05 searched Seemann's blog during a code review; it is not about this need (Read). |
| 2 | Owner's files found by search | **Found.** EPUBs in `C:\Users\hshaddad\Downloads`: *Code That Fits in Your Head* (ISBN 9780137464357), and the three already used (*Clean Code* 2e, *Modern Software Engineering*, *Working Effectively with Legacy Code*). No other recommended book was on disk at the search (searched D:, Downloads, Documents, Desktop, OneDrive, depth 6). You later supplied a PDF of *A Philosophy of Software Design* in Downloads (Read). |
| 3 | Owner's other products | **Not searched.** No answer to step 2. Found by the disk search, to confirm: `D:\Corrupted\source\BookSummarizer` (Read, README). |
| 4 | Installed dependencies | **None found.** No installed skill or plugin outside eagle cites these books. Searched `~/.claude/plugins` and `~/.codex` (Read). |
| 5 | Outside sources | **Found.** Budget stated before the search: 30 primary sources. 30 fetched. Two gave no usable text (Sharvit appendix page, Beck newsletter home page). Reports: `wheel-informit.md`, `wheel-manning.md`, `wheel-others.md` in this folder (Reported). One more source, the *A Philosophy of Software Design* extract, was downloaded with your approval and read by this session. You then supplied the whole book as a PDF, also read (Read). |

## 4. Records

### Problem

| Output | Item | Evidence |
|---|---|---|
| Use case | Fill a cell for an aspect (Type, Functions, Names) of a pattern part from a position in the author's own words. | Read: `ask-the-gang/SKILL.md` step 3 |
| Use case | Close the recorded gaps: *Refactoring*, *A Philosophy of Software Design*, *Clean Architecture* for M3 to M6, Beck. | Read: `grounding.md` Gaps |
| Use case | Give FP positions. No current author has an FP-specific position except Martin M27 (purity). | Read: `positions.md` |
| Use case | Give naming positions for C# and .NET code. | Stated: the skill's own examples are MediatR and Blazor |
| Feature | Each position has an id, a source key, and a [checked] or [reported] mark. | Read: `grounding.md` |
| Term | "position", "split" (S1 to S4), "no stated position", "[checked]", "[reported]". | Read: `SKILL.md`, `grounding.md` |
| Challenge | General positions decide counts. Beck's and Farley's blog positions did this in dry runs. | Read: `grounding.md` Dry runs |
| Challenge | Most books are paid. Publisher previews show headings, not arguments. | Reported: all three reports |
| Limitation | The skill takes book text only when the owner supplies the book. | Read: `grounding.md` (Farley, Feathers, CC2 entries) |

### Solution: the wheels

**A. The 12 ranked picks of session `877fc43c`**

| # | Book | Publisher | Ebook | Free text found | Bears on (from a table of contents) | Positions seen | Label |
|---|---|---|---|---|---|---|---|
| 1 | Fowler, *Refactoring* 2e | InformIT | EPUB, PDF, watermark | refactoring.com catalog: names, sketches, JS; the entry read had no motivation prose | Table of contents on the store page shows first-edition titles, so it is unusable | None | Reported |
| 2 | Beck, *Implementation Patterns* | InformIT | EPUB, PDF, watermark | Two articles and a sample PDF, not opened | Class, State, Behavior, Methods; Intention-Revealing Name, Role-Suggesting Name, Composed Method | None | Reported |
| 3 | Martin, *Clean Architecture* | InformIT | EPUB, PDF, watermark | Sample chapter on the dependency rule, not opened | OOP, FP, SOLID chapters; Presenters and Humble Objects; Screaming Architecture. Nothing at function level | None | Reported |
| 4 | Beck, *Smalltalk Best Practice Patterns* | InformIT | EPUB, PDF, watermark | Sample pages with chapter 3, not opened | Composed Method, Intention Revealing Selector, Role Suggesting names, Getting and Setting Method | None | Reported |
| 5 | Noback, *Object Design Style Guide* | Manning | PDF, ePub, liveBook | liveBook openings and headings | Chapter 4: entities, value objects, DTOs, immutability, modifier names | 3 headings: prefer immutable objects; modifiers on mutable objects are commands; modifiers on immutable objects have declarative names | Reported |
| 6 | Seemann, *Code That Fits in Your Head* | InformIT | Owned EPUB | The whole book | Ch 5 Encapsulation, Ch 7 Decomposition, Ch 8 API Design, Ch 13 Separation of Concerns; practices: CQS, Count the Variables, Cyclomatic Complexity, 80/24 Rule, Functional Core Imperative Shell, Parse Don't Validate, X Out Names | Not read yet | Read (table of contents in the EPUB) |
| 7 | Clausen, *Five Lines of Code* | Manning | Not checked | liveBook chapter 3 | Chapter 3, Shatter long functions | 3 headings: Five lines; Either call or pass; if only at the start | Reported |
| 8 | Metz, *Practical Object-Oriented Design* 2e | InformIT | EPUB, PDF, watermark | Sample pages with chapter 3, not opened | Single responsibility, dependencies, interfaces, duck typing, inheritance, composition. No naming chapter. Ruby | None | Reported |
| 9 | Buonanno, *Functional Programming in C#* 2e | Manning | Not checked | liveBook chapter 4 | Chapter 4, Designing function signatures and types: custom types over primitives, honest functions, Unit over void | 2 sentences and 1 heading | Reported |
| 10 | Normand, *Grokking Simplicity* | Manning | Not checked | liveBook chapter 3 | Actions, calculations, and data | Definitions only, no rules | Reported |
| 11 | Martin, *Functional Design* | InformIT | EPUB, PDF, watermark | Sample chapter and pages, not opened; GitHub code | Immutability, Persistent Data, Statefulness, Types, Data Flow, SOLID, Design Patterns Review. Clojure | None | Reported |
| 12 | Sharvit, *Data-Oriented Programming* | Manning | Not checked | Appendix page returned its title only | Not evidenced | None | Reported |

**B. The other titles that session named for this need**

| Book | Publisher | Ebook | Free text found | Bears on | Positions seen | Label |
|---|---|---|---|---|---|---|
| Evans, *Domain-Driven Design* | InformIT | EPUB, PDF, watermark | Chapter 1, not opened | Language, model in software, domain object life cycle, Supple Design | None | Reported |
| Freeman and Pryce, *Growing Object-Oriented Software* | InformIT | EPUB, PDF, watermark | Chapter 2 online, page 1 of 7 read | Object-oriented style, Values and Objects, Tell Don't Ask, Handling Failure | 2 framing statements, no rule | Reported |
| Cwalina, Barton, Abrams, *Framework Design Guidelines* 3e | InformIT | EPUB, PDF, watermark | Microsoft Learn design guidelines, which reprint the **2nd** edition (Cwalina and Abrams) | Naming, Type Design, Member Design, Exceptions | 3 naming rules (2nd-edition text): readability over brevity, no Hungarian notation, semantic names over language keywords | Reported |
| McConnell, *Code Complete* 2e | Microsoft Press | EPUB, PDF, watermark | Sample chapter, not opened | No table of contents on the page | None | Reported |
| Hermans, *The Programmer's Brain* | Manning | Not checked | liveBook chapter 8 | Naming: abbreviations, name molds, bad names and bugs | 3 headings; they give reasons, not new rules | Reported |
| Long, *Good Code, Bad Code* | Manning | Not checked | liveBook chapter 5 | Descriptive names, comments, line count | 3 headings: descriptive names; don't fixate on lines of code; readable even if longer | Reported |
| Ousterhout, *A Philosophy of Software Design* 2e | Yaknyam Press (copyright page of the extract) | "Electronic form" on Amazon | Free extract PDF (20 pages), and your own PDF of the whole book; both read in full | All 22 chapters. See the two sections below | A1 to A12, B1 to B40, N1 to N13 | **Read** |
| Beck, *Tidy First?* | O'Reilly | Not checked (403) | Newsletter teaser "Explaining Variable", paid, not book text | Not read | 1 from the newsletter | Reported |
| Wlaschin, *Domain Modeling Made Functional* | Pragmatic Bookshelf | PDF, epub, mobi; no DRM statement | "Modeling Complex Data" excerpt read; three more excerpts listed | Types, Functions, Result errors, ubiquitous language, DTO translation, CQS. F# | 3: separate types when experts distinguish them; workflows as function types, named types over tuples, dependencies as parameters; Result and Async in the signature | Reported |
| Boswell and Foucher, *The Art of Readable Code* | O'Reilly | EPUB at a library distributor | None | Not read (403) | None | Reported |

**C. Wheels that are not books**

| Wheel | What it offers | Limits | Label |
|---|---|---|---|
| BookSummarizer (`D:\Corrupted\source\BookSummarizer`) | Takes a PDF or EPUB and writes per-chapter summaries, patterns, anti-patterns, checklists, and agent skills, attributed to source chapters | Writes summaries "in the author's voice", not quoted positions with ids. Only *Modern Software Engineering* is in its `books` folder. Its last commits switch generation to "local AI heuristics" and log EPUB trials. Whether it serves this need is a question | Read (README, folder listing, `git log`) |
| refactoring.com catalog | Fowler's refactoring names and sketches, free | The entry read has no motivation prose | Reported |
| Microsoft Learn Framework Design Guidelines | Free naming, type, member, and exception rules for .NET | 2nd-edition text; for public library APIs | Reported |
| GitHub `lamb/a-philosophy-of-software-design` (owner's suggestion, 2026-12-15) | Markdown text of 21 chapters with figures and cover, built as a GitHub Pages site. Titled "2nd Edition" | **Not usable as a source.** (1) No license, and no statement of the author's permission. The book's copyright page forbids reproduction without the author's written permission, and the author offers only the 20-page extract free. (2) Its edition is not established. Its chapter 6 lacks the 2nd edition's opening paragraph and says "new module" where the 2nd-edition extract says "new class". Its "Decide What Matters" file is a heading only. Last push 2022-11-16 | Read (repository metadata, file tree, README, index, the chapter 21 file, the first 700 characters of chapter 6). No other chapter was read |
| Manning liveBook previews | Chapter openings and section headings, free | Headings without arguments | Reported |

### A Philosophy of Software Design, 2nd edition: the free extract

Read on 2026-12-15 by this session, from page images. **Read.**

- **File.** `https://web.stanford.edu/~ouster/cgi-bin/aposd2ndEdExtract.pdf`, 13,922,391 bytes, downloaded with your approval to `dl-aposd\aposd2ndEdExtract.pdf` in this folder. It has no text layer, so `scripts\render-pdf.ps1` rendered its 20 pages to `aposd-pages\` with the Windows PDF API. Copyright page: Yaknyam Press, Second Edition (v2.0), July 2021, ISBN 978-1-7321022-2-4.
- **Contents.** Chapter 6, "General-Purpose Modules are Deeper", pages 39 to 49, whole. Section 9.8, "A different opinion: *Clean Code*", and 9.9, page 76. The end of section 12.5 and section 12.6, "A different opinion: comments are failures", pages 99 to 100. Chapter 21, "Decide What Matters", pages 171 to 174, whole.
- **Limit.** The quotations of Martin in 9.8 and 12.6 are Ousterhout's account of the first edition of *Clean Code*. They are not Martin's words for this skill, which cites *Clean Code* 2e for him.

Positions in the extract, compared with the current Ousterhout rows. Paraphrased; take the exact words from the page.

| # | Aspect | Position | Page | Against the current rows |
|---|---|---|---|---|
| A1 | Type | "Somewhat general-purpose": the module's functionality reflects today's needs, and its interface does not. The interface is general enough for several uses and still easy to use today. | 6.1, p. 40 | Book source and detail for O4, which rests on the lecture notes |
| A2 | Type, Names | Define a class's API in terms of its own basic concepts, not the higher-level operations its callers build. The example uses a generic `Position` type in place of `Cursor`, which reflects one user interface. | 6.3, p. 42 | **New.** No row names a type after the callee's concept rather than the caller's feature |
| A3 | Functions | A method designed for one particular use is a red flag. Replace several special-purpose methods with one general method. Fewer methods help only while each method's signature stays simple. | 6.5, p. 44 | **New.** Near O3; no row has the "one use" test |
| A4 | Functions | Ask: is the API easy to use for my current needs? Much extra code at the call site is a red flag that the interface lacks the right functionality. | 6.5, p. 44 | **New.** The counterweight to A1 and A3 |
| A5 | Type | Separate specialized code from general-purpose code by pushing the specialization up, into top-level classes, or down, into implementations of a general interface. | 6.6, p. 45 | **New.** O5 pulls complexity down; A5 also pushes specialization up |
| A6 | Type | Separate general-purpose and special-purpose code for one mechanism. Special-purpose code for one mechanism may sit with general-purpose code for another. | 6.7, pp. 47 to 48 | **New.** A limit on A5 |
| A7 | Functions | Eliminate special cases: design the normal case so it handles the edge conditions, as an empty selection does in place of "no selection". | 6.8, pp. 48 to 49 | **New.** O7 covers exceptions only |
| A8 | Functions | Once a function is a few dozen lines, shortening it does little for readability. Too-small functions lose independence and must be read together. Depth before length. | 9.8, p. 76 | Book source for O6 and Ousterhout's side of S1 |
| A9 | Type, Functions | Decide to split or join modules by complexity: the best information hiding, the fewest dependencies, the deepest interfaces. | 9.9, p. 76 | Book source for O1 and Ousterhout's side of S4 |
| A10 | Names | Comments are not failures. Extracting a block into a method whose long name replaces a comment gives names that are cryptic and carry less information than a comment. | 12.6, p. 100 | Book source for O9 and S2. His example name begins "isLeastRelevant…", close to case 7 in `evals/cases.md` |
| A11 | Names | To choose a variable name, list words that relate to the variable and use the few that convey the most information. | 21 and 21.1, pp. 171 to 172 | Detail for O8 |
| A12 | Functions, Type | Minimize what matters: few parameters to construct an object, defaults for the common use. Arguments that most callers do not need are a mistake. Shallow classes often come from treating too many things as important. | 21.2 and 21.4, pp. 172 to 173 | **New.** No Ousterhout row on parameter count; D5 has a count, M11 an argument rule |

### A Philosophy of Software Design, 2nd edition: the whole book (your PDF)

Read on 2026-12-15 by this session, all 22 chapters, the preface, the index, and the two summary pages. **Read.**

- **File.** `C:\Users\hshaddad\Downloads\John K Ousterhout - A philosophy of software design (2021, JYaknyam Press).pdf`, supplied by you. A scan with an OCR text layer. Copyright page: Yaknyam Press, Second Edition (v2.0), July 2021, ISBN 978-1-7321022-1-7. The extract's ISBN ends in 2-4; both pages say Second Edition v2.0, July 2021, so the two ISBNs are probably two formats of one edition (not checked).
- **Method.** `pdftotext -layout`, split into one text file per chapter in `aposd-book\` in this folder. Working notes with page numbers: `aposd-notes.md` beside this file. The chapter text files were left in the session scratchpad and are not in the repository.
- **OCR limit.** Some paragraphs are garbled. Each one is listed in the notes. In every case the gist could be recovered from the text around it, but no quote may come from those paragraphs without a look at the page image (`scripts\render-pdf.ps1` renders pages). Chapter 6, §9.8 to 9.9, §12.6, and chapter 21 were read from the extract's page images; the PDF text of those pages was spot-checked and is consistent with them. Three rows that rest on garbled paragraphs, B5 (p. 158), B35 (p. 80), and B37 (p. 110), were checked against page images rendered from your PDF (`aposd-check\` in this folder) and match.
- **Paraphrase.** The positions below are paraphrased. Take exact words from the page before a row enters `positions.md`.

Positions in the rest of the book: B1 to B40 for Type and Functions, N1 to N13 for Names. The last column compares each with the current rows. **New** means that no Ousterhout row (O1 to O10) covers it. All of O1 to O10 and S1 to S4 were read; the other authors' rows were checked only by a keyword search, so a "meets" note can be missing.

**Type**

| # | Position | Section, page | Against the current rows |
|---|---|---|---|
| B1 | A module is any unit with an interface and an implementation: a class, and also a method or a function, a subsystem, a service. | 4.1, p. 20 | Scope for O1: depth applies to methods too |
| B2 | An interface has a formal part (the signature, with names and types of parameters, the return type, exceptions) and an informal part (behavior, call-order rules). Whatever a caller must know is interface. | 4.2, pp. 20 to 21 | Book source for O10 |
| B3 | An abstraction can fail two ways: it shows details that do not matter, or it hides details that do (a "false abstraction"). | 4.3, p. 22 | **New** as a test |
| B4 | Interfaces make the common case simple. Give the common behavior by default, and keep the switch for the rare case in a separate constructor or method so most callers never learn it. Red flag: Overexposure. | 4.7, p. 27; 5.7, p. 36 | Detail for A12 and O5 |
| B5 | Declaring a field private is not information hiding. Getters and setters expose a variable's nature and use as much as a public field. Avoid getters, setters, and any exposure of implementation data as much as possible; they are shallow methods. | 5.1, p. 30; 19.6, pp. 158 to 159 | **New.** Closes the getter gap that `grounding.md` Gaps records for the lecture pages. Agrees with M19. Whether it splits with F10 (Fowler is troubled that tell-don't-ask leads people to remove getters) is a question, below |
| B6 | Information leakage: one design decision in several modules, worst when it is not in any interface (two classes that both know a file format). Fix: merge the classes, or pull the knowledge into a new class only if it gets a simple interface. | 5.2, p. 31 | Book source for O2 |
| B7 | Temporal decomposition: structure that follows run order (read, modify, write) leaks. Design each module around the knowledge it needs, not the order of the steps. | 5.3, pp. 31 to 32; 5.10, p. 38 | Book source for O2 |
| B8 | Information hiding often improves when a class gets slightly larger: put all code for one capability together, and raise the interface level, one method for a whole computation in place of one per step. Not one class for the whole application. | 5.5, p. 34 | Book source for O1 and Ousterhout's side of S4 |
| B9 | Inside a class, let each private method hide something, and use each instance variable in as few places as possible. | 5.8, p. 37 | **New** |
| B10 | Expose what callers need: hiding information they need is the opposite mistake. | 5.9, p. 37; 10.9, pp. 89 to 90 | **New**, a limit on O2 and O7 |
| B11 | A decorator tends to be shallow. Before one, consider: add the feature to the class itself, merge it with its use case, merge it into an existing decorator, or make it stand alone. A wrapper fits when an external class must match another interface. | 7.3, pp. 55 to 56 | **New**. Meets W6 (a wrapper that only passes operations on) |
| B12 | A class's interface should differ from its internal representation. A line-based API over line storage is shallow; a character-range API over the same storage is deep. | 7.4, p. 56 | **New** |
| B13 | A module should have a simple interface more than a simple implementation; it has more users than developers. | Ch 8, p. 61 | Book source for O5 |
| B14 | Avoid configuration parameters: compute the value where you can, ask whether callers can choose better than the module, and give defaults. Pull complexity down only when it is related to the class, simplifies other code, and simplifies the interface. | 8.2 to 8.3, pp. 62 to 64 | Detail and limit for O5 |
| B15 | Code belongs together when it shares information, is used together both ways, falls under one simple concept, or cannot be understood without the other. Subdividing adds interfaces, management code, separation, and duplication. | 9 intro, pp. 65 to 66 | **New** criteria for S4 |
| B16 | Keep cursor and selection apart: a combined object was more awkward to use and implement. A small general `Position` type served both. | 9.5, pp. 70 to 72 | Example for A2 |
| B17 | Avoid generic containers such as `Pair<Integer, Boolean>`: define a class or struct for the use, with field names that say what each value is. Design for ease of reading, not writing. | 18.2, p. 151 | **New**. Meets Wlaschin's "named types over tuples" (Reported) |
| B18 | Declare a variable with the type it is allocated as (`List` declared, `ArrayList` allocated misleads about performance and thread safety). | 18.2, p. 151 | **New.** Can disagree with a .NET habit of declaring interface types; check before a cell uses it |
| B19 | Interface inheritance gives leverage: the more implementations an interface has, the deeper it is. | 19.1, pp. 153 to 154 | **New** |
| B20 | Implementation inheritance creates dependencies between parent and subclasses. Prefer composition with small helper classes. If you inherit, let the parent own its state; subclasses read it or go through parent methods. | 19.1, pp. 154 to 155 | **New** |
| B21 | Use a design pattern only where it fits; do not force a problem into one. | 19.5, p. 158 | **New** |
| B22 | Follow the conventions already in the code, and copy an existing example of a similar decision. Change a convention only with significant new information and a full migration. Do not force dissimilar things into one name or pattern. | 17.2 to 17.3, pp. 145 to 146 | **New for Ousterhout.** Meets M15 (follow the local convention) |
| B23 | The increments of development should be abstractions, not features. When a feature needs an abstraction, design it cleanly and somewhat general-purpose. | 19.2, pp. 155 to 156; 19.4, p. 157 | Context for A1 |

**Functions**

| # | Position | Section, page | Against the current rows |
|---|---|---|---|
| B24 | A method whose interface is no simpler than its body is shallow (`addNullValueForAttribute`, one line around `data.put`). Small modules tend to be shallow. Red flag: Shallow Module. | 4.5, p. 25 | Book source for O1 and O6 |
| B25 | Rules such as "split any method longer than N lines" (N as low as 10 or 20) give many shallow methods. | 4.6, p. 26; 9.7, p. 73 | Book source for Ousterhout's side of S1 |
| B26 | Return values, not internal structures: `getParams()` returning the internal map exposes the representation. Better `getParameter(name)` and `getIntParameter(name)`, which also hide the conversion. | 5.6, p. 35 | **New** |
| B27 | Methods with one signature are fine when each adds real function: a dispatcher, or several implementations of one interface. | 7.2, pp. 53 to 54 | **New**, a limit on O3 |
| B28 | A pass-through variable travels down methods that do not use it. Prefer a shared object, or a context object stored in the major objects and passed only to constructors. Context variables should be immutable. Globals are worse. | 7.5, pp. 57 to 59 | **New**. Meets W8 (globals are bad) |
| B29 | Every element (interface, argument, function, class) must remove more complexity than it adds. | 7.6, p. 59 | General test behind O3 |
| B30 | Extract repeated code into a method when the snippet is long and the new method has a simple signature; a one- or two-line snippet, or one tied to many locals, may not be worth it. Red flag: Repetition. | 9.3, pp. 67 to 68 | **New** |
| B31 | One-line logging methods in a separate class, each called once, added complexity. Put the log statement where the error is found. | 9.6, pp. 72 to 73 | **New** example |
| B32 | Length alone is rarely a reason to split. A method of several independent blocks can stay; blocks that interact should stay together. Long methods are fine with a simple signature. Each method should do one thing and do it completely, with a simple interface, and be deep. | 9.7, pp. 73 to 74 | Book source for O6. **Check O6:** it says the "one thing" rule is vague (from the debate); the book states a "one thing, completely" rule |
| B33 | Split by extracting a subtask when the child can be read without the parent and the parent without the child's body. Reading back and forth means the split was wrong. Red flag: Conjoined Methods. | 9.7, pp. 74 to 75 | Book source for O6 |
| B34 | Splitting one method into two that callers must both call rarely helps, and is wrong when callers pass state between them. Join methods to make one deep method, remove duplication or intermediate data, or simplify the interface. | 9.7, p. 75 | Book source for O6 |
| B35 | Exceptions are part of the interface. A class with many exceptions has a complex interface and is shallower. Throwing when unsure what to do passes the problem up. Define errors out (Java `substring` should clamp; Tcl `unset` should make sure the variable is gone), mask them low, aggregate them high (one handler; the exception carries its message), or crash for rare fatal errors. | Ch 10, pp. 77 to 90 | Book source for O7. Closes the gap that `grounding.md` Gaps records: no Ousterhout rule on how many exceptions an interface may expose |
| B36 | Write the interface comment and signature before the body. If a method or variable needs a long comment to be described completely, the design is suspect; if the interface comment must describe the implementation, the method is shallow. Red flag: Hard to Describe. | 13.5, p. 110; 15.2 to 15.3, pp. 132 to 134 | Book source for O10 |
| B37 | A method's interface comment gives its behavior, each argument and the return value with their limits, side effects, exceptions, and preconditions. Keep preconditions few. | 13.5, pp. 110 to 111 | Book source for O10 |
| B38 | For speed, put the common case in as few methods and checks as possible: three shallow methods with one signature became one method with one test. | 20.3 to 20.4, pp. 164 to 169 | Example for O3 and B24 |
| B39 | A handler in event-driven code says in its interface comment when it is called. Code that breaks what readers expect is documented at both ends. | 18.2, pp. 150 to 152 | **New** |
| B40 | A pass-through method does little except call another method with a similar signature. It makes the class shallower and ties the two classes together; it shows a muddled split of responsibility. Put the interface to a feature in the class that implements it, or expose the lower class, redistribute the work, or merge the classes. Red flag: Pass-Through Method. | 7.1, pp. 52 to 53 | Book source for O3 |

**Names**

| # | Position | Section, page | Against the current rows |
|---|---|---|---|
| N1 | One name for two kinds of thing caused a six-month bug (`block` for disk and file blocks). Use distinct names, and distinct types where you can, so they cannot be swapped. Do not settle for a name that is only "reasonably close". | 14.1, pp. 121 to 122 | Book source for O8. Distinct types: **new** |
| N2 | A name should create an image of the thing; ask what a reader would guess from the name alone. A name is an abstraction: keep what matters, drop the rest. | 14.2, pp. 122 to 123 | Book source for O8 |
| N3 | Names should be precise and consistent. The most common fault is a vague name: `getCount()` becomes `numActiveIndexlets`; `x` and `y` become `charIndex` and `lineIndex`. Red flag: Vague Name. | 14.3, pp. 123 to 124 | Book source for O8 |
| N4 | A boolean name is a predicate: `cursorVisible`, not `blinkStatus`. | 14.3, p. 124 | **New**. Meets M15 on predicates |
| N5 | Use `result` only for the value a method returns; elsewhere name what the value is. | 14.3, p. 124 | **New** |
| N6 | Two types with near-identical names (`socket`, `sock`) should get names that tell them apart and show how they relate. | 14.3, p. 125 | **New** |
| N7 | Short names such as `i` are fine when the whole use fits in view. A name can be too specific: `delete(Range selection)` should say `range`. | 14.3, p. 125 | Book source for O8's short names. Too specific: **new** |
| N8 | If a precise, short name is hard to find, the thing may lack a clean design; consider splitting it. Red flag: Hard to Pick Name. | 14.3, pp. 125 to 126 | **New** |
| N9 | Consistency: use the common name for its purpose always, never for anything else, and keep the purpose narrow. Distinguish with prefixes (`srcFileBlock`, `dstFileBlock`); `i` outer, `j` inner. | 14.4, p. 126 | Book source for O8 |
| N10 | Drop words that add nothing: generic nouns (`fileObject`), type information and Hungarian notation, and the class name repeated in a member (`fileBlock` in `File` becomes `block`). | 14.5, p. 127 | **New for Ousterhout.** Meets M13 (no encodings) |
| N11 | Against Go's very short names: `count` says more than `n`, and one short name reused for many things confuses. Readability is judged by readers, not writers. He agrees that a name should be longer the farther its uses are from its declaration. | 14.6, pp. 127 to 129 | Book source for O8. **Check O9:** the book argues for precise names over short ones; O9 ("prefers shorter names") comes from the debate, where the long names are method names that replace comments (A10) |
| N12 | Comment a variable with nouns, what it stands for, not with how code changes it. A comment that reuses the name's words adds nothing. Red flag: Comment Repeats Code. | 13.2 to 13.3, pp. 103 to 107 | Detail for O10 |
| N13 | Good names reduce comments but cannot carry everything: a declaration alone does not say whether `end` is inclusive. | 12.1, pp. 96 to 97 | Book source for O9, O10, and S2 |

Effect on the recorded gap: *A Philosophy of Software Design* is now read in full. The book gives a source for every Ousterhout row, O1 to O10, and for S1, S2, and S4. It closes two gaps that `grounding.md` records (getters and setters, B5; exceptions in an interface, B35). It adds 31 positions marked **New** in the A, B, and N tables. Two current rows need a check against the book: O6 and O9 (see B32 and N11).

### Where the 877fc43c notes came from

That session's descriptions of what each book adds, and its counts of 77 and 92 patterns, were from recall. It said so itself. They are **Stated** and not repeated here as findings.

### Overlap with existing positions (checked against `positions.md`)

- Noback "prefer immutable objects" meets F6. His command modifiers meet F9, M12, W15. His DTO kind meets M2 and the S3 split. No row covers names for modifiers on immutable objects.
- Clausen "Five lines" sits near F1 and is stricter than D5. He would join the S1 split on how far to split a function, opposite O1.
- Long's descriptive names meet M8 and stand against O9 (S2). His line-count heading stands against F1 and D5.
- Buonanno's custom types meet F6. No row covers honest functions or Unit over void.
- Normand's actions and calculations meet M27 and CQS (F9, M12, W15).
- Hermans on abbreviations meets W22.
- Wlaschin's Result in the signature has no current row; check it against Martin's position on errors before calling it a split.

## 5. Comparison

Rows are use cases. "Y" means the wheel has free or owned text that serves the use case now. "t" means only a table of contents or headings point to it. "-" means nothing found.

| Use case | Refactoring 2e | Impl. Patterns | Clean Arch. | SBPP | Noback | Seemann (owned) | Clausen | Metz | Buonanno | Normand | Functional Design | Sharvit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Type, OOP | t | t | t | t | t | Y | - | t | - | - | t | - |
| Type, FP | - | - | t | - | - | Y | - | - | t | t | t | - |
| Functions | t | t | - | t | t | Y | t | t | t | t | t | - |
| Names | t | t | t | t | t | Y | t | - | - | - | - | - |
| Close a recorded gap | Y (gap) | Y (Beck) | Y (M3 to M6) | Y (Beck) | - | - | - | - | - | - | - | - |

| Use case | Evans | GOOS | FDG | Code Complete | Hermans | Long | APOSD 2e | Tidy First? | Wlaschin | Readable Code | BookSummarizer |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Type, OOP | t | t | t | - | - | - | Y | - | t | - | ? |
| Type, FP | - | - | - | - | - | - | - | - | Y | - | ? |
| Functions | t | t | t | - | - | t | Y | - | Y | - | ? |
| Names | t | t | Y (2nd ed.) | - | t | t | Y | - | t | - | ? |
| Close a recorded gap | - | - | - | - | - | - | Y (gap) | Y (Beck) | - | - | ? |

Gaps the tables show:

- **Two sources are in hand:** the Seemann EPUB and *A Philosophy of Software Design* (your PDF, whole book). Every other wheel needs a purchase, a download, or a login before a position can be [checked].
- ***A Philosophy of Software Design* closes a recorded gap, and is the only read source that does.** It gives book text for O1 to O10, S1, S2, and S4, 31 positions no Ousterhout row has, and two rows to check (O6, O9).
- **FP Type has one usable free source**, Wlaschin's excerpt, and it is in F#.
- **Names has one usable free source**, the 2nd-edition Framework Design Guidelines text. *The Art of Readable Code*, the one book mainly about names, gave no text.
- **No wheel serves "close the Beck gap" for free.** The newsletter is not book text.

Terms. The glossary here is the skill's own vocabulary:

| Term in the skill | Term in a wheel |
|---|---|
| Type, "object or data structure" (M2) | Entity, value object, DTO (Noback, Evans, Wlaschin); data (Normand) |
| Functions, error reporting | Honest function (Buonanno); Result type (Wlaschin) |
| Functions, where to split | Composed Method (Beck); Either call or pass (Clausen); actions and calculations (Normand); Count the Variables (Seemann) |
| Names | Intention-revealing, role-suggesting (Beck); name molds (Hermans); X Out Names (Seemann) |
| (none) | Unit over void, Parse Don't Validate, Functional Core Imperative Shell: no term in the skill yet |

## 6. Questions for the owner

1. Which other products or legacy systems serve this need? Does BookSummarizer count, and should its output be allowed as a source, given that it writes summaries rather than quoted positions?
2. Answered 2026-12-15: propose all 65 (A1 to A12, B1 to B40, N1 to N13) and move O1 to O10 to the book as their source, through `earn-its-place` first. Earlier question, kept for the record: which of A1 to A12, B1 to B40, and N1 to N13 should enter `positions.md` as Ousterhout rows marked [checked]; should O1, O2, and O4 to O10 move their source to the book; and should O6 and O9 change where the book differs from the debate? That is a change to the skill, for `earn-its-place` first.
3. Which books will you buy or supply? *Code That Fits in Your Head* (EPUB) and *A Philosophy of Software Design* (PDF) are on disk now.
4. Should the 2nd-edition Framework Design Guidelines text on Microsoft Learn count as a book source for the 3rd edition, or only for the 2nd?
5. Answered 2026-12-15: you supplied a PDF of the book, and it is read. The GitHub copy stays unused. You confirmed that the PDF is a copy you bought.
6. Answered 2026-12-15: in the repository, as `ask-the-gang/references/aposd-survey.md`, with the chapter notes as `aposd-notes.md`. The chapter text files, page images, and scripts stay out of the repository.
7. Does B5 (avoid getters and setters) split with Fowler's F10, or answer a different question? And should O6 ("the one-thing rule is vague") and O9 ("prefers shorter names"), which rest on the debate, be reworded where the book says otherwise (B32, N11)? Answered 2026-12-15: reword O6 and O9 to match the book, keeping the debate as a second source; let `earn-its-place` decide whether B5 and F10 split.

## Items that are Reported or Stated

- All Section 4 rows from the outside search are **Reported**: the three agent reports in this folder. Each quote came through a summarizing fetch tool. The exceptions are the Seemann table of contents and *A Philosophy of Software Design* (the extract and your PDF), which this session read (**Read**). Quotes from garbled OCR paragraphs of the PDF need a check against the page image; the notes list them.
- The Manning "positions" are section headings. Their arguments were not visible.
- The *Refactoring* 2e table of contents on the store page shows first-edition titles.
- The earlier session's notes on what each book adds, and its pattern counts, are **Stated**.
- The leadership titles from that session's last two turns (Brooks, Martin's *The Clean Coder* and *Clean Agile*, Fournier, Reilly, Skelton and Pais, Marquet, Gupta, Osherove, Benhoff, Jones) were not surveyed. They answer a different question.

## 7. earn-its-place ledger (2026-12-15)

Line numbers in `grounding.md` and `positions.md` are those of the file after this change.

Plan judged: add the book's Ousterhout positions to `positions.md` as [checked] rows, move O1 to O10 to the book, reword O6 and O9, and decide whether B5 against F10 is a split S5. The owner asked that all 65 be proposed.

- **Agreed outcome.** Ousterhout's column rests on the book, and the two Ousterhout gaps that `grounding.md:83` records are closed. Source: the owner's answers of 2026-12-15 in section 6, and `grounding.md:71` and `:83`.
- **Profile.** Hardening: the skill works, and this moves its sources to a read book.
- **Release type.** Not recorded for the eagle plugin. Treated as GA. It changes no cost here.
- **Constraint.** Eval cases cite O1, O3, O7, O8, O9, and O10 by id (`evals/cases.md`). Keep the ids.
- All rows are functional, text changes, reversible at size S. No one-way door, so no second reader.

Hardening weights: Outcome 2, Simplest 2, Consequences 3, Carry 1.

| # | Decision | Gates and evidence | Now, add, remove, replace; flags | Persona notes | Net | Outcome | Sources |
|---|---|---|---|---|---|---|---|
| 1 | Rewrite O1 to O10 from the book. Keep the ids. Fold in the book rows that are their source or detail: A1, A8 to A11, B1, B2, B4, B6 to B8, B13, B14, B16, B24, B25, B29, B32 to B38, B40, N1 to N3, N7, N9, N11 to N13. Mark [checked], with section and page. Do nothing: the rows stay on the lecture notes and the debate. | Required: "do nothing" fails the agreed outcome. Constraint: keep ids. Verified | M (10 rows, quotes from the page), S, S, S; none | Senior: one home for each fact, not 30 near-duplicate rows beside O1 to O10 | 0.63 | **Build** | `grounding.md:71`; tables B and N above |
| 2 | Reword O6 and O9 to the book, keeping the debate as a second source. Update S2's Ousterhout side. | Required (owner, section 6, question 7). Verified | S, S, S, S; none | — | 0.63 | **Build** | B32 p. 74; N11 pp. 127 to 129; A10 p. 100; `positions.md:73`, `:76`, `:166` |
| 3 | Add B5 as a new row: avoid getters and setters on a class that has behavior. | Required: closes a recorded gap. Verified; p. 158 checked against the image | S, S, S, S; none | Omission: without a scope line, cells stretch it to records and DTOs, as runs stretched O1 (`grounding.md:190`). The row says it does not apply to a data structure (M2, S3) | 0.50 | **Build**, with the scope line | `grounding.md:83` |
| 4 | Fold B35 into O7: exceptions are part of the interface, and many exceptions make a class shallower. | Required: closes a recorded gap. Verified; p. 80 checked | S, S, S, S; none | — | 0.63 | **Build**, inside row 1 | `grounding.md:83` |
| 5 | Add S5, B5 against F10. Do nothing: the Verdict column already marks "split" when the two cells differ on a row. | Optional. Redundant | S, S, S, S; none | Mid-level: a label for a split that the table already computes | -0.13 | **Cut** | `SKILL.md` step 4.1; `positions.md:22` |
| 6a | Add N4 (boolean names are predicates) and A12 (few parameters, defaults). Each would change an Ousterhout cell in an eval case | Optional. Verified (cases 2 and 7) | S, S, S, S; none | Adding them also changes expected cells in cases 2 and 7 | 0.13 | **Defer** | `evals/cases.md` cases 2, 7 |
| 6b | Add the rows that have a pattern scenario but no case: A2 to A7, B3, B9 to B12, B15, B17, B19, B20, B26 to B28, B30, B31, B39, N5, N6, N8, N10 | Optional. Plausible: each names a part it could fit, such as a MediatR pipeline behavior (B11) or a tuple returned from a handler (B17) | S each, S, S, S; none | Senior: the skill reads every row on every run, so a row should earn its place in a real table | 0.00 | **Defer** | Tables A and B above |
| 6c | Add B21 (use patterns only where they fit), B22 (follow conventions), B18 (declare the type you create) | Optional. B21 is Redundant: the pattern is a given (`SKILL.md` intro). B22 is Redundant: conventions are `find-its-shape` step 5 and `SKILL.md` step 4.2. B18 is Speculative: no pattern part to apply it to | S, S, S, S; none | Mid-level: rows that no cell can use | -0.25 | **Cut** | `SKILL.md` intro, step 4.2 |
| 7 | Omission. `grounding.md`: add a source key for the book, rewrite Gaps at `:71` and `:83`, and mark the Ousterhout rows [checked] | Enabler. Verified | S; none | Senior: the file says where each position comes from | 0.50 | **Build** | `grounding.md:1` to `:5` |
| 8 | Omission. Any quote taken from a garbled OCR paragraph is checked against a page image before it goes into a row | Enabler. Verified (the notes list the garbled paragraphs) | S; none | Novice: copies the OCR text | 0.38 | **Build**, inside row 1 | `aposd-notes.md` |
| 9 | Omission. `aposd-survey.md` and `aposd-notes.md` sit in `references/`, and their B and N ids are not position ids. Say in `grounding.md` that they are the read record and that no cell cites them | Enabler. Plausible: a run could cite B5 or N4 from the survey | S; none | Novice: cites the nearest file | 0.38 | **Build** | `SKILL.md` step 3 |
| 10 | Omission. Rerun the eval cases whose Ousterhout cells change: 2 (B5 scope), 4 (O7), 6 (O6), and 7 (O9, S2). Use blind runs, as `grounding.md` logs them | Enabler. Verified | M (four fresh agent runs); none | Senior: the change is proven only by the cases that read it | 0.50 | **Ask** (cost M) | `grounding.md:131` to `:196` |
| 11 | Omission. Recheck "Positions that speak against a pattern" after O1 and O3 are rewritten | Enabler | S; none | — | 0.38 | **Build**, inside row 1 | `positions.md:182` to `:187` |

Deferred, with the assumption that makes waiting safe:

- **6a, 6b.** No table run on a real slice reaches a part where the row would turn an Ousterhout cell from "no stated position" into Keep or Change. When one does, add that row from this record; the page cite is ready. This differs from the owner's pick "all of them": see the decision table in the reply.

Asks:

- **Row 10.** Recommend yes: run cases 2, 4, 6, and 7 after the edits.
- **Rows 6a and 6b against the owner's "all".** Recommend Defer.

**Owner decision, 2026-12-15:** "Add all 31". Rows 6a, 6b, and 6c are overruled. All 31 new positions are added: B5 (row 3), the 27 deferred rows, and the 3 cut rows. Correction to the count given in the reply: 27 rows were deferred, not 26. The B5 scope line (row 3) and the S5 cut (row 5) stand.
