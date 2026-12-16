# Positions: index

The authors whose positions an answer in the table may cite, the notes on their sources, and the known splits. `SKILL.md` step 3 reads this file first. All positions are in `positions.tsv`, one line per position and aspect, and `scripts/find_positions.py` prints the positions a row needs, each once, with every aspect it is filed under. A position that is not in that file is "no stated position". The Full name column holds the names that the script's `--author` accepts, besides the short name and each surname.

Each position states what the author wrote, in a paraphrase with short quotes. Each source has a key that `grounding.md` resolves to a URL or a book, and a read date. Words in quotation marks are the source's own words.

Every position here comes from its author's own text or speech. When a position comes from another writer's account of the author, mark it "account" in its row. `SKILL.md` step 5 does not count such a position in a pick.

## Authors

| Author | Full name | Id prefix | Type | Functions | Names |
|---|---|---|---|---|---|
| Fowler | Martin Fowler | F | 7 | 6 | 2 |
| Martin | Robert C. Martin, Uncle Bob | M | 15 | 11 | 7 |
| Ousterhout | John Ousterhout | O | 21 | 15 | 9 |
| Farley | David Farley | D | 8 | 6 | 1 |
| Feathers | Michael Feathers | W | 12 | 8 | 6 |
| Rodenburg | Jort Rodenburg | ROD | 47 | 34 | 16 |
| Clausen | Christian Clausen | CLA | 50 | 39 | 15 |
| Long | Tom Long | LON | 48 | 74 | 13 |
| Noback | Matthias Noback | NOB | 67 | 62 | 19 |
| Riscutia | Vlad Riscutia | RIS | 47 | 45 | 4 |
| Birchall | Chris Birchall | BIR | 24 | 11 | 6 |
| Seemann | Mark Seemann | SEE | 47 | 43 | 5 |
| Faella | Marco Faella | FAE | 43 | 46 | 12 |
| Aniche | Maurício Aniche | ANI | 69 | 46 | 15 |
| Lelek and Skeet | Tomasz Lelek, Jon Skeet | LEL | 65 | 54 | 5 |
| Kapanoglu | Sedat Kapanoglu | KAP | 51 | 49 | 18 |

## Notes on the authors

### Martin

A source key that starts with CC2 is the second edition of *Clean Code*. It gives the chapter and its section. "CC2 Appendix" is the book's copy of the debate between Martin and Ousterhout. The other keys are Martin's blog posts.

Chapter 4 is by Tim Ottinger and Martin, and it says "we". This skill counts the rows that cite it as Martin's own. Chapters 13 and 21 are by Jeff Langr, chapter 22 is by Brett Schuchert, and chapter 26 is by James Grenning. No row rests on those four chapters. Chapter 18 carries the byline "by Kent Beck". Its first paragraph says that it is an excerpt from Martin's book *Clean Craftsmanship*, and its text names Beck as another person. This skill counts the rows that cite it as Martin's own.

### Farley

All of Farley's positions come from *Modern Software Engineering*, chapters 9 to 13. The source key gives the chapter and its section.

### Feathers

All of Feathers' positions come from *Working Effectively with Legacy Code*. The source key gives the chapter and its section or boxed note. The book is about changing code that has no tests. When Feathers states a position only for that work, its row says so. The dependency-breaking techniques of chapter 25 are not positions. Feathers says that they "do not immediately make your design better".

### Rodenburg

All of Rodenburg's positions come from *Code like a Pro in C#*, source key CLP. The source key gives the chapter and its section.

### Clausen

All of Clausen's positions come from *Five Lines of Code: How and when to refactor*, source key FLC. The source key gives the chapter and its section.

### Long

All of Long's positions come from *Good Code, Bad Code*, source key GCBC. The source key gives the chapter and its section.

### Noback

All of Noback's positions come from *Object Design Style Guide*, source key ODSG. The source key gives the chapter and its section.

### Riscutia

All of Riscutia's positions come from *Programming with Types: Examples in TypeScript*, source key PWT. The source key gives the chapter and its section.

### Birchall

All of Birchall's positions come from *Re-Engineering Legacy Software*, source key RELS. The source key gives the chapter and its section.

### Seemann

All of Seemann's positions come from *Code That Fits in Your Head*, source key CTF. The source key gives the chapter and its section.

### Faella

All of Faella's positions come from *Seriously Good Software: Code that works, survives, and wins*, source key SGS. The source key gives the chapter and its section.

### Aniche

All of Aniche's positions come from *Simple Object-Oriented Design*, source key SOOD. The source key gives the chapter and its section.

### Lelek and Skeet

All of Lelek and Skeet's positions come from *Software Mistakes and Tradeoffs*, source key SMT. The source key gives the chapter and its section. Both authors count as the book's own voice.

### Kapanoglu

All of Kapanoglu's positions come from *Street Coder*, source key STC. The source key gives the chapter and its section.

## Known splits

A split is a point where two authors give different answers. S1 and S2 are stated in the written debate between Ousterhout and Martin. S3 is this skill's reading of the positions above, and no author states it as a disagreement. S4 is this skill's reading too, except for Martin's side: he names Ousterhout's "classitis" and disagrees with the charge (M21).

| Id | Point | One answer | Other answer |
|---|---|---|---|
| S1 | How far to split a function | Martin, M7: very small, one thing, extract while an extraction is meaningful. Fowler, F1: split where the intention needs a name, often after a few lines. Farley, D2 and D5: one method, one thing, and no method above 20 or 30 lines. Feathers, W13: long methods are quagmires, and removing duplication across classes leaves very small focused methods. | Ousterhout, O6: split only when the parts are not entangled, and prefer deep methods. Fowler, F3: some long methods are fine. |
| S2 | Long name, or short name with a comment | Martin, M8: the long name, most of all for a private method. | Ousterhout, O9 and O10: a precise name of a few words, with an interface comment, and no long method name in place of a comment. |
| S3 | A type that only carries data | Martin, M2, M3, and M24: a data structure is the right thing to pass across a boundary, and a view model is a plain object of strings and flags. Farley, D6: translate information that passes between modules. | Fowler, F4 and F5: a local DTO is harmful without a model mismatch, and a domain object without behavior is anemic. |
| S4 | How many types | Ousterhout, O1: a few deep classes, and no classitis. | Martin, M1, M6, M20, and M21: one reason to change for each module, small interfaces, a class inside every large function, and no added complexity from small classes. Farley, D2: each piece does one thing. Feathers, W1 and W2: one responsibility for each class, and many private methods often show another class inside the class. |

Feathers joins S1 and S4 by this skill's reading of W1, W2, and W13. He does not state a disagreement with Ousterhout.

Martin and Ousterhout agree on two points in the debate: code can be decomposed too far, and modular design is good. In the second edition of *Clean Code*, Martin adds that an extraction may not be worth doing when the entanglement is severe (M7). He also accepts Ousterhout's deep module, for a module of one class, several classes, or none (M21). That narrows S4 and does not close it: Martin still splits a large function into classes (M20), and Ousterhout's O1 speaks of one class.

Three authors say that names come from the problem domain (F11, M10, D10). Ousterhout asks for a precise name (O8). Feathers asks that the concepts in the code overlap with the concepts in the team's conversation (W20).

Ousterhout drops words that add no information (O41), and Martin keeps the affix that a pattern gives a part (M29). By this skill's reading that is no split: a pattern's affix tells the reader the part's role.

Martin and Feathers both leave the `I` prefix off an interface name (M13, W21). They differ where the code base already uses the prefix: Feathers keeps it there, and Martin's row states no such exception.

Two points are no split, by this skill's reading. A function is a command or a query (F9, M12, W15), and Fowler and Martin allow exceptions. Code that is easy to test is a sign of a sound design (M27, D11, W2).

## Positions that speak against a pattern

`SKILL.md` step 3 keeps a position out of the answers when it would remove a required part. These are three examples. They are applications by this skill, not statements by the authors about the named patterns.

- F4, on the request and the response of a MediatR slice, when they never leave the process.
- O1 and O3, on the handler of a MediatR slice, when its one method only passes the call on.
- D8, on required parts that must implement a third-party library's types, such as the request and the handler of a MediatR slice.

The same position is a Change answer on an optional part. F4 on a DTO that the pattern does not require is a Change. F8 on a state class beside a Blazor code-behind is a Change that merges the two.
