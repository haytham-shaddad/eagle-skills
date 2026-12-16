# simple-oo-design: reconciliation

A is the claude extractor (survey ids ANIC, 72 rows) and B is the codex extractor (survey ids ANIX, 108 rows). Two rows match when they state the same rule, wherever the book states it. When one row of a lane covers rules that the other lane wrote as several rows, the row appears on one line for each pair, and the Note says `split-row`. Relation A and Relation B are copied as each lane wrote them; where they differ, the Note in `positions.md` gives the code chosen and the reason.

An `a-only` or `b-only` line is either confirmed by reading its passage and carried to `positions.md`, or rejected with the reason. An account is not Aniche's position and is not carried.

Scope test for one-lane rows. A row is kept when the author states, in his own voice, what the interface of a type, a function, or a module must accept, return, expose, or hide, at any size from a method to a business module. Both lanes kept module-level rows of this kind (deep modules, internal classes, designing for other users), so a one-lane module row is kept by the same test (ANIX99, ANIX100, ANIX103). A row is rejected when the text presents the choice as one team's decision in an example (ANIX101, ANIX102, ANIX58), as an option left to the reader (ANIX12, ANIX31, ANIX92), or as a choice of communication style between modules or services with no rule for a type, a function, or a name (ANIX108).

## Quote fixes

The quote check on `positions-claude.md` reported 155 phrases, 0 missing, and 3 over 15 words (ANIC16, ANIC63, ANIC72). The check on `positions-codex.md` reported 289 phrases, 0 missing, and 2 over 15 words (ANIX55, ANIX100). Each was cut to an exact substring of at most 15 words in the lane file; the Note of each line records the cut. After the cuts both checks report 0 missing and 0 over 15 words.

Two Codex quotes contain curly quotes inside them (ANIX11, ANIX97), which `quote_check.py` splits into fragments. Both were checked by hand and occur in the text as written.

## Matches

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| ANIC1 | ANIX1 | both | split:S1:one | split:S1:one |  |
| ANIC2 | ANIX2 | both | split:S4:other | split:S4:other | split-row: ANIC2 also covers ANIX9. |
| ANIC2 | ANIX9 | both | split:S4:other | split:S4:one | split-row: ANIX9 states as its own rule the limit that ANIC2 gives as a condition (keep related pieces together, no micro classes). Coded split:S4:one in positions.md, because the limit answers the S4 question on the fewer-types side. |
| ANIC3 | ANIX1 | both | refines:M1 | split:S1:one | split-row: ANIX1 holds the size-first heuristic for methods in its rule; ANIC3 states it as its own rule. |
| ANIC3 | ANIX2 | both | refines:M1 | split:S4:other | split-row: ANIX2 holds the size-first heuristic for classes in its condition. |
| ANIC4 | ANIX3 | both | refines:F1 | split:S1:one | split-row: ANIC4 also covers ANIX4. |
| ANIC4 | ANIX4 | both | refines:F1 | agrees:F2 | split-row: ANIX4 is the naming criterion that ANIC4 lists among its extraction criteria. |
| ANIC5 | ANIX6 | both | agrees:W2 | split:S4:other |  |
| ANIC6 | ANIX5 | both | split:S4:other | split:S4:other | split-row: ANIC6 also covers ANIX7. |
| ANIC6 | ANIX7 | both | split:S4:other | refines:W19 | split-row: ANIX7 is the name-and-package test that ANIC6 states in its rule. |
| ANIC7 | ANIX10 | both | agrees:O1 | split:S4:one | account: John Ousterhout, in both lanes. Not carried to positions.md. |
| ANIC8 | ANIX11 | both | agrees:F1 | refines:M18 |  |
| ANIC9 |  | a-only | new |  | Confirmed: #s008.9 says the pattern is about continually searching for the right name and refactoring, and the author prefers not to dwell on initial names. ANIX19 has it only as a condition. |
| ANIC10 | ANIX13 | both | agrees:F11 | agrees:F11 |  |
| ANIC11 | ANIX16 | both | agrees:W18 | refines:W18 |  |
| ANIC12 | ANIX17 | both | new | new |  |
| ANIC13 | ANIX18 | both | new | agrees:M5 |  |
| ANIC14 | ANIX20 | both | new | new | split-row: ANIC14 also covers ANIX21. |
| ANIC14 | ANIX21 | both | new | split:S1:one | split-row |
| ANIC15 | ANIX22 | both | opposes:O10 | refines:M9 |  |
| ANIC16 | ANIX8 | both | split:S1:other | split:S1:other | Quote fix: ANIC16 quote "Separating blocks of code with code comments is a great way to explain the upcoming code." (16 words) cut to "blocks of code with code comments is a great way to explain the upcoming code". |
| ANIC17 | ANIX23 | both | new | new |  |
| ANIC18 | ANIX24 | both | split:S4:other | split:S4:other |  |
| ANIC19 | ANIX25 | both | split:S4:other | split:S4:other |  |
| ANIC20 | ANIX26 | both | agrees:F5 | refines:M19 |  |
| ANIC21 | ANIX29 | both | refines:F5 | refines:M4 | split-row: ANIC21 also covers ANIX30. |
| ANIC21 | ANIX30 | both | refines:F5 | new | split-row: ANIX30 is the service-as-entry-point rule that ANIC21 gives as a condition. |
| ANIC22 | ANIX28 | both | agrees:D3 | agrees:D3 | split-row: ANIC22 also covers ANIX85. |
| ANIC22 | ANIX85 | both | agrees:D3 | agrees:D3 | split-row |
| ANIC23 | ANIX32 | both | new | refines:O10 |  |
| ANIC24 | ANIX34 | both | agrees:O7 | agrees:O7 | split-row: ANIC24 also covers ANIX33. |
| ANIC24 | ANIX33 | both | agrees:O7 | refines:O7 | split-row: ANIX33 is the throw case that ANIC24 gives as a condition. |
| ANIC25 | ANIX35 | both | agrees:O7 | agrees:O7 | account: John Ousterhout, in both lanes. Not carried to positions.md. |
| ANIC26 | ANIX36 | both | split:S4:other | split:S4:other | split-row: ANIC26 also covers ANIX37 and ANIX38. |
| ANIC26 | ANIX37 | both | split:S4:other | refines:F12 | split-row |
| ANIC26 | ANIX38 | both | split:S4:other | refines:M4 | split-row |
| ANIC27 | ANIX39 | both | split:S3:one | split:S3:one |  |
|  | ANIX27 | b-only |  | new | Confirmed: #s009.5 says the class "shouldn't allow an Offering to be created" with an empty course or a negative maximum. |
| ANIC28 | ANIX40 | both | agrees:W16 | refines:W16 | split-row: ANIC28 also covers ANIX41 to ANIX44. |
| ANIC28 | ANIX41 | both | agrees:W16 | refines:W16 | split-row |
| ANIC28 | ANIX42 | both | agrees:W16 | new | split-row |
| ANIC28 | ANIX43 | both | agrees:W16 | refines:W12 | split-row |
| ANIC28 | ANIX44 | both | agrees:W16 | refines:O10 | split-row |
| ANIC29 | ANIX45 | both | agrees:M4 | split:S4:other |  |
| ANIC30 | ANIX46 | both | agrees:M19 | refines:M19 |  |
| ANIC31 | ANIX47 | both | opposes:F10 | opposes:F10 |  |
| ANIC32 | ANIX49 | both | agrees:W15 | agrees:W15 | #s009.15 states the getter rule as the author's own ("unbreakable") and then defines CQS. positions.md keeps the getter rule; the CQS sentence is a definition. |
| ANIC33 | ANIX48 | both | agrees:M19 | refines:M19 |  |
| ANIC34 | ANIX50 | both | agrees:O31 | refines:O31 |  |
| ANIC35 | ANIX51 | both | refines:M19 | refines:M19 |  |
| ANIC36 | ANIX52 | both | new | refines:M15 |  |
| ANIC37 | ANIX54 | both | new | new | split-row: ANIC37 also covers ANIX55 and ANIX57. |
| ANIC37 | ANIX55 | both | new | refines:M19 | split-row. Quote fix: ANIX55 quote "All operations in the offering or its internal domain objects must go through the aggregate root." (16 words) cut to "operations in the offering or its internal domain objects must go through the aggregate root". |
| ANIC37 | ANIX57 | both | new | new | split-row |
| ANIC38 | ANIX56 | both | new | new |  |
|  | ANIX31 | b-only |  | new | Rejected: the box "Concurrency and design" (#s009.5) offers removing the field as one of two options, says the author will not dive into it, and its rule is to remember nonfunctional requirements, which is no type rule. |
|  | ANIX58 | b-only |  | refines:F7 | Rejected: #s009.20 introduces Enrollment as a step of one example; the general rule is the lane's own generalization. |
| ANIC39 | ANIX60 | both | agrees:M22 | agrees:M22 |  |
| ANIC40 | ANIX61 | both | agrees:O2 | agrees:O2 | split-row: ANIX61 also covers ANIC52. |
| ANIC52 | ANIX61 | both | agrees:W5 | agrees:O2 | split-row: ANIX61 states that interfaces stay stable, which is ANIC52's rule. |
| ANIC41 | ANIX63 | both | refines:D8 | opposes:D8 | split-row: ANIC41 also covers ANIX64. |
| ANIC41 | ANIX64 | both | refines:D8 | new | split-row: ANIX64 is the keep-wrappers-simple rule that ANIC41 gives as a condition. |
| ANIC42 | ANIX53 | both | split:S3:one | split:S3:one |  |
| ANIC43 | ANIX65 | both | new | new |  |
| ANIC44 | ANIX59 | both | new | refines:M6 | split-row: ANIC44 also covers ANIX66. |
| ANIC44 | ANIX66 | both | new | split:S4:other | split-row |
| ANIC45 |  | a-only | agrees:F7 |  | Confirmed: #s010.13 changes the Bot interface to take a Message, "manageable if the bot isn't widely used". ANIX67 mentions changing the interface only as a condition of the wrapper rule, without the rule to pass the domain object. |
| ANIC46 | ANIX67 | both | new | refines:O24 |  |
| ANIC47 | ANIX68 | both | agrees:D4 | refines:D4 | split-row: ANIC47 also covers ANIX69. |
| ANIC47 | ANIX69 | both | agrees:D4 | new | split-row: ANIX69 is the entities-are-not-injected rule that ANIC47 gives as a condition. |
| ANIC48 | ANIX70 | both | agrees:W8 | refines:W8 |  |
| ANIC49 | ANIX71 | both | opposes:F12 | refines:M22 |  |
| ANIC50 | ANIX76 | both | agrees:O17 | refines:O17 |  |
| ANIC51 | ANIX78 | both | agrees:O5 | agrees:O5 |  |
| ANIC53 | ANIX62 | both | agrees:M6 | agrees:M6 |  |
|  | ANIX75 | b-only |  | agrees:O2 | Confirmed: #s011.5 says a good abstraction separates the "what" from the "how". ANIC53 shares only its condition (keep the abstraction small), which is carried with ANIX62. |
|  | ANIX74 | b-only |  | new | Confirmed: #s011.4 says that sometimes using the abstraction directly is enough, and that designing an extension point (or not) depends on how the abstraction is used. |
|  | ANIX77 | b-only |  | new | Confirmed: #s011.5 says writing the concrete implementations of a good abstraction "should be easy". |
|  | ANIX79 | b-only |  | refines:M23 | Confirmed: #s011.5 says a good abstraction lets you plug and unplug implementations "without requiring any changes in the code". |
| ANIC54 | ANIX80 | both | agrees:W6 | refines:W6 |  |
| ANIC55 | ANIX81 | both | agrees:O12 | split:S4:one | split-row: ANIC55 also covers ANIX82. |
| ANIC55 | ANIX82 | both | agrees:O12 | refines:D3 | split-row |
| ANIC56 | ANIX84 | both | agrees:M23 | refines:M25 |  |
| ANIC57 | ANIX83 | both | new | agrees:M25 | account: Sandi Metz, in both lanes. Not carried to positions.md. |
| ANIC58 | ANIX72 | both | refines:M22 | refines:M26 |  |
| ANIC59 | ANIX73 | both | opposes:F12 | opposes:F12 |  |
| ANIC60 | ANIX86 | both | refines:M22 | opposes:W5 |  |
| ANIC61 | ANIX87 | both | agrees:O2 | agrees:W18 |  |
| ANIC62 | ANIX88 | both | agrees:F12 | refines:O2 |  |
| ANIC63 | ANIX89 | both | new | new | Quote fix: ANIC63 quote "Unless there's a valid reason to do so, you shouldn't overlook the advantages the infrastructure offers." (16 words) cut to "you shouldn't overlook the advantages the infrastructure offers"; the condition stays in Condition or limit. |
| ANIC64 | ANIX90 | both | agrees:D8 | split:S3:one |  |
| ANIC65 | ANIX91 | both | opposes:D8 | opposes:D8 |  |
|  | ANIX92 | b-only |  | refines:M3 | Rejected: #s012.12 leaves the extra layer to the reader ("It's up to you to determine"), so it states an option, not a rule. |
| ANIC66 | ANIX93 | both | agrees:O7 | agrees:O7 |  |
| ANIC67 | ANIX94 | both | new | refines:O7 | split-row: ANIC67 also covers ANIX95. |
| ANIC67 | ANIX95 | both | new | new | split-row |
| ANIC68 | ANIX96 | both | refines:O1 | agrees:O1 |  |
| ANIC69 | ANIX97 | both | agrees:O1 | agrees:O1 | account: John Ousterhout, in both lanes. Not carried to positions.md. |
| ANIC70 | ANIX98 | both | agrees:D1 | agrees:D1 |  |
|  | ANIX99 | b-only |  | new | Confirmed: #s013.9 says the API of a module "should be able to understand requests compatible with its previous versions", for large modularized systems. |
|  | ANIX100 | b-only |  | new | Confirmed: #s013.9, forward compatibility. Quote fix: ANIX100 quote "handle requests gracefully, even if they are in formats that the modules do not yet understand" (16 words) cut to "requests gracefully, even if they are in formats that the modules do not yet understand". |
|  | ANIX101 | b-only |  | new | Rejected: in #s013.19 the add-only enumerations are the example team's decision for one API, an application of the backward-compatibility rule ANIX99. |
|  | ANIX102 | b-only |  | new | Rejected: in #s013.19 the add-only response fields are the example team's decision for one API, an application of ANIX99. |
|  | ANIX103 | b-only |  | refines:O14 | Confirmed: #s013.10 says modules should offer clean ways for other modules to extend their functionality. |
| ANIC72 | ANIX104 | both | agrees:O4 | refines:O4 | Quote fix: ANIC72 quote "It is crucial to carefully reason what needs to be decoupled and not abstract everything arbitrarily." (16 words) cut to "carefully reason what needs to be decoupled and not abstract everything arbitrarily". |
| ANIC71 | ANIX105 | both | agrees:D12 | refines:O2 | split-row: ANIC71 also covers ANIX106 and ANIX107. |
| ANIC71 | ANIX106 | both | agrees:D12 | refines:D12 | split-row |
| ANIC71 | ANIX107 | both | agrees:D12 | agrees:D12 | split-row |
|  | ANIX12 | b-only |  | refines:M16 | Rejected: #s008.7 accepts passing ImportResult to private methods as "good-enough design" in one example and says there are other ways; the author states no rule. |
|  | ANIX14 | b-only |  | agrees:O8 | Confirmed: #s008.9 lists "Is the class name fitting and representative of the concept?" among the naming questions, beside the method and interface questions both lanes kept. |
|  | ANIX15 | b-only |  | refines:O8 | Confirmed: #s008.9, the attribute-name question in the same list. |
|  | ANIX19 | b-only |  | agrees:O8 | Confirmed: #s008.9 says good variable names let developers grasp a method's purpose. |
|  | ANIX108 | b-only |  | new | Rejected: #s013.18 weighs event-driven architecture between modules and services; it is architecture, not the design of a type, function, or name. |
