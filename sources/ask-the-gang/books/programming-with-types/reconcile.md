# programming-with-types: reconciliation

A is the claude extractor (RISC rows) and B is the codex extractor (RISX rows). Two rows match when they state the same rule, wherever the book states it. When one row of a lane covers rules that the other lane wrote as several rows, there is one line per pair, marked split-row. Relation A and Relation B are copied from the lane files as written. The relation chosen for each position, and the reason, are in the Note column of `positions.md`. The arrow names the row of `positions.md` that the line feeds.

Quote check: both lane files passed with 0 MISSING and 0 LONG (claude 99 phrases, codex 163 phrases), so no quote was fixed.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| RISC1 | RISX1 | both | new | new | -> RIS1 |
| RISC2 | RISX4 | both | new | new | split-row: C2 also covers X5. -> RIS5 |
| RISC2 | RISX5 | both | new | new | split-row: C2 also covers X4. -> RIS6 |
| RISC3 | RISX2 | both | refines:F6 | refines:F6 | -> RIS2 |
| RISC4 | RISX3 | both | agrees:O2 | agrees:O21 | -> RIS3 |
| RISC5 | RISX70 | both | agrees:M25 | refines:O12 | split-row: X70 covers C5 and C6. -> RIS4 |
| RISC6 | RISX70 | both | new | refines:O12 | split-row: X70 covers C5 and C6. -> RIS62 |
| RISC7 | RISX6 | both | new | new | split-row: C7 also covers X54. -> RIS7 |
| RISC7 | RISX54 | both | new | new | split-row: C7 also covers X6. -> RIS46 |
| RISC8 | RISX7 | both | new | new | -> RIS8 |
| RISC9 | RISX8 | both | new | new | split-row: C9 also covers X9. -> RIS9 |
| RISC9 | RISX9 | both | new | new | split-row: C9 also covers X8. -> RIS10 |
| RISC10 | RISX12 | both | agrees:F7 | agrees:F7 | -> RIS12 |
| RISC11 | RISX13 | both | agrees:M16 | agrees:M16 | -> RIS13 |
| RISC12 | RISX14 | both | agrees:O25 | agrees:O25 | -> RIS14 |
| RISC13 | RISX15 | both | refines:M2 | split:S3:one | -> RIS15 |
| RISC14 | RISX16 | both | new | refines:M2 | -> RIS16 |
| RISC15 | RISX17 | both | refines:F6 | split:S3:one | -> RIS17 |
| RISC16 | RISX18 | both | new | new | -> RIS18 |
| RISC17 | RISX19 | both | refines:W16 | refines:W16 | -> RIS19 |
| RISC18 | RISX20 | both | agrees:W16 | new | account: Tony Hoare in both lanes. -> RIS20 |
| RISC19 | RISX21 | both | opposes:M17 | opposes:M17 | split-row: C19 also cites the IteratorResult passage that X76 states. -> RIS21 |
| RISC19 | RISX76 | both | opposes:M17 | refines:W16 | split-row: same rule; the book calls IteratorResult a breach of the chapter 3 principle {#s019.57}. -> RIS21 |
| RISC20 | RISX22 | both | refines:M17 | opposes:M17 | -> RIS22 |
| RISC21 | RISX23 | both | split:S3:one | split:S3:one | -> RIS23 |
| RISC23 | RISX24 | both | new | refines:M23 | split-row: C23 also covers X25. -> RIS24 |
| RISC23 | RISX25 | both | new | refines:O2 | split-row: C23 also covers X24. -> RIS25 |
| RISC22 | RISX35 | both | new | new | split-row: C22 also covers X36. -> RIS26 |
| RISC22 | RISX36 | both | new | new | split-row: C22 states X36 as its condition (a hierarchy allows base members without casting). -> RIS34 |
| RISC24 | RISX26 | both | agrees:F6 | agrees:F6 | split-row: C24 also covers X27. -> RIS27 |
| RISC24 | RISX27 | both | agrees:F6 | refines:F6 | split-row: C24 folds the unit rule into its row (Claude ledger, Left out {#s014.58}). -> RIS28 |
| RISC25 | RISX28 | both | new | new | split-row: C25 also covers X29. -> RIS29 |
| RISC25 | RISX29 | both | new | new | split-row: C25 states X29 in its condition. -> RIS30 |
| RISC26 | RISX30 | both | new | new | -> RIS31 |
| RISC27 | RISX31 | both | new | refines:W7 | -> RIS32 |
| RISC28 | RISX53 | both | new | new | -> RIS35 |
| RISC29 | RISX48 | both | new | new | split-row: C29 also covers X50. -> RIS44 |
| RISC29 | RISX50 | both | new | new | split-row: C29 also covers X48. -> RIS45 |
| RISC30 | RISX37 | both | new | split:S4:one | split-row: C30 covers strategy (X37) and decorator (X46). -> RIS36 |
| RISC30 | RISX46 | both | new | split:S4:one | split-row: C30 covers strategy (X37) and decorator (X46). -> RIS36 |
| RISC31 | RISX45 | both | split:S4:other | split:S4:other | -> RIS42 |
| RISC32 | RISX39 | both | agrees:M23 | new | -> RIS37 |
| RISC33 | RISX40 | both | new | new | -> RIS38 |
| RISC34 | RISX42 | both | new | new | -> RIS40 |
| RISC35 | RISX78 | both | new | new | split-row: X78 covers C35 and, in its condition, C36. -> RIS41 |
| RISC36 | RISX78 | both | agrees:O4 | new | split-row: X78 covers C35 and, in its condition, C36. -> RIS68 |
| RISC37 | RISX71 | both | opposes:M26 | opposes:F12 | -> RIS63 |
| RISC38 | RISX73 | both | new | new | split-row: C38 also covers X75. -> RIS66 |
| RISC38 | RISX75 | both | new | new | split-row: C38 also covers X73. -> RIS67 |
| RISC39 | RISX74 | both | agrees:D9 | split:S1:one | -> RIS65 |
| RISC40 | RISX83 | both | refines:D9 | refines:D9 | split-row: C40 also covers X84. -> RIS72 |
| RISC40 | RISX84 | both | refines:D9 | new | split-row: C40 also covers X83. -> RIS73 |
| RISC41 | RISX79 | both | new | refines:O13 | -> RIS69 |
| RISC42 | RISX80 | both | new | new | -> RIS70 |
| RISC43 | RISX81 | both | new | refines:O5 | -> RIS71 |
| RISC44 | RISX55 | both | new | refines:W5 | -> RIS47 |
| RISC45 | RISX56 | both | agrees:M6 | split:S4:other | -> RIS48 |
| RISC46 | RISX57 | both | agrees:W5 | agrees:W5 | -> RIS49 |
| RISC47 | RISX58 | both | agrees:D4 | agrees:D4 | -> RIS50 |
| RISC48 | RISX60 | both | new | refines:O28 | split-row: X60 covers the is-a test (C48) in its condition and the hierarchy case of C49. -> RIS51 |
| RISC49 | RISX60 | both | refines:O28 | refines:O28 | split-row: X60 covers the is-a test (C48) in its condition and the hierarchy case of C49. -> RIS53 |
| RISC49 | RISX62 | both | refines:O28 | refines:O28 | split-row: C49 covers X60 and X62. -> RIS53 |
| RISC50 | RISX63 | both | new | new | -> RIS52 |
| RISC51 | RISX64 | both | agrees:W9 | refines:W9 | -> RIS55 |
| RISC52 | RISX65 | both | opposes:W10 | opposes:W10 | -> RIS56 |
| RISC53 | RISX59 | both | agrees:O28 | refines:O28 | -> RIS57 |
| RISC54 | RISX67 | both | agrees:O22 | agrees:O22 | -> RIS59 |
| RISC55 | RISX68 | both | new | new | -> RIS60 |
| RISC56 | RISX86 | both | agrees:M17 | refines:M17 | split-row: C56 covers map() (X86) and bind() (X87). -> RIS74 |
| RISC56 | RISX87 | both | agrees:M17 | new | split-row: C56 covers map() (X86) and bind() (X87). -> RIS74 |
| RISC57 | RISX47 | both | agrees:W8 | agrees:W8 | -> RIS43 |
| RISC58 | RISX69 | both | agrees:O17 | refines:O5 | -> RIS61 |
| - | RISX10 | b-only | - | new | Confirmed {#s012.75}: an exercise answer states that an identifier generator errors out on overflow. -> RIS11 |
| - | RISX11 | b-only | - | new | Not confirmed {#s012.69}: choosing arrays or references by access pattern is performance tuning, not a design rule (schema). Not in positions.md. |
| - | RISX32 | b-only | - | new | Not confirmed {#s013.35}, {#s014.27}: describes how the book's Either keeps its flag in sync; the private-constructor part is RIS31. Not in positions.md. |
| - | RISX33 | b-only | - | new | Confirmed {#s014.36}, {#s014.54}: casts are not to be used lightly; keep the original type and restore it when the flexibility is no longer needed. -> RIS33 |
| - | RISX34 | b-only | - | new | Not confirmed {#s014.52}: a type prefix in serialized data is a protocol technique given as steps, not a rule on a type, function, or name. Not in positions.md. |
| - | RISX38 | b-only | - | new | Not confirmed {#s015.14}: the pluggable greeter shows a technique with no rule on when to use it; its applied rule is the state machine, RIS37. Not in positions.md. |
| - | RISX41 | b-only | - | new | Confirmed {#s015.26}: pass a function in place of an expensive value. It changes what the signature asks of the caller. -> RIS39 |
| - | RISX43 | b-only | - | refines:O16 | Not confirmed {#s015.50}: explains why the book's reduce() takes an initial value; no general rule. Not in positions.md. |
| - | RISX44 | b-only | - | new | Not confirmed {#s015.52}: a caution on using reduce() without a monoid; algorithm use, not design. Not in positions.md. |
| - | RISX49 | b-only | - | new | Not confirmed {#s016.40}: describes how an event loop schedules input handling; a runtime model, not a design rule. Not in positions.md. |
| - | RISX51 | b-only | - | new | Not confirmed {#s016.66}: prefers async/await syntax inside a function body; no rule on a type, a signature, or a name. The signature rule is RIS45. Not in positions.md. |
| - | RISX52 | b-only | - | new | Not confirmed {#s017.9}: the unique symbol trick is a TypeScript technique for nominal typing; the type rule it serves is RIS28. Not in positions.md. |
| - | RISX61 | b-only | - | agrees:D9 | Confirmed {#s018.15}: use an argument of type Pet for play() and of type Cat for meowing. -> RIS54 |
| - | RISX66 | b-only | - | new | Confirmed {#s018.26}: a stated preference, in a parenthetical in a sidebar, to copy rather than share state. -> RIS58 |
| - | RISX72 | b-only | - | new | Confirmed {#s019.25}: if a library offers the generic data structure, use it. -> RIS64 |
| - | RISX77 | b-only | - | new | Not confirmed {#s019.62}: defines the components of a processing pipeline; no rule. Not in positions.md. |
| - | RISX82 | b-only | - | new | Not confirmed {#s020.53}: a what-if for one algorithm, find(); no general rule on return values. Not in positions.md. |
| - | RISX85 | b-only | - | new | Not confirmed {#s021.11}: defines map() over a container and says why it is useful; the rule it supports is RIS74. Not in positions.md. |
