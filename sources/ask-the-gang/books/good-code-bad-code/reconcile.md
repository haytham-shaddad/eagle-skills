# good-code-bad-code: reconciliation

A is the claude extractor (LONC rows) and B is the codex extractor (LONX rows). Two rows match when they state the same rule, wherever the book states it. When one A row covers rules that B wrote as several rows, there is one line per pair, with `split-row` in the Note. Relation A and Relation B are copied as each lane wrote them. Every A row has a match; the b-only rows were checked against their passages, and the Note says whether the passage confirmed them.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| LONC1 | LONX5 | both | split:S1:one | split:S1:one | - |
| LONC2 | LONX6 | both | split:S1:one | split:S1:one | - |
| LONC3 | LONX46 | both | split:S1:one | split:S1:one | - |
| LONC4 | LONX43 | both | split:S1:one | new | positions.md uses split:S1:one. |
| LONC5 | LONX8 | both | split:S4:other | split:S4:other | split-row. |
| LONC5 | LONX7 | both | split:S4:other | new | split-row. positions.md uses split:S4:other. |
| LONC6 | LONX10 | both | split:S4:other | split:S4:other | - |
| LONC7 | LONX110 | both | agrees:W2 | refines:W2 | split-row. positions.md uses agrees:W2. |
| LONC7 | LONX111 | both | agrees:W2 | split:S4:other | split-row. positions.md uses split:S4:other. |
| LONC8 | LONX11 | both | opposes:W5 | refines:M22 | split-row. positions.md uses refines:M22. |
| LONC8 | LONX12 | both | opposes:W5 | new | split-row. positions.md uses new. |
| LONC9 | LONX92 | both | agrees:W5 | agrees:W5 | - |
| LONC10 | LONX4 | both | agrees:O2 | agrees:O2 | - |
| LONC11 | LONX100 | both | agrees:O2 | refines:O31 | LONG fixed: cut the quote to "the number of concepts that we expose to engineers using the class to a minimum". positions.md uses refines:O31. |
| LONC12 | LONX101 | both | new | new | - |
| LONC13 | LONX16 | both | agrees:M9 | refines:M9 | split-row. positions.md uses agrees:M9. |
| LONC13 | LONX17 | both | agrees:M9 | new | split-row. positions.md uses new. |
| LONC14 | LONX18 | both | new | new | - |
| LONC15 | LONX20 | both | new | new | - |
| LONC16 | LONX102 | both | new | new | - |
| LONC17 | LONX23 | both | opposes:O7 | new | split-row. positions.md uses opposes:O7. |
| LONC17 | LONX24 | both | opposes:O7 | new | split-row. positions.md uses opposes:O7. |
| LONC18 | LONX25 | both | new | new | - |
| LONC19 | LONX28 | both | opposes:O7 | new | split-row. positions.md uses opposes:O7. |
| LONC19 | LONX29 | both | opposes:O7 | refines:W16 | split-row. positions.md uses opposes:O7. |
| LONC19 | LONX30 | both | opposes:O7 | new | split-row. positions.md uses opposes:O7. |
| LONC19 | LONX27 | both | opposes:O7 | refines:O7 | split-row. positions.md uses refines:O7. |
| LONC20 | LONX31 | both | agrees:O7 | refines:O7 | split-row. positions.md uses agrees:O7. |
| LONC20 | LONX21 | both | agrees:O7 | new | split-row. positions.md uses agrees:O7. |
| LONC20 | LONX26 | both | agrees:O7 | refines:O7 | split-row. positions.md uses agrees:O7. |
| LONC21 | LONX32 | both | opposes:M17 | opposes:M17 | LONG fixed: cut the quote to "explicit error-signaling techniques when there is a chance that a caller might want to recover". |
| LONC22 | LONX39 | both | agrees:M17 | refines:M17 | positions.md uses agrees:M17. |
| LONC23 | LONX14 | both | opposes:W16 | new | split-row. positions.md uses opposes:W16. |
| LONC23 | LONX15 | both | opposes:W16 | new | split-row. positions.md uses opposes:W16. |
| LONC23 | LONX34 | both | opposes:W16 | new | split-row. positions.md uses opposes:W16. |
| LONC23 | LONX35 | both | opposes:W16 | new | split-row. positions.md uses opposes:M17. |
| LONC23 | LONX19 | both | opposes:W16 | new | split-row. positions.md uses new. |
| LONC24 | LONX36 | both | opposes:M17 | opposes:W15 | split-row. positions.md uses opposes:M17. |
| LONC24 | LONX37 | both | opposes:M17 | new | split-row. positions.md uses new. |
| LONC25 | LONX57 | both | refines:W16 | refines:O16 | split-row. positions.md uses refines:W16. |
| LONC25 | LONX58 | both | refines:W16 | refines:O16 | split-row. positions.md uses refines:W16. |
| LONC25 | LONX59 | both | refines:W16 | new | split-row. positions.md uses refines:W16. |
| LONC25 | LONX60 | both | refines:W16 | refines:W16 | split-row. |
| LONC26 | LONX61 | both | agrees:F9 | agrees:M12 | positions.md uses agrees:F9. |
| LONC27 | LONX62 | both | split:S2:one | opposes:W15 | split-row. positions.md uses split:S2:one. |
| LONC27 | LONX103 | both | split:S2:one | refines:O8 | split-row. positions.md uses split:S2:one. |
| LONC28 | LONX63 | both | agrees:M16 | refines:M16 | split-row. positions.md uses agrees:M16. |
| LONC28 | LONX64 | both | agrees:M16 | new | split-row. positions.md uses refines:M16. |
| LONC29 | LONX65 | both | agrees:W16 | refines:W16 | positions.md uses refines:W16. |
| LONC30 | LONX66 | both | new | new | split-row. |
| LONC30 | LONX67 | both | new | new | split-row. |
| LONC30 | LONX68 | both | new | new | split-row. |
| LONC31 | LONX69 | both | agrees:F6 | refines:F6 | positions.md uses refines:F6. |
| LONC32 | LONX70 | both | agrees:W11 | new | positions.md uses refines:W11. |
| LONC33 | LONX72 | both | new | new | split-row. |
| LONC33 | LONX73 | both | new | new | split-row. |
| LONC34 | LONX75 | both | new | new | - |
| LONC35 | LONX76 | both | new | refines:F6 | split-row. positions.md uses refines:F6. |
| LONC35 | LONX77 | both | new | new | split-row. |
| LONC35 | LONX78 | both | new | new | split-row. |
| LONC36 | LONX80 | both | agrees:O25 | agrees:O25 | - |
| LONC37 | LONX49 | both | agrees:F6 | refines:F6 | split-row. positions.md uses opposes:M16. |
| LONC37 | LONX83 | both | agrees:F6 | refines:F6 | split-row. positions.md uses agrees:F6. |
| LONC37 | LONX84 | both | agrees:F6 | new | split-row. positions.md uses agrees:F6. |
| LONC37 | LONX85 | both | agrees:F6 | new | split-row. positions.md uses new. |
| LONC38 | LONX49 | both | opposes:M16 | refines:F6 | split-row. positions.md uses opposes:M16. |
| LONC39 | LONX81 | both | split:S3:one | split:S3:one | split-row. |
| LONC39 | LONX82 | both | split:S3:one | split:S3:other | split-row. LONG fixed: cut the quote to "tightly coupled to a specific piece of functionality, this makes a lot of sense". positions.md uses split:S3:other. |
| LONC40 | LONX86 | both | new | refines:O5 | split-row. positions.md uses new. |
| LONC40 | LONX87 | both | new | new | split-row. |
| LONC41 | LONX88 | both | agrees:O2 | agrees:O2 | - |
| LONC42 | LONX89 | both | agrees:D4 | agrees:D4 | split-row. |
| LONC42 | LONX90 | both | agrees:D4 | refines:O5 | split-row. positions.md uses agrees:O5. |
| LONC43 | LONX91 | both | new | new | - |
| LONC44 | LONX104 | both | agrees:W8 | refines:W8 | positions.md uses agrees:W8. |
| LONC45 | LONX93 | both | agrees:O28 | refines:O28 | split-row. positions.md uses agrees:O28. |
| LONC45 | LONX95 | both | agrees:O28 | refines:O28 | split-row. positions.md uses agrees:O28. |
| LONC46 | LONX97 | both | agrees:M20 | agrees:M20 | - |
| LONC47 | LONX98 | both | agrees:M19 | agrees:M19 | - |
| LONC48 | LONX99 | both | agrees:F7 | refines:F7 | positions.md uses agrees:F7. |
| LONC49 | LONX108 | both | refines:F7 | refines:F7 | - |
| LONC50 | LONX106 | both | opposes:O5 | refines:O5 | split-row. positions.md uses opposes:O5. |
| LONC50 | LONX107 | both | opposes:O5 | new | split-row. positions.md uses opposes:O5. |
| LONC50 | LONX105 | both | opposes:O5 | refines:O17 | split-row. positions.md uses agrees:O17. |
| LONC51 | LONX109 | both | new | new | - |
| LONC52 | LONX40 | both | split:S2:one | agrees:O8 | positions.md uses split:S2:one. |
| LONC53 | LONX41 | both | agrees:M9 | split:S1:one | positions.md uses split:S1:one. |
| LONC54 | LONX42 | both | agrees:O10 | agrees:M9 | positions.md uses agrees:O10. |
| LONC55 | LONX44 | both | agrees:O30 | agrees:O30 | - |
| LONC56 | LONX51 | both | new | agrees:O8 | split-row. positions.md uses new. |
| LONC56 | LONX52 | both | new | agrees:F1 | split-row. positions.md uses agrees:F1. |
| LONC56 | LONX53 | both | new | new | split-row. |
| LONC57 | LONX45 | both | new | new | - |
| LONC58 | LONX47 | both | agrees:M11 | agrees:M11 | - |
| LONC59 | LONX48 | both | new | new | split-row. |
| LONC59 | LONX50 | both | new | new | split-row. |
| LONC60 | LONX54 | both | new | new | split-row. |
| LONC60 | LONX55 | both | new | refines:F1 | split-row. positions.md uses agrees:F1. |
| LONC60 | LONX56 | both | new | split:S1:one | split-row. positions.md uses split:S1:one. |
| - | LONX1 | b-only | - | agrees:O4 | Not confirmed: 1.2.4 {#s008.7} states a goal of code quality, not a rule on a type, function, or name. The rule form is LONX8. |
| - | LONX2 | b-only | - | agrees:O2 | Not confirmed: 1.3.4 {#s008.12} describes the modularity pillar as a goal. The rule forms are in chapters 2 and 8. |
| - | LONX3 | b-only | - | agrees:D6 | Not confirmed: 2.2 {#s009.3} states an aim of decomposition. The rule forms are LONX5, LONX6, and LONX8. |
| - | LONX9 | b-only | - | agrees:O24 | Confirmed in 2.3.5 {#s009.10}: Long's own limit on splitting. Relation kept: agrees:O24, code that must stay mutually coherent belongs together. |
| - | LONX13 | b-only | - | agrees:W4 | Not confirmed: 2.3.4 {#s009.9} lists a possible benefit of interfaces, not a rule. |
| - | LONX22 | b-only | - | refines:O7 | Confirmed in 4.1.1 {#s011.3}: Long's own statement that low-level code should signal to higher-level code. Relation changed from codex refines:O7 to opposes:O7: O7 masks errors low down, and Long sends them up to the code that knows how to recover, as on LONX23. |
| - | LONX33 | b-only | - | agrees:O10 | Confirmed in listing note of 4.3.3 {#s011.15}: Long's own advice. Relation kept: agrees:O10, whose interface comment lists the exceptions. |
| - | LONX38 | b-only | - | new | Not confirmed: 4.3.7 {#s011.19} offers a promise of a result type as one option and calls it clunky. No recommendation. |
| - | LONX71 | b-only | - | new | Confirmed in 7.1.2 {#s015.4}: Long calls named optional arguments a good approach. Relation kept: new, no baseline position addresses optional constructor values. |
| - | LONX74 | b-only | - | refines:M11 | Not confirmed: 7.1.3 {#s015.5} and C.1 {#s023.2} give passing the builder to the constructor as an implementation step. |
| - | LONX79 | b-only | - | new | Not confirmed: 11.4.3 {#s020.16} states the rule for shared test constants, which is testing practice. |
| - | LONX94 | b-only | - | opposes:O3 | Not confirmed: 8.3.2 {#s016.11} describes forwarding and language support for delegation, with no rule on when to forward. |
| - | LONX96 | b-only | - | new | Not confirmed: 8.3.3 {#s016.12} gives a caution on mixins and traits with no rule. |
