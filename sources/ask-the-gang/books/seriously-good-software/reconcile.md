# seriously-good-software: reconciliation

A is the claude extractor (survey ids FAEC, 61 rows) and B is the codex extractor (survey ids FAEX, 99 rows). Two rows match when they state the same rule, wherever the book states it. When one row of a lane covers rules that the other lane wrote as several rows, the row appears on one line for each pair, and the Note says `split-row`. Relation A and Relation B are copied as each lane wrote them. Where they differ, the Note gives the code chosen for `positions.md` and the reason.

Every claude row matched a codex row, so there is no `a-only` line. A `b-only` line is either confirmed by reading its passage, and carried to `positions.md`, or rejected, with the reason. An account (a statement Faella quotes from someone else) is not Faella's position and is not carried.

## Quote fixes

The quote check on `positions-claude.md` reported 105 phrases, 0 missing, and 0 over 15 words. It needed no fix.

The quote check on `positions-codex.md` reported 243 phrases, 0 missing, and 4 over 15 words. Each was cut to an exact substring in `positions-codex.md`. After the cuts the check reports 0 missing and 0 over 15 words.

- FAEX17: "When in desperate need of space, you may avoid object overhead by switching to integer IDs." (16 words) became "in desperate need of space, you may avoid object overhead by switching to integer IDs".
- FAEX41: "The modern suggested way to provide copy capability to a class is through a copy constructor" (16 words) became "modern suggested way to provide copy capability to a class is through a copy constructor".
- FAEX92: "distinguish the type V of the local value from the type S of the group summary" (16 words) became "the type V of the local value from the type S of the group summary".
- FAEX94: "The parametric function will be the only place responsible for computing the value of the function." (16 words) became "parametric function will be the only place responsible for computing the value of the function".

One codex quote passed the check but reversed its sense: FAEX1 quotes "you should necessarily store this information in the container", which in the text follows "I don't mean that" ({#s013.27}). `positions-codex.md` is unchanged; the position carried to `positions.md` quotes the full clause.

## Table

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| FAEC1 | FAEX63 | both | agrees:O8 | agrees:O8 | - |
| FAEC2 | FAEX64 | both | agrees:O8 | refines:O8 | Chose agrees:O8. O8 already allows short names when all uses are in view; no cell would change. |
| FAEC3 | FAEX65 | both | agrees:M14 | agrees:M14 | - |
| FAEC4 | FAEX66 | both | agrees:M8 | agrees:M8 | - |
| FAEC5 | FAEX67 | both | agrees:W22 | agrees:W22 | split-row. This line is the abbreviation part of FAEX67. |
| FAEC6 | FAEX67 | both | agrees:O30 | agrees:W22 | split-row. This line is the conventions part of FAEX67. Chose agrees:O30: following established conventions is O30's question, and W22 is about abbreviations. |
| FAEC7 | FAEX68 | both | agrees:O41 | agrees:O41 | - |
| FAEC8 | FAEX6 | both | new | new | - |
| FAEC9 | FAEX69 | both | new | new | - |
| FAEC10 | FAEX59 | both | new | new | - |
| FAEC11 | FAEX60 | both | new | split:S1:other | Chose new. Whether a local variable becomes a query method is not the S1 question of how far to split a function, and no baseline position addresses it. |
| FAEC12 | FAEX56 | both | split:S1:one | split:S1:one | - |
| FAEC13 | FAEX57 | both | split:S2:one | split:S1:one | split-row. This line is the Extract Method part of FAEC13. Chose split:S1:one: extracting a block to name its intention is F1's answer. S2 is about long names against short names with comments, and Faella asks for relatively short names (FAEC1), so the row takes no S2 side. |
| FAEC13 | FAEX58 | both | split:S2:one | agrees:M18 | split-row. This line is the abstraction-level part of FAEC13. Chose agrees:M18, which FAEC13 lists under `also`. S2 does not fit this rule. |
| FAEC14 | FAEX61 | both | new | new | - |
| FAEC15 | FAEX70 | both | opposes:M9 | agrees:O10 | Chose opposes:M9. M9 writes Javadocs only when absolutely necessary; Faella documents every public method, trivial getters included. The codebook puts opposes before agrees. |
| FAEC16 | FAEX73 | both | opposes:O10 | agrees:M9 | Chose agrees:M9. The frozen O10 does not say whether private methods get interface comments, so it gives no different answer to this question. |
| FAEC17 | FAEX74 | both | agrees:O10 | agrees:O10 | Own words differ: claude `yes`, codex `account: Joshua Bloch`. Chose yes. Faella confirms the recommendation in his own words ("this is indeed standard practice", {#s020.40}) and applies `@throws` in appendix B ({#s028.2}, 028.txt). |
| FAEC18 | FAEX24 | both | agrees:O10 | agrees:O10 | - |
| FAEC19 | FAEX23 | both | new | new | split-row. This line is the precondition part of FAEC19. |
| FAEC19 | FAEX27 | both | new | new | split-row. This line is the checked-exception part of FAEC19. |
| FAEC20 | FAEX26 | both | new | new | - |
| FAEC21 | FAEX30 | both | new | new | - |
| FAEC22 | FAEX34 | both | new | new | split-row. This line is the assertions part of FAEC22. |
| FAEC22 | FAEX35 | both | new | new | split-row. This line is the cost part of FAEC22. |
| FAEC23 | FAEX31 | both | new | new | split-row. This line is the `IllegalArgumentException` part of FAEC23. |
| FAEC23 | FAEX32 | both | new | new | split-row. This line is the `IllegalStateException` part of FAEC23. |
| FAEC24 | FAEX33 | both | new | new | - |
| FAEC25 | FAEX13 | both | new | new | Both lanes wrote `account: Joshua Bloch`. Not carried. Faella's own use of `IllegalArgumentException` for a state conflict stays as a condition on the FAEC23 and FAEX31 position. |
| FAEC26 | FAEX25 | both | new | new | - |
| FAEC27 | FAEX29 | both | new | new | - |
| FAEC28 | FAEX54 | both | split:S4:other | split:S4:other | split-row. This line is the cohesion and coupling part of FAEC28. |
| FAEC28 | FAEX45 | both | split:S4:other | split:S4:other | split-row. This line is the defect-free part of FAEC28. |
| FAEC29 | FAEX4 | both | split:S4:one | split:S4:one | - |
| FAEC30 | FAEX3 | both | agrees:M26 | refines:M26 | Chose agrees:M26. Faella's exception for a likely extension matches M26's condition that the code is expected to grow, so no cell would change. |
| FAEC31 | FAEX87 | both | opposes:O4 | refines:M26 | split-row. This line is the business-motivation part of FAEC31. Chose opposes:O4: O4 makes classes somewhat general-purpose because general modules are deeper, and Faella requires a business reason and names the costs. The codebook puts opposes before refines. |
| FAEC31 | FAEX88 | both | opposes:O4 | refines:O4 | split-row. This line is the target-scenario part of FAEC31. Chose refines:O4: on this rule Faella shares O4's direction and adds a stop rule. |
| FAEC32 | FAEX5 | both | agrees:M2 | refines:M2 | Chose agrees:M2. The private-nested-class exception would not turn a cell. |
| FAEC33 | FAEX9 | both | new | agrees:O2 | split-row. This line is the private part of FAEC33. Chose new. O2 says that declaring something private "isn't the same thing as information hiding", so it does not answer this question. |
| FAEC33 | FAEX10 | both | new | new | split-row. This line is the static part of FAEC33. |
| FAEC34 | FAEX8 | both | opposes:O26 | opposes:O26 | - |
| FAEC35 | FAEX7 | both | new | new | - |
| FAEC36 | FAEX14 | both | new | new | - |
| FAEC37 | FAEX17 | both | new | new | Quote fix in FAEX17 (above). |
| FAEC38 | FAEX21 | both | new | new | - |
| FAEC39 | FAEX18 | both | agrees:O16 | agrees:O16 | - |
| FAEC40 | FAEX11 | both | agrees:M19 | agrees:M19 | - |
| FAEC41 | FAEX12 | both | new | new | - |
| FAEC42 | FAEX44 | both | new | new | - |
| FAEC43 | FAEX41 | both | new | new | Quote fix in FAEX41 (above). |
| FAEC44 | FAEX47 | both | opposes:F9 | opposes:W15 | Same kind, different target. Chose opposes:F9, the first statement of command query separation in the baseline; M12 and W15 go in `also`. |
| FAEC45 | FAEX51 | both | new | opposes:W16 | Chose new. The passage specifies one example method, a bounded set's `add`, and gives the reason for its null rule. It does not recommend returning null in general, so it gives no different answer to W16's question. opposes:W16 goes in `also`. |
| FAEC46 | FAEX75 | both | new | refines:O10 | Chose refines:O10. O10 lists the exceptions in a method's comment; Faella adds an exclusion that would remove a line from such a comment. |
| FAEC47 | FAEX48 | both | agrees:O21 | refines:O21 | Chose refines:O21. Faella adds testability as a reason to expose information that clients could already infer, which can add a query method. |
| FAEC48 | FAEX52 | both | agrees:O31 | refines:O31 | split-row. This line is the unmodifiable-view part of FAEC48. Chose refines:O31: the unmodifiable view would change a getter that returns the collection itself. |
| FAEC48 | FAEX53 | both | agrees:O31 | agrees:D9 | split-row. This line is the iterator part of FAEC48. Chose agrees:D9: the more general return type that still serves the caller. |
| FAEC49 | FAEX49 | both | opposes:W3 | refines:D4 | Chose opposes:W3. Feathers chooses test coverage over encapsulation; Faella balances the two and rejects injection for a trusted class. The codebook puts opposes before refines. |
| FAEC50 | FAEX62 | both | new | refines:O21 | Chose refines:O21. O21 asks what to expose; Faella adds the maintenance cost of a public member as the test. |
| FAEC51 | FAEX80 | both | agrees:D1 | split:S4:other | Chose split:S4:other. Whether to split a class is the S4 question, and the codebook puts split first. |
| FAEC52 | FAEX79 | both | new | new | - |
| FAEC53 | FAEX81 | both | refines:F6 | new | split-row. This line is the shared-objects part of FAEC53. Chose refines:F6: Faella adds a case, objects shared between threads, to F6's immutability. |
| FAEC53 | FAEX82 | both | refines:F6 | new | split-row. This line is the final-fields part of FAEC53. Chose new: F6 does not say how a class achieves immutability. |
| FAEC53 | FAEX83 | both | refines:F6 | new | split-row. This line is the mutating-methods part of FAEC53. Chose new, as in the codebook's example of modifiers on an immutable object. |
| FAEC54 | FAEX55 | both | agrees:O29 | agrees:O29 | - |
| FAEC55 | FAEX89 | both | agrees:O24 | agrees:O24 | - |
| FAEC56 | FAEX90 | both | new | new | - |
| FAEC57 | FAEX91 | both | new | new | - |
| FAEC58 | FAEX95 | both | opposes:O28 | opposes:O28 | - |
| FAEC59 | FAEX97 | both | opposes:O22 | split:S4:other | Chose split:S4:other. Adding a class instead of widening the interface is the S4 question, and the codebook puts split before opposes. |
| FAEC60 | FAEX94 | both | agrees:M25 | agrees:M25 | Quote fix in FAEX94 (above). |
| FAEC61 | FAEX76 | both | agrees:F6 | new | Chose agrees:F6, which replaces common primitives with types. |
| - | FAEX1 | b-only | - | new | Confirmed. 1.7 and 1.7.1 ({#s013.26}, {#s013.27}): "the objects must include enough information to offer the services that the specifications require", in Faella's voice. See the quote note above. |
| - | FAEX2 | b-only | - | new | Rejected. 1.7 ({#s013.26}) says only that you "may want to store" derived information for performance. That is performance tuning without a design rule. Claude left it out for the same reason. |
| - | FAEX15 | b-only | - | new | Rejected. Narrowing `double` to `float` (4.1, {#s017.2}) is a memory-saving trick, performance tuning without a design rule. |
| - | FAEX16 | b-only | - | new | Rejected. Lazy initialization of the list (listing 4.1, {#s017.4}) is a memory-saving technique. Faella's design rule on it, that the special cases are an unnecessary complication, is carried with FAEC39 and FAEX18. |
| - | FAEX19 | b-only | - | new | Rejected. The box "Factory methods vs. Factory Method" ({#s017.29}) lists what a factory method can do, with no rule to prefer one. Claude left it out for the same reason. |
| - | FAEX20 | b-only | - | new | Rejected, as FAEX19: a property of factory methods in the same box, with no rule. |
| - | FAEX22 | b-only | - | new | Rejected. The answer to pop quiz 4 ({#s017.67}) says how a singleton is built, a technique given as a step, with no rule on when to use one. Claude left it out for the same reason. |
| - | FAEX28 | b-only | - | new | Confirmed. 018.txt: "ideally, invariants should exactly describe what object states are consistent with the contracts", and pop quiz 3 ({#s018.54}). A rule on what a type's specification states. |
| - | FAEX36 | b-only | - | new | Rejected. Saving the old state only when assertions are enabled ({#s018.18}, {#s018.42}) is done with the dummy-assert trick, a technique given as a step. Claude left it out for the same reason. |
| - | FAEX37 | b-only | - | new | Rejected. Checking invariants instead of postconditions (5.4, {#s018.31}) is a choice of monitoring technique, not a rule on a type, a function's signature, or a name. |
| - | FAEX38 | b-only | - | new | Rejected. Where to place invariant checks ({#s018.32}, {#s018.33}) is a monitoring technique given as steps for the example. |
| - | FAEX39 | b-only | - | split:S1:one | Rejected. "You should check these invariants in a private support method, like the following" ({#s018.43}) is a step in a worked solution. The general extraction rule is carried with FAEC13 and FAEX57. |
| - | FAEX40 | b-only | - | split:S3:one | Rejected. `ConnectPostData` ({#s018.25}) and `TimedEvent` ({#s022.63}) are steps in two worked examples. Faella states no general rule about grouping values into a type. |
| - | FAEX42 | b-only | - | new | Confirmed. 019.txt, test design in 6.2: "every time a floating point value is provided as input", "you should enrich the contract of addWater by specifying the reaction to those special values". A rule on the production contract that tests motivate. |
| - | FAEX43 | b-only | - | refines:O10 | Confirmed. The answer to exercise 1 of chapter 5 ({#s018.57}) states it generally: an abstract method "is basically a pure contract", so "its contract needs to be clear and detailed". |
| - | FAEX46 | b-only | - | new | Confirmed. 1.3.3 ({#s013.15}): "Testable code exposes an API that allows the caller to verify all expected behaviors", and 6.3.1 ({#s019.32}) on inputs received directly through the API. |
| - | FAEX50 | b-only | - | new | Rejected. Checking that the injected set is empty, copying it, or passing a `Class` object ({#s019.39}, {#s019.40}) are techniques given as steps in one example. The weighing that frames them is carried with FAEC49 and FAEX49. |
| - | FAEX71 | b-only | - | new | Confirmed. Before listing 7.1 ({#s020.27}): the class comment "is also the right place to introduce class-specific terminology". |
| - | FAEX72 | b-only | - | refines:O10 | Confirmed. 7.4.1 ({#s020.28}, {#s020.29}): "Use the @return tag to describe the return value for a method", and the `@param` tag documents a parameter. The Javadoc mechanics are tooling; the rule kept is what the comment describes. |
| - | FAEX77 | b-only | - | agrees:O2 | Confirmed. The chapter 8 opening ({#s021.1}) and the answer to pop quiz 1 ({#s021.41}): "Users of a class should know only that the class is thread-safe." Claude left out 8.1.2 as unsure. |
| - | FAEX78 | b-only | - | new | Rejected. Choosing lock granularity "while maintaining as much concurrency as possible" ({#s021.5}, {#s021.7}) is a concurrency implementation technique with a performance goal. The class-splitting rule from the same table is carried with FAEC51 and FAEX80. |
| - | FAEX84 | b-only | - | new | Rejected. Making the container system the immutable object (8.4.1, {#s021.27}) is a design decision for the running example, with no general rule. Claude left it out for the same reason. |
| - | FAEX85 | b-only | - | split:S4:one | Rejected, as FAEX84: dropping the `Container` type for integer IDs ({#s021.27}) is specific to the example. |
| - | FAEX86 | b-only | - | new | Rejected. Reusing unchanged parts of an immutable structure ({#s021.28}) is an efficiency technique. Claude left out copy-on-write as a technique given as a step. |
| - | FAEX92 | b-only | - | new | Rejected. Separating the type parameters V and S ({#s022.10}) is a step in designing the example framework, with no general rule. Quote fix in FAEX92 (above). |
| - | FAEX93 | b-only | - | new | Rejected. 9.8 ({#s022.48}) describes what generics are used for, with no rule. Claude left it out for the same reason. |
| - | FAEX96 | b-only | - | new | Rejected. The MVC passage ({#s022.46}) describes how the example program communicates, with no rule. Claude left it out as an architectural rule. |
| - | FAEX98 | b-only | - | refines:W16 | Rejected. "Optional is the modern alternative to returning a null value" ({#s022.53}) is a remark inside an exercise's specification, not a stated rule, and chapter 6's own `add` returns null. Claude left it out as unsure. The FAEC45 and FAEX51 position notes the remark. |
| - | FAEX99 | b-only | - | new | Rejected. Passing `Class<T>` or `Supplier<T>` ({#s022.61}) is a workaround for type erasure in an exercise answer, a technique given as a step. |
