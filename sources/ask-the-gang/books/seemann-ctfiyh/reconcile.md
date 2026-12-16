# seemann-ctfiyh: reconciliation

A is the Claude extractor (`positions-claude.md`, SEEC ids). B is the Codex extractor (`positions-codex.md`, SEEX ids). Two rows match when they state the same rule, wherever the book states it. When one row of a lane covers rules that the other lane wrote as several rows, each pair has its own line, marked `split-row`. Relations are copied as each lane wrote them. Where the lanes differ, the relation chosen for `positions.md` is in the Note.

Quote check before matching: `positions-claude.md` 112 phrases, 0 missing, 0 over 15 words. `positions-codex.md` 197 phrases, 0 missing, 0 over 15 words. No quote needed a fix. SEEX69 has one quote of one word ("conventional"), which the check skips because it is under two words; `positions.md` uses the SEEC25 quotes for that position.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| SEEC1 | SEEX27 | both | new | new | split-row. SEEX27 also holds the mutable and immutable conditions of SEEC2. |
| SEEC2 | SEEX27 | both | refines:F6 | new | split-row. The immutability part of SEEX27. Chose refines:F6. |
| SEEC2 | SEEX16 | both | refines:F6 | new | split-row. The stateless, thread-safe service part of SEEC2. Chose new. |
| SEEC3 | SEEX11 | both | agrees:F6 | agrees:F6 | - |
| SEEC4 | SEEX12 | both | agrees:F6 | refines:F6 | Chose agrees:F6. F6 already ties value equality to immutability. |
| SEEC5 | SEEX20 | both | new | agrees:O10 | split-row. Chose new. O10 is about interface comments, not about designing and enforcing the contract. |
| SEEC5 | SEEX21 | both | new | agrees:O2 | split-row. The "contract is simpler than the implementation" part of SEEC5. Chose agrees:O2. |
| SEEC6 | SEEX23 | both | refines:O5 | refines:O16 | split-row. Chose refines:O5. |
| SEEC6 | SEEX24 | both | refines:O5 | new | split-row. Chose refines:O5. |
| SEEC6 | SEEX25 | both | refines:O5 | new | split-row. Chose agrees:O5. |
| SEEC7 | SEEX18 | both | new | refines:W16 | Chose refines:W16. |
| SEEC8 | SEEX28 | both | new | new | - |
| SEEC9 | SEEX9 | both | split:S3:other | split:S3:one | Chose split:S3:other. |
| SEEC10 | SEEX10 | both | split:S3:other | split:S3:other | - |
| SEEC11 | SEEX38 | both | new | refines:D6 | split-row. Chose new. |
| SEEC11 | SEEX39 | both | new | new | split-row. |
| SEEC12 | SEEX41 | both | refines:W16 | opposes:W16 | Chose refines:W16. |
| SEEC13 | SEEX48 | both | new | new | split-row. SEEX48 also holds the type-first part of SEEC14. |
| SEEC14 | SEEX48 | both | new | new | split-row. |
| SEEC15 | SEEX49 | both | agrees:O41 | refines:O41 | Chose agrees:O41. |
| SEEC16 | SEEX47 | both | split:S2:one | split:S2:one | - |
| SEEC17 | SEEX45 | both | split:S4:other | split:S4:other | - |
| SEEC18 | SEEX8 | both | agrees:F6 | refines:F6 | split-row. Chose agrees:F6. |
| SEEC18 | SEEX66 | both | agrees:F6 | agrees:O8 | split-row. Chose agrees:O8. |
| SEEC19 | SEEX46 | both | new | new | - |
| SEEC20 | - | a-only | new | - | Confirmed in s022.3. |
| SEEC21 | SEEX50 | both | agrees:W15 | opposes:F9 | split-row. Chose opposes:F9. |
| SEEC21 | SEEX51 | both | agrees:W15 | opposes:M12 | split-row. Chose opposes:M12. |
| SEEC22 | SEEX52 | both | new | new | - |
| SEEC23 | SEEX70 | both | new | new | - |
| SEEC24 | SEEX71 | both | new | refines:M27 | split-row. Chose refines:M27. |
| SEEC24 | SEEX72 | both | new | refines:D3 | split-row. Chose refines:D3. |
| SEEC25 | SEEX69 | both | new | new | - |
| SEEC26 | SEEX73 | both | opposes:O22 | opposes:O22 | split-row. |
| SEEC26 | SEEX74 | both | opposes:O22 | opposes:O35 | split-row. Chose opposes:O35. |
| SEEC27 | SEEX5 | both | split:S1:one | split:S1:one | split-row. |
| SEEC27 | SEEX32 | both | split:S1:one | split:S1:one | split-row. |
| SEEC28 | SEEX31 | both | split:S1:one | new | Chose split:S1:one. |
| SEEC29 | SEEX30 | both | new | new | split-row. |
| SEEC29 | SEEX6 | both | new | new | split-row. |
| SEEC30 | SEEX43 | both | refines:M11 | refines:M11 | split-row. |
| SEEC30 | SEEX44 | both | refines:M11 | refines:F7 | split-row. Chose refines:M11. |
| SEEC31 | SEEX34 | both | agrees:D1 | split:S1:one | Chose agrees:D1. |
| SEEC32 | SEEX36 | both | agrees:M20 | agrees:M20 | - |
| SEEC33 | SEEX37 | both | new | new | - |
| SEEC34 | SEEX35 | both | agrees:M18 | split:S1:other | Chose split:S1:other. |
| SEEC35 | SEEX42 | both | agrees:D4 | agrees:D4 | split-row. |
| SEEC35 | SEEX3 | both | agrees:D4 | refines:D1 | split-row. Chose agrees:D1. |
| SEEC36 | SEEX4 | both | agrees:W8 | agrees:W8 | - |
| SEEC37 | SEEX55 | both | agrees:F7 | opposes:W5 | Chose opposes:W5. |
| SEEC38 | SEEX56 | both | new | refines:O7 | Chose refines:O7. |
| SEEC39 | SEEX54 | both | agrees:F11 | agrees:F11 | - |
| SEEC40 | SEEX64 | both | agrees:W5 | refines:W5 | split-row. Chose refines:W5. |
| SEEC40 | SEEX65 | both | agrees:W5 | refines:W5 | split-row. Chose refines:W5. |
| SEEC41 | SEEX61 | both | agrees:O25 | refines:O25 | Chose agrees:O25. |
| SEEC42 | SEEX7 | both | agrees:F12 | agrees:F12 | - |
| SEEC43 | SEEX59 | both | new | refines:O12 | Chose refines:O12. |
| SEEC44 | SEEX1 | both | new | new | - |
| SEEC45 | SEEX78 | both | agrees:O28 | agrees:O28 | - |
| SEEC46 | SEEX13 | both | agrees:M3 | agrees:M3 | - |
| SEEC47 | SEEX15 | both | new | new | - |
| SEEC48 | - | a-only | split:S3:other | - | Account: Martin Fowler. Confirmed in s018.13. |
| SEEC49 | SEEX33 | both | agrees:D1 | refines:D1 | Account: Kent Beck. Chose agrees:D1. |
| SEEC50 | SEEX77 | both | agrees:O28 | agrees:O28 | Account: Gamma, Helm, Johnson, and Vlissides. |
| - | SEEX2 | b-only | - | new | Confirmed in s016.6 and s022.7. |
| - | SEEX14 | b-only | - | agrees:M3 | Account: Robert C. Martin and Micah Martin [60]. Confirmed in s018.20, footnote 19. |
| - | SEEX17 | b-only | - | new | Left out of positions.md. Using the `!` operator is a statement inside a method body, not a type, function, or name rule. |
| - | SEEX19 | b-only | - | new | Left out of positions.md. The HTTP status code is an HTTP API rule; Claude also left it out. |
| - | SEEX22 | b-only | - | new | Account: Jon Postel. Confirmed in s019.10. |
| - | SEEX26 | b-only | - | new | Left out of positions.md. A judgment about one email field, stated with no general rule. |
| - | SEEX29 | b-only | - | split:S1:one | Account: Kent Beck. Confirmed in s020.4. |
| - | SEEX40 | b-only | - | new | Left out of positions.md. Alexis King's sentence defines a parser; a definition with no rule. |
| - | SEEX53 | b-only | - | split:S4:other | Confirmed in s022.10. |
| - | SEEX57 | b-only | - | new | Confirmed in s023.11, footnote 12. Claude left it out as review process; the sentence is a rule about public API names. |
| - | SEEX58 | b-only | - | new | Left out of positions.md. A temporary workaround for the DI container, which the author does not give as a rule. |
| - | SEEX60 | b-only | - | new | Confirmed in s025.5. |
| - | SEEX62 | b-only | - | new | Left out of positions.md. Deprecation and major versions are release process. |
| - | SEEX63 | b-only | - | new | Account: Liskov Substitution Principle, cited from Martin and Martin [60]. Confirmed in s026.4. |
| - | SEEX67 | b-only | - | agrees:D3 | Confirmed in s028.10. |
| - | SEEX68 | b-only | - | new | Confirmed in s028.10. |
| - | SEEX75 | b-only | - | new | Left out of positions.md. Logging unhandled exceptions is operations practice. |
| - | SEEX76 | b-only | - | new | Left out of positions.md. What to log is operations practice. |
| - | SEEX79 | b-only | - | new | Confirmed in s031.8. |
| - | SEEX80 | b-only | - | new | Left out of positions.md. Moving test helpers into production is code placement, not type, function, or name design. |
