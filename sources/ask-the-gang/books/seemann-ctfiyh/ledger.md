# seemann-ctfiyh: merged ledger

One line per body document of `extract\manifest.json`. A document counts as read in full when either lane read it in full. The Claude column is from the ledger in `positions-claude.md`. The Codex column is from the ledger in `positions-codex.md`.

| Doc | Title | Merged | Claude | Codex |
|---|---|---|---|---|
| 004 | Code That Fits in Your Head (half title) | read in full | read in full | read in full |
| 006 | Code That Fits in Your Head (title page) | read in full | read in full | read in full |
| 008 | To my parents (dedication) | read in full | read in full | read in full |
| 009 | The future is already here (epigraph) | read in full | read in full | read in full |
| 011 | Series Editor Foreword | read in full | read in part: heading only; the foreword is not by the author, and no index term matched | read in full |
| 012 | Preface | read in full | read in full | read in full |
| 013 | About the Author | read in full | read in full | read in full |
| 014 | I Acceleration | read in full | read in full | read in full |
| 015 | 1 Art or Science? | read in full | read in part: headings and search hits (s015.5) | read in full |
| 016 | 2 Checklists | read in full | read in part: headings, s016.6, and search hits | read in full |
| 017 | 3 Tackling Complexity | read in full | read in part: headings, s017.5 to s017.12 | read in full |
| 018 | 4 Vertical Slice | read in full | read in full | read in full |
| 019 | 5 Encapsulation | read in full | read in full | read in full |
| 020 | 6 Triangulation | read in full | read in part: headings, s020.2, s020.3, s020.7, s020.8, s020.9 | read in full |
| 021 | 7 Decomposition | read in full | read in full | read in full |
| 022 | 8 API Design | read in full | read in full | read in full |
| 023 | 9 Teamwork | read in full | read in part: headings, s023.3, s023.11, s023.12 | read in full |
| 024 | II Sustainability | read in full | read in full | read in full |
| 025 | 10 Augmenting Code | read in full | read in full | read in full |
| 026 | 11 Editing Unit Tests | read in full | read in part: headings, s026.5 | read in full |
| 027 | 12 Troubleshooting | read in full | read in part: headings, s027.4, s027.7, and search hits | read in full |
| 028 | 13 Separation of Concerns | read in full | read in full | read in full |
| 029 | 14 Rhythm | read in full | read in part: headings; no index term matched | read in full |
| 030 | 15 The Usual Suspects | read in full | read in part: headings, s030.2 to s030.4, s030.8 to s030.12, s030.14 | read in full |
| 031 | 16 Tour | read in full | read in full | read in full |
| 032 | A List of Practices | read in full | read in full | read in full |
| 033 | Bibliography | read in full | read in part: entry [39] only | read in full |
| 036 | Code Snippets | read in full | read in full | read in full |

Every body document was read in full by at least one lane. No body document is unread by both.

**Evidence for the Codex column.** The Codex event log (`receipt-codex.json.stdout`) shows that its commands printed every body text file whole, in five batches of 90 to 120 thousand characters. Each logged output matches the size of the files it printed, and the log has no truncation marker. Codex cites sections near the start, middle, and end of each batch. Whether the Codex CLI showed the model each output in full is not recorded in the log. One more sign that it did: the commands printed about 666,000 characters in all, roughly 166,000 tokens at four characters a token, and the receipt reports 154,654 uncached input tokens. That fits full delivery, and would be much lower if each 110,000-character output had been cut. This is an inference from token counts, not a direct observation.

**Manifest kinds.** The manifest marks the half title (004), title page (006), dedication (008), epigraph (009), Series Editor Foreword (011), About the Author (013), part openers (014, 024), Bibliography (033), and Code Snippets (036) as `body`. None of them holds a position by Seemann.

**Left out by Claude** (from `positions-claude.md`): s016.6 nullable reference types as tooling (Codex kept it; now SEE3); s018.15 repository naming; s020.7 number-line order; s019.7 HTTP 400; s021.5 line width; s021.11 `Validate` versus `Parse`; s022.5 write for readers; s023.3 commit message example; s023.11 variable names in review (Codex kept the public API part; now SEE57); s031.8 packages; s012.7 `var`.

**Left out by Codex** (from `positions-codex.md`): s012.7 `var`; s016.6 sealing `Startup`; s018.13 Fowler's DTO remark (Claude kept it; now SEE12); s018.14 Fake Object suffix; s018.15 repository naming; s018.17 nested Null Object; s019.8 guard removal; s019.12 exception message assertions; s020.5 HTTP status; s020.7 number-line order; s021.9 `internal`; s021.11 `Parse` versus `Validate`; s022.14 Martin's definition of abstraction; s023.3 exception message grammar; s025.3 feature-flag workflow; s025.4 Strangler process; s025.6 `Occ` abbreviation; s027.9 serialised database access; s030.8 named SQL parameters; s031.4 directory structure; s031.2 framework boilerplate.

**Left out at reconciliation** (Codex rows, reasons in `reconcile.md`): SEEX17, SEEX19, SEEX26, SEEX40, SEEX58, SEEX62, SEEX75, SEEX76, SEEX80.
