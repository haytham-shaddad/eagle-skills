# five-lines: reconciliation

A is the claude extractor (survey ids CLAC) and B is the codex extractor (survey ids CLAX). Two rows match when they state the same rule, wherever the book states it. When one row of a lane covers rules that the other lane wrote as several rows, the row appears on one line for each pair, and the Note says `split-row` and which part it is. Relation A and Relation B are copied as each lane wrote them. Where they differ, the Note gives the code chosen for `positions.md` and the reason.

Every claude row matched a codex row, so there is no `a-only` line. A `b-only` line is either confirmed by reading its passage, and carried to `positions.md`, or not confirmed, with the reason. An account (a statement Clausen quotes from someone else) is not Clausen's position and is not carried.

Quote fixes. The quote check on `positions-codex.md` found two quotes over 15 words and no missing quote. Both were cut to an exact substring in `positions-codex.md`: CLAX17, "Never use if with else, unless we are checking against a data type we do not control." (17 words) became "unless we are checking against a data type we do not control"; CLAX63, "unless you are absolutely sure that they are too expensive or will never catch an error" (16 words) became "you are absolutely sure that they are too expensive or will never catch an error". `positions-claude.md` needed no fix.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| CLAC1 | CLAX7 | both | split:S1:one | split:S1:one | - |
| CLAC2 | CLAX100 | both | split:S1:one | split:S1:one | - |
| CLAC3 | CLAX10 | both | refines:M18 | refines:M18 | - |
| CLAC4 | CLAX16 | both | split:S1:one | split:S1:one | - |
| CLAC5 | CLAX17 | both | opposes:M23 | opposes:M23 | split-row. This line is the if-else part of CLAC5. Quote fix: the quote "Never use if with else, unless we are checking against a data type we do not control." (17 words) was cut to "unless we are checking against a data type we do not control" in positions-codex.md. |
| CLAC5 | CLAX88 | both | opposes:M23 | refines:M23 | split-row. This line is the run-time type part of CLAC5. Chose refines:M23. Dispatch through an interface is M23's preferred answer, and "push the type inspection to the edge" for types we do not control is a case M23 leaves open ({#s021.19}). |
| CLAC6 | CLAX18 | both | agrees:D8 | agrees:D6 | Chose refines:D6. The rule translates data that crosses into the application (D6), not third-party code (D8). Clausen adds a case that changes a cell: for input from our own service, reuse the same types on both sides ({#s017.15}). also: agrees:D8. |
| CLAC7 | CLAX28 | both | refines:M23 | opposes:M23 | Chose opposes:M23. M23 calls data structures and a switch "the better choice" where changes add functions; Clausen allows a switch only with no default and a return in every case ({#s013.13}). also: refines:M23, for the exhaustive mapping at the edge, which matches the switch M23 tolerates. |
| CLAC8 | CLAX21 | both | refines:M23 | split:S4:other | split-row. This line is the type-code-to-classes part of CLAC8. Chose refines:M23. The question is where the behavior of a value lives, which M23 answers with polymorphism; it is not how many types (S4). Clausen adds the case of new or uncertain code, where enums and loops come first ({#s021.7}), which changes a cell. |
| CLAC8 | CLAX20 | both | refines:M23 | new | split-row. This line is the int-to-enum part of CLAC8. Chose new: no baseline position speaks of turning a primitive type code into an enum. |
| CLAC9 | CLAX23 | both | agrees:M20 | refines:M20 | Chose agrees:M20. M20 already moves a function that works on its argument to the argument's class. The added triggers, conditions on one parameter and many calls on one instance, give the same answer. |
| CLAC10 | CLAX25 | both | agrees:M7 | agrees:O3 | Chose agrees:M7. M7 rejects an extraction whose name says no more than its body; Clausen inlines a method that "no longer add[s] readability" and keeps one that hides low-level operations. also: agrees:O3. |
| CLAC11 | CLAX27 | both | opposes:O12 | opposes:O12 | - |
| CLAC12 | CLAX89 | both | opposes:O4 | agrees:F12 | Chose opposes:O4, first in the codebook order. O4 asks for an interface general enough for several uses; Clausen asks for "the exact level of generality necessary for the current functionality" ({#s021.8}). also: agrees:F12. |
| CLAC13 | CLAX30 | both | refines:M25 | refines:M25 | split-row. This line is the similar-stability part of CLAX30. |
| CLAC14 | CLAX30 | both | agrees:M25 | refines:M25 | split-row. This line is the diverge-or-converge part of CLAX30. Chose refines:M25. Clausen's test asks whether the team owns the unified code and favors duplication during experimentation ({#s020.6}); either case would keep apart copies that M25 merges. |
| CLAC15 | CLAX29 | both | refines:O28 | opposes:W5 | split-row. This line is the interface-only part of CLAC15. Chose refines:O28. Same direction as O28; the ban on abstract base classes changes a cell that O28's "if you inherit" clause leaves open. W5 is about what code depends on, not what it inherits from, so it is not the same question. |
| CLAC15 | CLAX4 | both | refines:O28 | agrees:O28 | split-row. This line is the composition part of CLAC15. Chose agrees:O28. |
| CLAC16 | CLAX69 | both | opposes:O17 | opposes:O5 | split-row. CLAC16 also covers default implementations and default cases; CLAX69 covers default arguments only. Chose opposes:O17, the closest: O17 asks for "defaults for the common use" when an object is constructed, and the book's example is a constructor default ({#s017.15}). also: opposes:O5. |
| CLAC17 | CLAX41 | both | agrees:O28 | split:S4:other | split-row. This line is the variation part of CLAC17. Chose agrees:O28. The rule says where varying behavior lives, by composition with a small class; it is not a rule on how many types (S4), and Clausen adds such classes only when variation is needed (CLAC46). |
| CLAC17 | CLAX40 | both | agrees:O28 | agrees:O28 | split-row. This line is the shared-behavior part of CLAC17. |
| CLAC18 | CLAX42 | both | opposes:W5 | opposes:W5 | - |
| CLAC19 | CLAX36 | both | refines:M12 | refines:M27 | split-row. This line is the pure-conditions part of CLAC19. Chose refines:M12. Clausen derives the rule from query-command separation and limits it to conditions ({#s014.8}); that limit changes cells. also: refines:M27. |
| CLAC19 | CLAX38 | both | refines:M12 | opposes:W15 | split-row. This line is the outside-conditions part of CLAC19. Chose opposes:W15, first in the codebook order. W15 states no exception; Clausen says mixing queries and commands outside conditions "is perhaps more a matter of style" ({#s014.8}). also: refines:M12. |
| CLAC20 | CLAX47 | both | opposes:F10 | opposes:F10 | - |
| CLAC21 | CLAX48 | both | split:S3:other | split:S3:other | - |
| CLAC22 | CLAX49 | both | opposes:W18 | opposes:O11 | Chose opposes:W18, the closest Names position. W18 names a method for what it does "from the perspective of this class"; Clausen names it for the caller's context, as notifyGreenLight in place of drive ({#s015.5}). also: opposes:O11. |
| CLAC23 | CLAX51 | both | split:S4:other | split:S4:other | - |
| CLAC24 | CLAX54 | both | split:S4:other | split:S4:other | - |
| CLAC25 | CLAX24 | both | agrees:O41 | agrees:O41 | - |
| CLAC26 | CLAX55 | both | agrees:W8 | refines:W8 | Chose agrees:W8. Instantiating the class where the variables were declared changes no cell. |
| CLAC26 | CLAX52 | both | agrees:W8 | agrees:M2 | split-row. This line is the private-data part of CLAC26. |
| CLAC27 | CLAX1 | both | agrees:D1 | agrees:D1 | - |
| CLAC28 | CLAX53 | both | agrees:O2 | agrees:O20 | Chose agrees:O20, the baseline row on private methods. Clausen makes invariant-sensitive helpers private so that only the class can call them ({#s017.6}). O2 is the broader principle. |
| CLAC29 | CLAX57 | both | new | new | split-row. This line is the enforce-sequence part of CLAC29. |
| CLAC29 | CLAX58 | both | new | new | split-row. This line is the internal-variant part of CLAC29. |
| CLAC30 | CLAX61 | both | new | new | split-row. This line is the order-of-preference part of CLAC30. |
| CLAC30 | CLAX62 | both | new | new | split-row. This line is the read-only-field part of CLAC30. |
| CLAC31 | CLAX66 | both | new | new | split-row. This line is the casts part of CLAC31. |
| CLAC31 | CLAX67 | both | new | new | split-row. This line is the dynamic-types part of CLAC31. |
| CLAC32 | CLAX68 | both | agrees:O25 | split:S3:one | Chose agrees:O25. The rule compares a typed object with an untyped map, which is O25's question; S3 asks whether a type should carry only data. Compare CLAC33. |
| CLAC33 | CLAX98 | both | split:S3:other | split:S3:other | - |
| CLAC34 | CLAX85 | both | agrees:F7 | refines:F7 | Chose agrees:F7. Whitespace as evidence of which fields travel together gives F7's answer; no cell changes. |
| CLAC35 | CLAX70 | both | opposes:O7 | refines:O7 | split-row. This line is the checked-exceptions part of CLAC35. Chose opposes:O7. O7 reduces the exceptions in an interface; Clausen declares every possible exception to the caller as a checked exception ({#s017.15}). |
| CLAC35 | CLAX71 | both | opposes:O7 | new | split-row. This line is the Impossible part of CLAC35. Chose new: no baseline position says which kind of exception marks an impossible case. |
| CLAC36 | CLAX72 | both | agrees:O31 | refines:O31 | Chose refines:O31. O31 covers a getter that returns the internal structure; passing the private field as an argument is a case it leaves open, and Clausen's answer, pass this, changes a cell. |
| CLAC37 | CLAX65 | both | new | new | - |
| CLAC38 | CLAX87 | both | agrees:O41 | refines:O41 | Chose refines:O41. O41 drops the class name from a member; Clausen drops a shared affix from type names by moving the types into a namespace ({#s021.18}), a case O41 does not state. |
| CLAC39 | CLAX74 | both | split:S2:one | split:S2:one | - |
| CLAC40 | CLAX75 | both | refines:M8 | new | Chose refines:M8. Both rows are on name length. Clausen's criterion is how often a method is called ({#s018.5}); it changes the cell of a private method that is called often, which M8 gives a long name. |
| CLAC41 | CLAX11 | both | new | agrees:W18 | split-row. This line is the honest part of CLAC41. Chose agrees:W18. A name that describes the function's intention gives W18's answer. |
| CLAC41 | CLAX12 | both | new | refines:O8 | split-row. This line is the complete part of CLAC41. Chose new. O8 asks for precision; no baseline position asks that a name capture everything the function does. |
| CLAC42 | CLAX13 | both | agrees:F11 | agrees:F11 | - |
| CLAC43 | CLAX15 | both | new | agrees:O8 | Chose new. O8 is about precision in general; no baseline position addresses renaming parameters for the context of an extracted method. W19 says the same for a class name after behavior moves. |
| CLAC44 | CLAX31 | both | agrees:O30 | refines:O8 | Chose agrees:O8. O8 says "Use one name for one kind of thing"; Clausen gives different names to the same comparison in different contexts ({#s014.9}). No cell changes. O30's last sentence agrees too. |
| CLAC45 | CLAX34 | both | agrees:M16 | refines:M16 | Chose refines:M16. Same direction. Clausen's remedy, an enum and then classes ({#s014.2}), differs from M16's two functions, and he applies it to Boolean fields, which M16 excepts. |
| CLAC46 | CLAX78 | both | agrees:M26 | refines:M26 | Chose refines:M26. Martin adds a hook when he expects the code to grow; Clausen waits for observed changes ({#s021.8}). That changes a cell. also: agrees:F12. |
| CLAC47 | CLAX33 | both | split:S4:one | refines:O24 | Chose split:S4:one, first in the codebook order. "having fewer classes usually means we uncover more structure" answers how many types. Clausen also states the other side (CLAC24), so the book is on both sides of S4. |
| CLAC48 | CLAX93 | both | new | new | split-row. This line is the isolate part of CLAC48. |
| CLAC48 | CLAX94 | both | new | refines:M9 | split-row. This line is the naming and documentation part of CLAC48. Chose refines:M9. Tuned code is a case where Clausen documents inside the team, and M9 calls long comments inside a team often an impediment. |
| CLAC49 | CLAX80 | both | new | new | - |
| CLAC50 | CLAX101 | both | new | new | - |
| CLAC51 | CLAX77 | both | agrees:D11 | agrees:D11 | - |
| - | CLAX2 | b-only | - | agrees:O8 | Not confirmed. The phrase is a callout on a bad-code listing in 2.1.1 ({#s010.3}); the book states no rule on parameter names there. |
| - | CLAX3 | b-only | - | agrees:O28 | Account: Gang of Four. Not Clausen's position; his own statement is CLAX4. Left out of positions.md. |
| - | CLAX5 | b-only | - | split:S1:one | Confirmed in 1.2.1 ({#s009.4}): "This is a great guideline", and in 3.5.1 ({#s012.11}) in Clausen's voice. |
| - | CLAX6 | b-only | - | split:S1:one | Account: Robert C. Martin. Clausen's own statement is CLAX5. Left out of positions.md. |
| - | CLAX8 | b-only | - | split:S1:one | Confirmed in 11.6.1 ({#s021.16}): "we should consider Extract method". |
| - | CLAX9 | b-only | - | agrees:M18 | Account: Robert C. Martin. Clausen's own rule is CLAC3 and CLAX10. Left out of positions.md. |
| - | CLAX14 | b-only | - | new | Confirmed in 3.4 and 3.5.2 ({#s012.12}): "always come back later, when the functions are smaller". Claude puts it in the condition of CLAC41. |
| - | CLAX19 | b-only | - | new | Confirmed in 4.1.1 ({#s013.3}): "throw a more informative error". |
| - | CLAX22 | b-only | - | new | Confirmed in 4.1.3 ({#s013.5}): "Having is methods for all the values is a smell". Claude left it out as a temporary smell with no rule beyond the steps; the smell is stated in Clausen's voice, and 5.4 ({#s014.10}) keeps only the is methods with special meaning. |
| - | CLAX26 | b-only | - | refines:O6 | Confirmed in 4.1.7 ({#s013.9}) and 6.2.1 ({#s015.8}): the bank example joins withdraw and deposit, then makes deposit private. |
| - | CLAX32 | b-only | - | refines:M6 | Not confirmed. Deleting unused methods when the IDE shows them, and Try delete then compile, are maintenance practice and a technique, not a rule on a type, a function, or a name. Claude left out the same topic in 9.2.4. |
| - | CLAX35 | b-only | - | agrees:W19 | Not confirmed. "we should rename Red" is a step in the Unify similar classes example ({#s014.3}), with no general statement. |
| - | CLAX37 | b-only | - | agrees:W15 | Account: Richard Mitchell and Jim McKim. Clausen's own position is CLAX38. Left out of positions.md. |
| - | CLAX39 | b-only | - | refines:W16 | Confirmed in 5.3.2 ({#s014.8}), stated as an aside: "It would be even better". It states a preference, so it is confirmed; CLAX91 gives only a how-to with no preference, so it is not. |
| - | CLAX43 | b-only | - | refines:W21 | Not confirmed. The renames to ElementProcessor and SumProcessor are steps in the Extract interface example ({#s014.14}), with no general statement. |
| - | CLAX44 | b-only | - | refines:D4 | Confirmed in 5.5 ({#s014.15}): unifying through a strategy parameter makes remove more general "without limiting us" and enables change by addition. Claude puts this in the condition of CLAC11. |
| - | CLAX45 | b-only | - | new | Not confirmed. The single lock parameter is a step in the Key and Lock example ({#s014.16}), with no general statement. |
| - | CLAX46 | b-only | - | refines:F7 | Confirmed in 5.6 ({#s014.16}): connected constructor parameters become KeyConfiguration, and "ask ourselves whether this grouping makes sense". |
| - | CLAX50 | b-only | - | split:S4:other | Confirmed in 6.2.1 ({#s015.8}): "Classes should have a single responsibility." Clausen calls it the smell his affix rule derives from, states it in his own voice, and names no person; the section's References calls it a standard design principle. Claude names it in the condition of CLAC23. |
| - | CLAX56 | b-only | - | refines:O31 | Confirmed in 6.3 ({#s015.11}): "Usually, we are not fans of introducing a strong method like setTile". Claude left it out because the passage sets it aside; the passage sets it aside for one refactoring and states it as the usual preference. |
| - | CLAX59 | b-only | - | new | Not confirmed. Moving the amount into a field is a step in the Enforce sequence example ({#s015.13}), with no general statement. |
| - | CLAX60 | b-only | - | new | Not confirmed. A technique that Clausen chose not to make a pattern, and he says Replace type code with classes "should take preference" ({#s015.15}). |
| - | CLAX63 | b-only | - | new | Not confirmed. Null checks are practice inside a function body, not a rule on a type, a signature, or a name. Claude left out the same passage. Quote fix: the quote "unless you are absolutely sure that they are too expensive or will never catch an error" (16 words) was cut to "you are absolutely sure that they are too expensive or will never catch an error" in positions-codex.md. |
| - | CLAX64 | b-only | - | new | Not confirmed. Out-of-bounds checks are practice inside a function body. |
| - | CLAX73 | b-only | - | agrees:O8 | Account: Rob Pike. Left out of positions.md. |
| - | CLAX76 | b-only | - | new | Not confirmed. The gate class is a technique to find out how coupled legacy code is (9.4.1, {#s019.10}), not a rule for designing production code. |
| - | CLAX79 | b-only | - | new | Confirmed in 10.7 ({#s020.8}): "we introduce a new method in our public interface". |
| - | CLAX81 | b-only | - | refines:M23 | Confirmed in 10.9 ({#s020.10}): "Instead of returning a true or false, I return a NewA or OldA." |
| - | CLAX82 | b-only | - | new | Confirmed in 11.2.1, 11.2.2, and 11.3 ({#s021.4}, {#s021.5}, {#s021.7}). |
| - | CLAX83 | b-only | - | new | Confirmed in 11.2.3 and the chapter summary ({#s021.6}, {#s021.20}). |
| - | CLAX84 | b-only | - | refines:M17 | Not confirmed. 11.5.5 ({#s021.14}) names returning -1 as a hazard for fault tolerance and states no rule on error reporting. Claude left it out for the same reason. |
| - | CLAX86 | b-only | - | opposes:O34 | Confirmed in 11.6.2 ({#s021.17}): duplicated statements get Extract method first. Rule reworded from the codex row, which said "even when the repeated unit is a single statement"; the single statement, result +=, is the book's example and not a stated rule. The relation opposes:O34 rests on that example, where O34 says a one- or two-line snippet may not be worth a method. |
| - | CLAX90 | b-only | - | agrees:O2 | Confirmed in 12.3.1 and 12.3.4 ({#s022.8}, {#s022.11}). |
| - | CLAX91 | b-only | - | new | Not confirmed. Returning the new list is a one-line aside on how to make the linked list immutable ({#s022.11}), not a rule to do so. |
| - | CLAX92 | b-only | - | new | Confirmed in 12.3.5 ({#s022.12}). Claude left it out as performance tuning; the passage states where the cache's state lives, which is a type rule. |
| - | CLAX95 | b-only | - | new | Not confirmed. Chapter 13 gives methods to make bad code stand out until it is refactored, not rules for designing code. Claude left out section 13.5 for this reason. |
| - | CLAX96 | b-only | - | opposes:O30 | Not confirmed. A chapter 13 method for making bad code stand out ({#s023.18}). |
| - | CLAX97 | b-only | - | refines:O6 | Not confirmed. A chapter 13 method for making bad code stand out ({#s023.19}). |
| - | CLAX99 | b-only | - | refines:M19 | Not confirmed. A chapter 13 method for making bad code stand out ({#s023.21}). |
