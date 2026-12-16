# street-coder: reconcile

A is the Claude row (KAPC), B the Codex row (KAPX). Match is both, a-only, or b-only. `split-row` marks a pair where one lane's row covers rules that the other lane wrote as several rows. Relation A and Relation B are copied from the lane files. Note gives the reconciled row in `positions.md`, quote fixes, and the reason a one-lane row was confirmed or rejected.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| KAPC1 | KAPX7 | both | refines:F6 | refines:F6 | split-row; -> KAP11 |
| KAPC1 | KAPX8 | both | refines:F6 | new | split-row; -> KAP12 |
| KAPC1 | KAPX9 | both | refines:F6 | new | split-row; -> KAP13 |
| KAPC2 | KAPX12 | both | agrees:F6 | agrees:F6 | split-row; -> KAP6 |
| KAPC2 | KAPX13 | both | agrees:F6 | new | split-row; -> KAP7 |
| KAPC2 | KAPX6 | both | agrees:F6 | new | split-row; -> KAP8 |
| KAPC2 | KAPX14 | both | agrees:F6 | new | split-row; -> KAP9 |
| KAPC2 | KAPX16 | both | agrees:F6 | new | split-row; -> KAP10 |
| KAPC3 | KAPX10 | both | agrees:O8 | refines:O8 | split-row; -> KAP14 |
| KAPC3 | KAPX11 | both | agrees:O8 | refines:O28 | split-row; -> KAP15 |
| KAPC4 | KAPX1 | both | agrees:F6 | agrees:F6 | split-row; -> KAP2 |
| KAPC4 | KAPX17 | both | agrees:F6 | new | split-row; -> KAP2; Codex quote cut from 16 to 13 words (LONG). |
| KAPC4 | KAPX89 | both | agrees:F6 | new | split-row; -> KAP2 |
| KAPC5 | KAPX18 | both | agrees:F6 | new | -> KAP18; Codex quote cut from 16 to 14 words (LONG). |
| KAPC6 | KAPX19 | both | new | refines:O8 | -> KAP19 |
| KAPC7 | KAPX20 | both | new | new | -> KAP20 |
| KAPC8 | KAPX21 | both | new | refines:O8 | split-row; -> KAP21 |
| KAPC8 | KAPX22 | both | new | new | split-row; -> KAP22 |
| KAPC9 | KAPX55 | both | new | refines:O8 | -> KAP23 |
| KAPC10 | KAPX54 | both | new | new | -> KAP37 |
| KAPC11 | KAPX23 | both | new | new | split-row; -> KAP25 |
| KAPC11 | KAPX29 | both | new | new | split-row; -> KAP26; Codex quote cut from 16 to 14 words (LONG). |
| KAPC12 | KAPX25 | both | opposes:W16 | opposes:W16 | split-row; -> KAP27 |
| KAPC12 | KAPX30 | both | opposes:W16 | new | split-row; -> KAP28 |
| KAPC13 | KAPX79 | both | opposes:W16 | opposes:W16 | -> KAP72 |
| KAPC14 | KAPX26 | both | new | refines:O17 | -> KAP29 |
| KAPC15 | KAPX27 | both | refines:F6 | new | split-row; -> KAP30 |
| KAPC15 | KAPX28 | both | refines:F6 | new | split-row; -> KAP31 |
| KAPC16 | KAPX4 | both | agrees:O31 | refines:O31 | split-row; -> KAP3 |
| KAPC16 | KAPX3 | both | agrees:O31 | new | split-row; -> KAP4 |
| KAPC17 | KAPX5 | both | agrees:D9 | refines:D9 | -> KAP5 |
| KAPC18 | KAPX31 | both | new | new | split-row; -> KAP33 |
| KAPC18 | KAPX32 | both | new | refines:F6 | split-row; -> KAP56 |
| KAPC19 | KAPX15 | both | new | new | -> KAP16; Codex quote cut from 16 to 12 words (LONG). |
| KAPC20 | KAPX45 | both | refines:O28 | refines:O28 | -> KAP17; Codex quote cut from 16 to 10 words (LONG). |
| KAPC21 | KAPX52 | both | opposes:W5 | opposes:W5 | -> KAP47 |
| KAPC22 | KAPX51 | both | split:S4:one | split:S4:one | -> KAP50 |
| KAPC23 | KAPX46 | both | opposes:W1 | agrees:W19 | split-row; -> KAP51 |
| KAPC23 | KAPX47 | both | opposes:W1 | split:S4:other | split-row; -> KAP52 |
| KAPC24 | KAPX48 | both | agrees:F12 | agrees:M26 | -> KAP53 |
| - | KAPX50 | b-only | - | new | confirmed -> KAP54 |
| KAPC25 | KAPX34 | both | new | refines:D3 | split-row; -> KAP35 |
| KAPC25 | KAPX35 | both | new | new | split-row; -> KAP36 |
| KAPC26 | KAPX33 | both | agrees:M1 | refines:M1 | -> KAP34 |
| KAPC27 | KAPX43 | both | agrees:D8 | agrees:D8 | split-row; -> KAP48 |
| KAPC27 | KAPX44 | both | agrees:D8 | agrees:W17 | split-row; -> KAP49 |
| KAPC28 | KAPX36 | both | opposes:O12 | agrees:M25 | -> KAP38 |
| - | KAPX37 | b-only | - | agrees:O15 | confirmed -> KAP39 |
| KAPC29 | KAPX73 | both | opposes:O12 | refines:M16 | split-row; -> KAP40 |
| KAPC29 | KAPX74 | both | opposes:O12 | agrees:M16 | split-row; -> KAP40 |
| KAPC30 | KAPX75 | both | agrees:M25 | agrees:M25 | -> KAP43 |
| KAPC31 | KAPX38 | both | agrees:O11 | agrees:O11 | -> KAP41; Codex quote cut from 16 to 13 words (LONG). |
| KAPC32 | KAPX39 | both | agrees:O8 | agrees:W18 | split-row; -> KAP42 |
| KAPC32 | KAPX40 | both | agrees:O8 | agrees:O8 | split-row; -> KAP44 |
| KAPC33 | KAPX41 | both | refines:D2 | split:S1:one | split-row; -> KAP45 |
| KAPC33 | KAPX42 | both | refines:D2 | refines:O40 | split-row; -> KAP46 |
| KAPC34 | KAPX60 | both | agrees:O8 | refines:O8 | -> KAP61 |
| KAPC35 | KAPX61 | both | refines:O8 | refines:O8 | -> KAP62 |
| KAPC36 | KAPX62 | both | refines:W22 | new | -> KAP63 |
| KAPC37 | KAPX63 | both | new | new | -> KAP64 |
| KAPC38 | KAPX99 | both | opposes:M13 | new | -> KAP78 |
| KAPC39 | KAPX100 | both | new | new | -> KAP79 |
| KAPC40 | KAPX92 | both | new | new | -> KAP76 |
| KAPC41 | KAPX64 | both | split:S1:one | split:S1:one | split-row; -> KAP65 |
| KAPC41 | KAPX65 | both | split:S1:one | split:S1:one | split-row; -> KAP66 |
| KAPC42 | KAPX56 | both | new | new | -> KAP57 |
| KAPC43 | KAPX57 | both | new | new | -> KAP58 |
| KAPC44 | KAPX58 | both | split:S2:one | agrees:M9 | split-row; -> KAP59 |
| KAPC44 | KAPX59 | both | split:S2:one | agrees:M9 | split-row; -> KAP60 |
| KAPC45 | KAPX66 | both | new | new | -> KAP67 |
| KAPC46 | KAPX67 | both | new | new | -> KAP68 |
| KAPC47 | KAPX68 | both | agrees:M27 | refines:M27 | -> KAP69 |
| - | KAPX69 | b-only | - | agrees:D11 | confirmed -> KAP70 |
| KAPC48 | KAPX71 | both | new | new | split-row; -> KAP1 |
| KAPC48 | KAPX72 | both | new | new | split-row; -> KAP1 |
| KAPC49 | KAPX103 | both | opposes:M17 | opposes:M17 | split-row; -> KAP80 |
| KAPC49 | KAPX104 | both | opposes:M17 | opposes:M17 | split-row; -> KAP81; Codex quote cut from 17 to 13 words (LONG); the cut keeps "Don't use". |
| KAPC50 | KAPX111 | both | new | agrees:F9 | split-row; -> KAP87; Codex quote cut from 16 to 14 words (LONG). |
| KAPC50 | KAPX112 | both | new | opposes:F9 | split-row; -> KAP84 |
| KAPC50 | KAPX113 | both | new | opposes:F9 | split-row; -> KAP24; Codex quote cut from 16 to 14 words (LONG). |
| KAPC51 | KAPX105 | both | agrees:O7 | refines:O7 | split-row; -> KAP82 |
| KAPC51 | KAPX106 | both | agrees:O7 | new | split-row; -> KAP85 |
| KAPC52 | KAPX24 | both | new | new | -> KAP32 |
| KAPC53 | KAPX107 | both | new | new | split-row; -> KAP83 |
| KAPC53 | KAPX108 | both | new | new | split-row; -> KAP86 |
| KAPC54 | KAPX88 | both | new | new | -> KAP75 |
| KAPC55 | KAPX78 | both | new | new | -> KAP71 |
| KAPC56 | KAPX53 | both | agrees:D4 | refines:D4 | -> KAP55 |
| KAPC57 | KAPX81 | both | split:S3:one | split:S3:one | split-row; -> KAP73; Codex quote cut from 17 to 13 words (LONG). |
| KAPC57 | KAPX83 | both | split:S3:one | new | split-row; -> KAP74 |
| - | KAPX93 | b-only | - | new | confirmed -> KAP77 |
| - | KAPX2 | b-only | - | new | Rejected: ch 2 {#s009.5} warns against circumventing the immutability of .NET strings with unsafe code; no rule for designing a type. |
| - | KAPX49 | b-only | - | agrees:W9 | Rejected: account: Barbara Liskov. The author's own rule is KAPX50. Codex quote cut from 17 to 15 words (LONG). |
| - | KAPX70 | b-only | - | new | Rejected: nameof is a language technique for referring to names, not a rule for choosing a name. Claude left it out for the same reason. |
| - | KAPX76 | b-only | - | new | Rejected: ch 5 {#s012.2} says renaming "can help" as one purpose of refactoring; a possibility, not a stated rule. Same test as KAPX80. |
| - | KAPX77 | b-only | - | split:S4:other | Rejected: ch 5 {#s012.2} says a model "can be easier to understand" with smaller parts, as one purpose of refactoring; a possibility, not a stated rule, and Claude left it out. Same test as KAPX80. Codex quote cut from 17 to 13 words (LONG). |
| - | KAPX80 | b-only | - | new | Rejected: ch 6 {#s013.9} says a function "can receive" the template and arguments if its parameter is a FormattableString; a possibility for one library use, not a stated rule. Test used for all one-lane rows: a statement of what code can do, with no recommendation, is not a position. |
| - | KAPX82 | b-only | - | opposes:O25 | Rejected: ch 6 {#s013.10} says "you can eliminate a separate model by using a tuple", as a shortcut with the reuse of a class as its cost; a possibility, not a rule, and Claude left it out as unsure. Same test as KAPX80. |
| - | KAPX84 | b-only | - | new | Rejected: choosing a cache with eviction is performance and resource advice, not type design. |
| - | KAPX85 | b-only | - | new | Rejected: data minimization is privacy advice, not type design. |
| - | KAPX86 | b-only | - | new | Rejected: a constant-time comparison is a security technique. |
| - | KAPX87 | b-only | - | new | Rejected: hiding sequential identifiers is security advice about values, not type design. |
| - | KAPX90 | b-only | - | new | Rejected: ch 7 {#s014.11} is performance tuning (memory alignment), as Claude also judged. |
| - | KAPX91 | b-only | - | new | Rejected: async I/O for scalability is a performance technique; the design limit is in KAPC40 and KAPX92. |
| - | KAPX94 | b-only | - | new | Rejected: when to lock is a concurrency technique, not type design. |
| - | KAPX95 | b-only | - | new | Rejected: lock-free structures are a concurrency and performance technique. |
| - | KAPX96 | b-only | - | refines:O21 | Rejected: ch 8 {#s015.3} describes what the example class leaves out; not stated as a rule, as Claude also judged. |
| - | KAPX97 | b-only | - | new | Rejected: connection lifetime is resource handling, not type design. |
| - | KAPX98 | b-only | - | new | Rejected: DbContext sharing is framework usage. |
| - | KAPX101 | b-only | - | new | Rejected: awaiting tasks before returning is a technique for calling code. |
| - | KAPX102 | b-only | - | new | Rejected: not blocking on async code is a calling technique, not a rule for a signature. Claude left it out as unsure. |
| - | KAPX109 | b-only | - | new | Rejected: the order states are a step in the idempotency example; the rule is KAPX108. |
| - | KAPX110 | b-only | - | new | Rejected: creating the parent record last is a technique given as a step; Claude gives it as a condition of KAPC53. |
| - | KAPX114 | b-only | - | new | Rejected: ch 9 {#s016.8} names a benefit of switch expressions; a compiler feature, not a rule. Codex quote "it's not exhaustive enough" was MISSING; replaced by the exact words "they're not exhaustive enough". |
