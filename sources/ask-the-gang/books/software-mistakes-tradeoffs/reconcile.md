# software-mistakes-tradeoffs: reconciliation

A is the claude extractor (survey ids LELC) and B is the codex extractor (survey ids LELX). The book has two authors, Tomasz Lelek and Jon Skeet; both count as the book's own voice. Two rows match when they state the same rule, wherever the book states it. When one row of a lane covers rules that the other lane wrote as several rows, the row appears on one line for each pair, and the Note says `split-row`. Relation A and Relation B are copied as each lane wrote them. Where they differ, the Note gives the code chosen for `positions.md` and the reason.

An `a-only` or `b-only` line is either confirmed by reading its passage, and carried to `positions.md`, or not carried, with the reason. A one-lane row is confirmed when its passage states the rule and the rule passes the schema's test for a position: a rule on the design of a type, a function, or a name in production code. Release process and version numbering, network API addressing and version negotiation, system-level rules for services and deduplication, threading and execution-model choices, tooling choices, techniques inside a function body, and facts with no rule are not carried. An account (a statement the authors quote from someone else) is not carried.

Three rows (LELX20, LELX49, and LELC39) state the condition of a matched rule as a rule of their own. Each is paired with that rule as a split-row line and merged into its position. LELC60 and LELX98 come from one passage, and LELC60's rule includes LELX98's; they are one position. Where one codex row states one rule in several chapters as separate rows (LELX70, LELX85, LELX126), the rows are merged into one position, as the schema asks.

Quote fixes. The quote check on `positions-codex.md` found 0 missing quotes and 13 quotes over 15 words in 12 rows. Each was cut to an exact substring of at most 15 words in `positions-codex.md`; the Note of the row's first line gives the cut. `positions-claude.md` needed no fix.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| LELC1 | LELX2 | both | agrees:O29 | agrees:O29 | - |
| LELC2 | LELX6 | both | agrees:W8 | agrees:D4 | Lanes differ: C agrees:W8, X agrees:D4. Chose agrees:W8, because the rule is about doing without a singleton, which W8 calls a global; D4 is the general injection rule. also: agrees:D4. |
| LELC3 | LELX1 | both | refines:W2 | refines:W2 | - |
| LELC4 | LELX8 | both | agrees:M25 | refines:M25 | split-row. Lanes differ: C agrees:M25, X refines:M25. The C row states the incidental-duplication rule, which is M25's "accidental duplicates" answer with no condition that changes a cell. Quote fix: the 16-word quote "The fact that two things look identical ..." was cut to "two things look identical doesn’t mean they will solve the same business goal". |
| LELC5 | LELX8 | both | new | refines:M25 | split-row. Lanes differ: C new, X refines:M25. Chose refines:M25: M25 answers whether to merge duplicates, and this rule adds when, after common patterns appear, which can turn a Change cell into Keep for young code. |
| LELC6 | LELX7 | both | agrees:D12 | refines:D12 | Lanes differ: C agrees:D12, X refines:D12. Chose refines:D12: the book adds a case D12 leaves open, a shared library for hard security logic, which can turn a Keep-duplicate cell into Change. Quote fix in positions-codex.md: the 16-word quote "Sometimes it is worth keeping duplicated code because ..." was cut to "keeping duplicated code because it provides flexibility and reduces coordination between teams". |
| LELC7 | LELX10 | both | agrees:O15 | agrees:O14 | Lanes differ: C agrees:O15, X agrees:O14. Chose O15, the closer id: a generic parent that holds an `instanceof` case for one subtype is O15's "Special-General Mixture". |
| LELC8 | LELX11 | both | refines:O28 | new | split-row. The inheritance part of LELC8. Lanes differ: C refines:O28, X new. Chose refines:O28: O28 prefers composition, and the book names the case where a parent skeleton fits. |
| LELC8 | LELX12 | both | refines:O28 | split:S4:other | split-row. The composition part of LELC8. Lanes differ: C refines:O28, X split:S4:other. Chose agrees:O28: the question is inheritance or composition, which O28 answers the same way; it is not how many types (S4). |
| LELC9 | LELX17 | both | opposes:O7 | new | split-row. Lanes differ: C opposes:O7, X new. Chose opposes:O7: both answer whether a method's interface should show the exceptions it throws, and the book says to declare them for unknown callers where O7 says to reduce them. LELX20 states this row's own condition (unchecked is reasonable when you own both sides) as a rule, so it is merged here. also: refines:O7. |
| LELC9 | LELX20 | both | opposes:O7 | new | split-row. Lanes differ: C opposes:O7, X new. Chose opposes:O7: both answer whether a method's interface should show the exceptions it throws, and the book says to declare them for unknown callers where O7 says to reduce them. LELX20 states this row's own condition (unchecked is reasonable when you own both sides) as a rule, so it is merged here. also: refines:O7. |
| LELC10 | LELX15 | both | new | new | - |
| LELC11 | LELX19 | both | agrees:O10 | refines:O10 | Lanes differ: C agrees:O10, X refines:O10. Chose refines:O10: the book puts the unchecked exceptions in the signature and exempts private methods, a case O10 does not separate. |
| LELC12 | LELX16 | both | new | refines:O7 | Lanes differ: C new, X refines:O7. Chose refines:O7: O7 aggregates exceptions so that one handler serves many, and the book adds that the handler catches specific types, not `Exception`, unless no handling is type-specific. |
| LELC13 | LELX21 | both | new | new | - |
| LELC14 | LELX22 | both | opposes:O7 | refines:O7 | Lanes differ: C opposes:O7, X refines:O7. Chose refines:O7: letting the exception travel to the level that handles it reduces the places that handle it, as O7 asks; the book adds that the method declares it. It does not answer the question differently, so opposes does not fit. Quote fix: the 17-word quote "If you want to rethrow the exception to a higher level, then you should not log it" was cut to "If you want to rethrow the exception to a higher level". |
| LELC15 | - | a-only | new | - | Claude only, confirmed in s010.7: "We can use a logger" after the decision to handle the exception at this level. |
| LELC16 | LELX23 | both | new | new | - |
| LELC17 | LELX24 | both | refines:M17 | new | Lanes differ: C refines:M17, X new. Chose refines:M17: M17 prefers exceptions to error codes, and the book limits them to exceptional situations. |
| LELC18 | LELX25 | both | refines:D8 | refines:D8 | Quote fix: the 16-word quote "Most often, introducing a domain-specific exception ..." was cut to "introducing a domain-specific exception would give us more benefits than its cost of maintenance". |
| LELC19 | LELX26 | both | agrees:O8 | refines:O8 | Lanes differ: C agrees:O8, X refines:O8. Chose agrees:O8: a name that tells why and where is O8's precise name, and no cell changes. |
| LELC20 | LELX27 | both | new | new | - |
| LELC21 | LELX30 | both | new | new | - |
| LELC22 | LELX31 | both | refines:M17 | opposes:M17 | split-row. The Try-return part of LELC22. Lanes differ: C refines:M17, X opposes:M17. Chose refines:M17: M17 calls a returned error value "a reasonable convention" when applied narrowly and consistently, and the book limits Try to functional-style code. |
| LELC22 | LELX32 | both | refines:M17 | refines:O7 | split-row. The default-value part of LELC22. Lanes differ: C refines:M17, X refines:O7. Chose refines:O7: returning a sane default masks the failure low down, as O7 allows, and the book adds that without a sane default the method returns Try to the caller. |
| LELC23 | LELX33 | both | agrees:M17 | new | Lanes differ: C agrees:M17, X new. Chose agrees:M17: M17 accepts a returned error value when it is applied consistently, which is this rule. |
| LELC24 | LELX14 | both | new | refines:O7 | Lanes differ: C new, X refines:O7. Chose new: no baseline position speaks of catching a virtual machine `Error`. LELX14 also says to handle exceptions when graceful recovery is possible; that part is a definition of the exception hierarchy and is not carried as its own row. |
| LELC25 | LELX34 | both | agrees:M26 | refines:M26 | Lanes differ: C agrees:M26, X refines:M26. Chose agrees:M26: start small and add on demand is M26's answer; the book's reason (removal is breaking) changes no cell. |
| LELC26 | - | a-only | agrees:F12 | - | Claude only, confirmed in s011.3: the book starts "without extensibility points" because early patterns add abstraction levels. |
| LELC27 | LELX35 | both | refines:D8 | refines:M22 | split-row. The interface part of LELC27. Lanes differ: C refines:D8, X refines:M22. Chose refines:D8: the dependency is a third-party library, and the book adds that clients may supply their own implementation. |
| LELC27 | LELX37 | both | refines:D8 | agrees:O5 | split-row. The default-implementation part of LELC27. Lanes differ: C refines:D8 with agrees:O5 as a second code, X agrees:O5. Chose agrees:O5: "give defaults" is O5's answer. |
| LELC28 | LELX39 | both | new | refines:O7 | Lanes differ: C new, X refines:O7. Chose refines:O7: catching and logging an exception from a client hook masks it low down, and the book adds the case of hooks whose contract forbids throwing. |
| LELC29 | LELX40 | both | new | refines:O31 | Lanes differ: C new, X refines:O31. Chose refines:O31: O31 says not to expose internal structures, and the book adds the case of stateful objects handed to code you do not own. Quote fix: the 16-word quote "You need to be careful when passing any internal state ..." was cut to "careful when passing any internal state to the code you don’t own". |
| LELC30 | LELX43 | both | new | new | - |
| LELC31 | - | a-only | new | - | Claude only, confirmed in s011.11: the wrapper "does not create a copy" and is "explicit and fail-fast". |
| LELC32 | LELX49 | both | refines:D8 | opposes:D8 | split-row. LELX49 states this row's own condition (passing settings through can be reasonable) as a rule, so it is merged here. |
| LELC32 | LELX50 | both | refines:D8 | refines:D8 | split-row. LELX49 states this row's own condition (passing settings through can be reasonable) as a rule, so it is merged here. |
| LELC33 | LELX46 | both | agrees:D3 | agrees:D3 | - |
| LELC34 | LELX48 | both | refines:D8 | opposes:D8 | split-row. The abstraction-layer part of LELC34. Lanes differ: C refines:D8, X opposes:D8. Chose refines:D8: the book also hides libraries behind its own layer, and adds when ("if we know that this probability is high"), where D8 says always. The direction is the same, so opposes does not fit. |
| LELC34 | LELX104 | both | refines:D8 | refines:D8 | split-row. The public-API part of LELC34. |
| LELC35 | - | a-only | agrees:D8 | - | Claude only, confirmed in s020.4. It counts as a type rule because the reason is that framework annotations couple every class to the framework. |
| LELC36 | LELX57 | both | agrees:F7 | agrees:F7 | - |
| LELC37 | LELX54 | both | agrees:O8 | refines:O8 | split-row. The distinct-types part of LELC37. Lanes differ: C agrees:O8, X refines:O8. Chose agrees:O8: "distinct types where two kinds could be swapped" is O8's answer. LELC39 states this rule's own condition (where no type matches, document the intent in names, comments, or documentation), which LELX54 also gives as a condition, so it is merged here. |
| LELC37 | LELX58 | both | agrees:O8 | new | split-row. The choose-by-question part of LELC37. |
| LELC38 | LELX65 | both | agrees:F6 | agrees:F6 | - |
| LELC39 | LELX54 | both | new | refines:O8 | split-row. The distinct-types part of LELC37. Lanes differ: C agrees:O8, X refines:O8. Chose agrees:O8: "distinct types where two kinds could be swapped" is O8's answer. LELC39 states this rule's own condition (where no type matches, document the intent in names, comments, or documentation), which LELX54 also gives as a condition, so it is merged here. |
| LELC40 | LELX55 | both | new | new | - |
| LELC41 | LELX62 | both | new | new | split-row. The keep-as-given part of LELC41. |
| LELC41 | LELX63 | both | new | new | split-row. The derived-values part of LELC41. LELX63 and LELX64 state it for UTC values and for time zone IDs. |
| LELC41 | LELX64 | both | new | new | split-row. The derived-values part of LELC41. LELX63 and LELX64 state it for UTC values and for time zone IDs. |
| LELC42 | LELX66 | both | new | new | - |
| LELC43 | LELX67 | both | split:S3:one | refines:D6 | Lanes differ: C split:S3:one, X refines:D6. Chose refines:D6: the question is where conversions happen, not whether a data-only type is right (S3); D6 translates at the boundary, and the book adds early on the way in and late on the way out. |
| LELC44 | LELX68 | both | agrees:M25 | agrees:M25 | split-row on LELX68, which also covers LELC52. |
| LELC45 | LELX69 | both | agrees:F6 | refines:F6 | Lanes differ: C agrees:F6, X refines:F6. Chose agrees:F6: a domain concept as its own value type is F6's answer, and no cell changes. |
| LELC46 | LELX70 | both | agrees:D4 | refines:D4 | split-row. LELX70, LELX85, and LELX126 state one rule in three chapters, as LELC46 does; one row. Lanes differ: X70 refines:D4, X85 agrees:W7, others agrees:D4. Chose agrees:D4. |
| LELC46 | LELX85 | both | agrees:D4 | agrees:W7 | split-row. LELX70, LELX85, and LELX126 state one rule in three chapters, as LELC46 does; one row. Lanes differ: X70 refines:D4, X85 agrees:W7, others agrees:D4. Chose agrees:D4. |
| LELC46 | LELX126 | both | agrees:D4 | agrees:D4 | split-row. LELX70, LELX85, and LELX126 state one rule in three chapters, as LELC46 does; one row. Lanes differ: X70 refines:D4, X85 agrees:W7, others agrees:D4. Chose agrees:D4. |
| LELC47 | LELX71 | both | agrees:W12 | refines:M22 | Lanes differ: C agrees:W12, X refines:M22. Chose agrees:W12: a thin wrapper interface around a library class that tests cannot fake is W12's answer. |
| LELC48 | LELX72 | both | opposes:O5 | opposes:O5 | split-row. The time-zone part of LELC48. |
| LELC48 | LELX74 | both | opposes:O5 | new | split-row. The culture part of LELC48. Lanes differ: C opposes:O5, X new. Chose opposes:O5: O5 says to give defaults, and the book says not to rely on the system default culture. |
| LELC49 | LELX73 | both | new | refines:W2 | Lanes differ: C new, X refines:W2. Chose new: W2 is about the visibility of a method to be tested, and this rule is about its parameters (only the values it needs). |
| LELC50 | LELX75 | both | agrees:O8 | agrees:O8 | - |
| LELC51 | LELX76 | both | new | new | - |
| LELC52 | LELX68 | both | agrees:M25 | agrees:M25 | split-row on LELX68, which also covers LELC44. LELX77 states the audience part of this rule. Lanes differ: X77 new. Chose agrees:M25: write the code once and call it everywhere. |
| LELC52 | LELX77 | both | agrees:M25 | new | split-row on LELX68, which also covers LELC44. LELX77 states the audience part of this rule. Lanes differ: X77 new. Chose agrees:M25: write the code once and call it everywhere. |
| LELC53 | LELX78 | both | new | new | - |
| LELC54 | LELX79 | both | split:S3:one | split:S3:one | - |
| LELC55 | LELX80 | both | new | split:S1:one | split-row. The short-methods part of LELC55. Weak: the book endorses short methods in passing ("I certainly support") with no threshold. The Claude lane left it out as its own rule. |
| LELC55 | LELX81 | both | new | agrees:O8 | split-row. The names part of LELC55. |
| LELC55 | LELX83 | both | new | agrees:O36 | split-row. The comments part of LELC55. Lanes differ: C new, X agrees:O36. Chose agrees:O36: O36 documents code that breaks what readers expect, which is the corner case where a simpler approach would fail. |
| LELC56 | LELX82 | both | opposes:M9 | refines:M9 | Lanes differ: C opposes:M9, X refines:M9. Chose refines:M9: M9 allows comments on some interfaces private to a team, and the book adds the case of a package-private method with complex date logic. It allows such a comment and does not require it, so opposes does not fit. |
| LELC57 | LELX100 | both | new | new | - |
| LELC58 | LELX102 | both | opposes:W10 | opposes:W10 | Both lanes mark this as an account: Josh Bloch's "Design for inheritance, or prohibit it", which the author says he favors. Not carried to positions.md, because an account never counts as the authors' position. The authors' own follow-on rule is the position from LELC59 and LELX101. |
| LELC59 | LELX101 | both | new | refines:O10 | Lanes differ: C new, X refines:O10. Chose refines:O10: O10 asks an interface comment to give the behavior, and the book adds the call between overridable methods as part of it. |
| LELC60 | LELX98 | both | new | new | LELC60 includes the rule of LELX98 (add a method to an interface only with a reasonable default implementation), from the same passage; one position. |
| LELC61 | LELX105 | both | refines:M11 | refines:F7 | Lanes differ: C refines:M11, X refines:F7. Chose refines:M11: the question is a parameter list, and the book's trigger is growth with each feature, not a count. also: refines:F7. Quote fix: the 16-word quote "a list of parameters that keeps expanding each time you want to add a new feature" was cut to "a list of parameters that keeps expanding each time you want". |
| LELC62 | LELX106 | both | new | agrees:O21 | Lanes differ: C new, X agrees:O21. Chose agrees:O21: expose what callers need and no more. |
| LELC63 | LELX107 | both | new | new | - |
| LELC64 | LELX108 | both | agrees:O8 | new | split-row. The name part of LELX108. |
| LELC65 | LELX108 | both | new | new | split-row. The method-not-property part of LELX108. |
| LELC66 | LELX115 | both | split:S3:one | agrees:D6 | Lanes differ: C split:S3:one, X agrees:D6. Chose agrees:D6: the rule is a translation at the boundary between API versions and the internal model, which is D6; it does not answer whether a data-only type is right (S3). |
| LELC67 | LELX114 | both | new | new | Quote fix: the 16-word quote "accept a list of fields that should be updated, along with ..." was cut to "accept a list of fields that should be updated". |
| LELC68 | LELX118 | both | refines:F6 | refines:F6 | - |
| LELC69 | LELX119 | both | agrees:F7 | refines:F7 | Lanes differ: C agrees:F7, X refines:F7. Chose agrees:F7: the schema case changes no cell. |
| LELC70 | LELX122 | both | new | new | split-row. The fixed-enum part of LELC70. |
| LELC70 | LELX123 | both | new | new | split-row. The extensible-enum part of LELC70. |
| LELC71 | LELX124 | both | new | new | - |
| LELC72 | LELX125 | both | split:S3:one | split:S3:one | - |
| LELC73 | LELX127 | both | refines:D4 | refines:W7 | Lanes differ: C refines:D4, X refines:W7. Both fit; the codebook order takes the first, and D4 is the closer question (how dependencies are supplied). also: refines:W7. |
| LELC74 | LELX129 | both | new | new | Quote fix: two quotes of 16 words were cut. "The reactive processing should be implemented ..." became "reactive processing should be implemented from the producer to the last consumer", and "It does not play well ..." became "does not play well if we want to use it for parallelizing only small parts". |
| LELC75 | LELX133 | both | agrees:F6 | new | split-row. The hide-every-mutator part of LELC75. Lanes differ: C agrees:F6, X new. Chose agrees:F6. |
| LELC75 | LELX134 | both | agrees:F6 | new | split-row. The change-creates-a-new-object part of LELC75. F6 says a value object is immutable, not how a change is made; the codebook names modifiers on an immutable object as new. |
| LELC76 | LELX91 | both | opposes:W15 | new | split-row. The atomic-operation part of LELC76. |
| LELC76 | LELX92 | both | opposes:W15 | opposes:W15 | split-row. The Boolean-result part of LELC76. Both lanes chose opposes:W15. also: refines:F9. |
| LELC77 | LELX88 | both | new | new | - |
| LELC78 | LELX86 | both | agrees:M6 | refines:M6 | Lanes differ: C agrees:M6, X refines:M6. Chose agrees:M6: a small interface is M6's answer, and ease of faking changes no cell. |
| - | LELX3 | b-only | - | new | Confirmed in s008.5: "you need to make it thread-safe" when threads share the singleton. |
| - | LELX4 | b-only | - | new | Not carried: an initialization technique for one singleton, given as a step, not a rule on the type. |
| - | LELX5 | b-only | - | new | Confirmed in s020.3: "we should create an instance of the InventoryService for each thread". |
| - | LELX9 | b-only | - | new | Not carried: a remark in parentheses on buffer size, with no rule on a type, function, or name. |
| - | LELX13 | b-only | - | agrees:O7 | Confirmed in s010.1: an API signals problems explicitly, and errors nobody can act on "should remain implicit". |
| - | LELX18 | b-only | - | new | Confirmed in s010.5. The book does not recommend the conversion in general; the rule holds when you do it. |
| - | LELX28 | b-only | - | new | Not carried: a rule on calling an executor (check the returned Future), not on designing an API. The Claude lane left it out for the same reason. |
| - | LELX29 | b-only | - | new | Confirmed in s010.12: "Such an API should return a promise". |
| - | LELX36 | b-only | - | refines:M6 | Confirmed in s011.5: "There is no need to add accessor methods". |
| - | LELX38 | b-only | - | new | Confirmed in s011.6: hooks let clients inject behavior between life-cycle phases. |
| - | LELX41 | b-only | - | new | Not carried: an execution-model assumption (client code may block) for synchronous extension points, like LELX130. |
| - | LELX42 | b-only | - | new | Confirmed in s011.9: listeners need not be waited on. |
| - | LELX44 | b-only | - | refines:M27 | Confirmed in s012.4: "the processing should be stateless". |
| - | LELX45 | b-only | - | refines:D4 | Confirmed in s012.10: the date-dependent function is passed in as a supplier. Quote fix: the 16-word quote "The function for providing an index for today ..." was cut to "can be mocked by passing a supplier function". |
| - | LELX47 | b-only | - | new | Not carried: a security rule on where passwords live, not a rule on a type's design. |
| - | LELX51 | b-only | - | refines:O17 | Confirmed in s013.10: a default for the new setting keeps the change backward compatible. |
| - | LELX52 | b-only | - | agrees:O2 | Confirmed in s013.15: rewriting the user's configuration is called "awful" and couples the components. |
| - | LELX53 | b-only | - | new | Confirmed in s013.16: "we should support both ways of providing passwords". |
| - | LELX56 | b-only | - | agrees:O2 | Confirmed in s014.3: "you shouldn't need to know which epoch is used internally". |
| - | LELX59 | b-only | - | new | Confirmed in s014.5: "UTC offsets themselves are not time zones". |
| - | LELX60 | b-only | - | refines:W22 | Not carried: time zone abbreviations are data values shown to users, not names in code. The Claude lane left it out for the same reason. Quote fix: the 17-word quote "Abbreviations can be useful to display to users, but ..." was cut to "you should avoid them for every other purpose". |
| - | LELX61 | b-only | - | refines:M26 | Confirmed in s014.8: "not building in more flexibility than you need". |
| - | LELX84 | b-only | - | new | Confirmed in s016.4: "create a wrapper around the blocking code" whose methods return a promise. |
| - | LELX87 | b-only | - | refines:F9 | Confirmed in s017.5: "All get operations ... should also be idempotent". Quote fix: the 16-word quote "All get operations, such as getting the data from an HTTP endpoint, ..." was cut to "getting the data from an HTTP endpoint, should also be idempotent". |
| - | LELX89 | b-only | - | new | Not carried: a system-level rule for deduplication across services (every event carries an id), like LELX90, LELX93, and LELX94. |
| - | LELX90 | b-only | - | new | Not carried: a rule on a service deployment behind a load balancer, not on a type. |
| - | LELX93 | b-only | - | split:S4:other | Not carried: a system-level rule on where deduplication sits, not a rule on one type or function. |
| - | LELX94 | b-only | - | new | Not carried: a system-level rule on processing services. The Claude lane left it out for the same reason. |
| - | LELX95 | b-only | - | new | Not carried: a statement of what counts as a breaking change, with no design rule. The design consequence (keep things internal) is LELC62. |
| - | LELX96 | b-only | - | new | Not carried: a fact about named arguments in C#, with no rule. |
| - | LELX97 | b-only | - | new | Not carried: a fact about binary compatibility, with no rule. |
| - | LELX99 | b-only | - | new | Not carried: an account of Hyrum Wright (Hyrum's Law), not the authors' position. |
| - | LELX103 | b-only | - | new | Not carried: how to classify a performance change for versioning, not a design rule. |
| - | LELX109 | b-only | - | new | Not carried: a release-process technique (a bridging minor version with an obsolete member). |
| - | LELX110 | b-only | - | new | Not carried: protocol design for version negotiation, with the mechanism left out of scope. |
| - | LELX111 | b-only | - | new | Not carried: network API version negotiation (which fields a client-specified version allows), like LELX110 and LELX113. |
| - | LELX112 | b-only | - | new | Not carried: network API version negotiation (what a full update may change under client-controlled versioning), like LELX110 and LELX113. The both-lane patch rule is kept. |
| - | LELX113 | b-only | - | new | Not carried: protocol design for version negotiation (where the major version goes). |
| - | LELX116 | b-only | - | new | Not carried: resource addressing in a network API. The Claude lane left it out for the same reason. |
| - | LELX117 | b-only | - | new | Not carried: a check to run before changing a schema field, not a design rule. |
| - | LELX120 | b-only | - | new | Not carried: a step in a protobuf migration procedure. |
| - | LELX121 | b-only | - | new | Confirmed in s019.21: "consider the transformations that are already being performed on that message". |
| - | LELX128 | b-only | - | new | Not carried: a rule on using a DI framework's container (create components one way only), a tooling choice. The neighbouring design rule is LELC35. |
| - | LELX130 | b-only | - | new | Not carried: an execution-model choice (which thread pool runs blocking work). |
| - | LELX131 | b-only | - | new | Not carried: a technique inside a function body. The Claude lane left recursion out for the same reason. |
| - | LELX132 | b-only | - | new | Not carried: a technique inside a function body (loop or recursion). The Claude lane left it out for the same reason. |
| - | LELX135 | b-only | - | new | Not carried: a memory technique for immutable lists, not a design rule. |
| - | LELX136 | b-only | - | new | Not carried: an initialization-timing tradeoff. The Claude lane left it out for the same reason. Quote fix: the 16-word quote "We need to choose between increased startup time ..." was cut to "choose between increased startup time versus increased first (or more) request handling time". |
