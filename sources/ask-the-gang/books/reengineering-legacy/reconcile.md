# reengineering-legacy: reconcile

A is the Claude lane (BIRC), B is the Codex lane (BIRX). Relations are copied as each lane wrote them. BIR ids in the Note column point to positions.md.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| BIRC21 | BIRX1 | both | agrees:W7 | agrees:M27 | split-row. Kept as BIR1. Codex BIRX1 quote cut from 16 words to "trying to make code testable is to isolate it from its dependencies" (step 4 LONG fix). |
| BIRC21 | BIRX31 | both | agrees:W7 | refines:W7 | split-row. The protected constructor is the legacy-code condition of BIR1, not a rule of its own. |
| BIRC32 | BIRX2 | both | agrees:M14 | agrees:M14 | BIR2. |
|  | BIRX3 | b-only |  | split:S4:other | Confirmed by reading s011.20. BIR3. |
| BIRC31 | BIRX4 | both | agrees:O8 | agrees:O30 | BIR4. Target differs: agrees:O30 chosen. |
| BIRC29 | BIRX5 | both | new | new | split-row. BIR5 (reference passed in). |
| BIRC29 | BIRX6 | both | new | refines:O31 | split-row. BIR6 (object returned). |
| BIRC6 | BIRX7 | both | agrees:M25 | agrees:M25 | BIR7. |
| BIRC20 | BIRX8 | both | agrees:W1 | split:S4:other | BIR8. Kind differs: split:S4:other chosen, also agrees:W1. |
|  | BIRX9 | b-only |  | new | Rejected. s014.4 only asks "why not mark it as final?" and then doubts it. No rule. |
| BIRC4 | BIRX10 | both | agrees:O19 | agrees:O19 | BIR9. |
| BIRC5 | BIRX11 | both | new | new | BIR10. |
| BIRC8 | BIRX12 | both | agrees:O17 | refines:O17 | BIR11. Kind differs: agrees:O17 chosen. |
| BIRC22 | BIRX13 | both | split:S4:other | split:S4:other | BIR12. |
| BIRC9 | BIRX14 | both | agrees:W16 | refines:W16 | BIR13. Kind differs: agrees:W16 chosen. |
| BIRC10 | BIRX15 | both | new | new | BIR14. |
| BIRC11 | BIRX16 | both | agrees:W16 | agrees:W16 | BIR15. |
| BIRC1 | BIRX17 | both | refines:F6 | refines:F6 | BIR16. |
|  | BIRX18 | b-only |  | refines:F6 | Rejected. Steps 1 and 2 of the conversion recipe in s014.28 (final fields, constructor arguments). They carry out BIR16 and the builder option of BIR11, and add no rule of their own. |
| BIRC2 | BIRX19 | both | new | new | split-row. BIR17 (modifier returns a new object). |
| BIRC2 | BIRX20 | both | new | new | split-row. BIR18 (optional rename). |
| BIRC3 | BIRX21 | both | new | new | BIR19. |
| BIRC12 | BIRX22 | both | split:S4:other | split:S4:other | BIR20. |
|  | BIRX23 | b-only |  | new | Rejected. s014.30 gives the two Rule methods as a step of one refactoring plan. A technique given only as a step. |
| BIRC13 | BIRX24 | both | opposes:O22 | agrees:D3 | BIR21. Kind differs: opposes:O22 chosen, also agrees:D3. |
| BIRC14 |  | a-only | agrees:M13 |  | Rejected. s014.30 and s015.15 only name the interfaces in the example. The book states no naming rule. The Impl judgment is BIR22. |
| BIRC15 | BIRX25 | both | opposes:M13 | opposes:M13 | BIR22. |
| BIRC16 | BIRX26 | both | agrees:F8 | agrees:D3 | split-row. BIR23 (logic out of the view). Target differs: agrees:F8 chosen. |
| BIRC16 | BIRX27 | both | agrees:F8 | opposes:F8 | split-row. BIR24 (view adapter). Kind differs: agrees:F8 chosen. |
| BIRC17 | BIRX27 | both | agrees:F4 | opposes:F8 | split-row. BIRC17 is the cause the book gives in s014.31. BIRX27 holds it as a condition. Folded into BIR24. |
| BIRC18 | BIRX28 | both | opposes:M29 | new | BIR25. Kind differs: opposes:M29 chosen. |
| BIRC19 | BIRX29 | both | agrees:M14 | agrees:M14 | BIR26. |
|  | BIRX30 | b-only |  | opposes:O3 | Rejected. The static-method wrapper in s014.36 is a dependency-breaking step for tests. The baseline treats such techniques as not positions (Feathers preamble). |
| BIRC23 |  | a-only | refines:W1 |  | Confirmed by reading s015.10. BIR27. Stated for components (packages and modules), not classes. |
| BIRC24 | BIRX32 | both | agrees:W5 | agrees:W5 | BIR28. |
| BIRC25 | BIRX33 | both | agrees:D4 | agrees:D4 | BIR29. |
| BIRC7 | BIRX34 | both | agrees:D12 | agrees:D12 | BIR30. Codex BIRX34 quote cut from 16 words to "being reused in a way that it was not originally designed for" (step 4 LONG fix). |
|  | BIRX35 | b-only |  | agrees:O2 | Rejected. s015.26 describes what a back-end service API hides. Service architecture, no rule for a type, function, or name. |
|  | BIRX36 | b-only |  | new | Rejected. s015.28 to s015.34 are about service API compatibility and release practice. Claude left it out for the same reason. |
|  | BIRX37 | b-only |  | new | Rejected. s015.28 names a missing client timeout as a risk of network calls. Operations, not design of a type or function. |
|  | BIRX38 | b-only |  | new | Rejected. s015.28 states a cost of splitting services, not a rule. |
| BIRC26 | BIRX39 | both | agrees:D6 | split:S3:one | BIR31. Kind differs: agrees:D6 chosen. Own words: the s015.34 text is the author's. The Cockcroft credit in s015.1 covers only the short definition. |
| BIRC27 | BIRX40 | both | agrees:D6 | agrees:M3 | split-row. BIR32. Target differs: agrees:D6 chosen. |
| BIRC27 | BIRX41 | both | agrees:D6 | new | split-row. The preference for translation in application code is a condition of BIR32 in BIRC27. Folded into BIR32. |
|  | BIRX42 | b-only |  | new | Rejected. s016.25 is about temporary notification code while two applications run in parallel. Migration practice. |
|  | BIRX43 | b-only |  | new | Rejected. s020.13 healthcheck endpoint. Deployment and operations practice. |
|  | BIRX44 | b-only |  | new | Rejected. s020.13 readiness endpoint. Deployment and operations practice. |
| BIRC28 |  | a-only | new |  | Rejected. s011.36, a default case in a switch. Control-flow style, outside the Functions aspect of schema.md. Codex left it out for the same reason. |
| BIRC30 |  | a-only | new |  | Rejected. s011.48 defines cyclomatic complexity and gives no threshold or rule. A definition with no rule. |
| BIRC33 |  | a-only | new |  | Confirmed by reading s021.11. BIR33. Component level. |
