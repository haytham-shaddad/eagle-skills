# object-design-style-guide: reconciliation

A is the claude extractor and B is the codex extractor. One row is one position. When one A row states two or more rules that B states in separate rows, A appears on each of those rows, and the Note says which part of A it is. Two rows match when they state the same rule from the same passage.

| A | B | Match | Relation A | Relation B | Note |
|---|---|---|---|---|---|
| NOB1 | NOB7 | both | new | new | - |
| NOB2 | NOB9 | both | agrees:D4 | refines:D4 | Chose agrees:D4. Supplying only the needed configuration values does not change D4's answer. |
| NOB3 | NOB10 | both | agrees:F7 | agrees:F7 | - |
| NOB4 | NOB11 | both | refines:D4 | refines:D4 | - |
| NOB5 | NOB12 | both | opposes:O17 | opposes:O17 | - |
| NOB6 | NOB14 | both | agrees:W16 | refines:W16 | Chose agrees:W16. "In many cases" does not change W16's answer: no null, use a null object. |
| NOB7 | NOB13 | both | agrees:W11 | agrees:W11 | - |
| NOB8 | NOB15 | both | agrees:W8 | refines:W8 | Chose refines:W8. A static named constructor is not a static dependency (s014.64). That case changes a W8 cell. |
| NOB8 | NOB17 | both | agrees:W8 | refines:D4 | Chose refines:D4. Claude row 8 bundles static and system-call dependencies; this is the system-call part. Passing the current time as a method argument is a case that D4 leaves open. |
| NOB9 | NOB16 | both | refines:W12 | refines:W12 | - |
| NOB10 | NOB18 | both | opposes:O33 | new | Chose opposes:O33. O33 keeps context in a context object given to constructors; Noback passes context as method arguments. |
| NOB11 | NOB19 | both | refines:W11 | refines:W11 | - |
| NOB12 | NOB85 | both | new | new | - |
| NOB12 | NOB86 | both | new | refines:W6 | Chose refines:W6. Claude row 12 names the Recipients invariant in its rule. Moving the invariant into the collection class is W6's answer, with the invariant as the added case. |
| NOB13 | NOB20 | both | new | refines:W7 | Chose refines:W7. W7 asks for simple constructors; Noback adds the rule that a constructor only validates and assigns. |
| NOB14 | NOB21 | both | new | refines:O16 | Chose new. No baseline position says what a constructor does with an invalid argument. O16 touches only the empty-list exception. |
| NOB15 | NOB23 | both | new | refines:O17 | Chose refines:O17. Same direction as O17 (little required at construction), with the added rule that an object is complete when constructed. |
| NOB16 | NOB24 | both | new | new | - |
| NOB16 | NOB25 | both | new | refines:O5 | Chose refines:O5. Claude row 16 bundles three rules; this is the derived-total part. Computing the value in the object is O5's answer, applied to a constructor argument. |
| NOB16 | NOB26 | both | new | refines:M16 | Chose refines:M16. Claude row 16, dotted and solid lines. The text replaces a `bool isDotted` argument with two named constructors, which is M16's answer, applied to constructors. |
| NOB17 | NOB27 | both | new | new | - |
| NOB17 | NOB64 | both | new | refines:F12 | Chose new. Claude row 17 cites 5.2.1 in its condition. F12 is a general rule and does not address when to create an exception class. |
| NOB18 | NOB60 | both | new | refines:M17 | Chose new. M17 compares exceptions with error codes; it does not say which exception type fits which failure. |
| NOB19 | NOB65 | both | agrees:O41 | refines:O41 | Chose agrees:O41. Dropping the Exception suffix is O41's answer; the Invalid... template adds no condition to it. |
| NOB19 | NOB66 | both | agrees:O41 | new | Chose new. Claude row 19 bundles both exception naming templates; this is the runtime-exception one, which no baseline position addresses. |
| NOB20 | NOB67 | both | new | new | - |
| NOB21 | NOB28 | both | refines:F6 | refines:F6 | - |
| NOB22 | NOB62 | both | agrees:F6 | new | Chose new. Claude row 22 bundles wrapper types (F6) and postcondition checks. This position is the postcondition rule, which no baseline position addresses. |
| NOB23 | NOB29 | both | agrees:O41 | refines:O41 | Chose agrees:O41. The condition (every instance is valid) is the reason, not a limit that changes O41's answer. |
| NOB24 | NOB30 | both | agrees:F7 | agrees:F7 | - |
| NOB25 | NOB32 | both | new | refines:D4 | Chose refines:D4. D4 says dependencies are supplied; Noback excludes entities and value objects and allows a method argument. |
| NOB26 | NOB33 | both | refines:M15 | refines:M15 | - |
| NOB26 | NOB37 | both | refines:M15 | refines:M25 | Chose refines:M15. Claude row 26 includes the private constructor. M25 (duplication) is further from the question than M15 (static factory methods). |
| NOB27 | NOB36 | both | agrees:F11 | refines:F11 | Chose agrees:F11. Using the domain expert's word is F11's answer; "when the domain has a term" is the reason, not a limit. |
| NOB28 | NOB35 | both | agrees:F12 | refines:F12 | Chose agrees:F12. Waiting for a proven need is F12's answer, with no added condition. |
| NOB29 | NOB38 | both | new | refines:M19 | Chose new. M19 is about accessors; no baseline position addresses property fillers. |
| NOB29 | NOB43 | both | new | refines:M2 | Chose refines:M2. Claude row 29 states the DTO exception in its condition. A DTO is a data structure (M2), and the named-constructor filler is an added case. |
| NOB30 | NOB39 | both | agrees:F12 | refines:F12 | Chose agrees:F12. Adding data only when a listener needs it is F12's answer, with no added condition. |
| NOB31 | NOB40 | both | refines:O19 | refines:O19 | - |
| NOB31 | NOB52 | both | refines:O19 | refines:F6 | Chose refines:F6. Claude row 31 includes equals(). Equality by value is F6's; equals() only for a production client is the added condition. |
| NOB32 | NOB41 | both | split:S3:one | split:S3:one | - |
| NOB32 | NOB46 | both | split:S3:one | split:S3:one | - |
| NOB33 | NOB42 | both | new | new | - |
| NOB33 | NOB31 | both | new | new | Claude row 33 states the throw-at-first-problem rule from 3.7; Claude left out the assertion-library part as tooling. |
| NOB34 | NOB44 | both | new | new | - |
| NOB34 | NOB55 | both | new | new | - |
| NOB35 | NOB47 | both | refines:F6 | refines:F6 | - |
| NOB36 | NOB45 | both | agrees:F6 | agrees:F6 | - |
| NOB36 | NOB112 | both | agrees:F6 | refines:F6 | Chose agrees:F6. Claude row 36 cites 10.5 too. Passing values as value objects anywhere is F6's answer. |
| NOB37 | NOB48 | both | new | refines:F6 | Chose new. F6 says value objects are immutable; it does not say what a modifier returns. |
| NOB37 | NOB49 | both | new | refines:M19 | Chose refines:M19. Claude row 37 bundles the smarter-modifier rule. Telling the object what to do is M19; the domain-name fallback is the added case. |
| NOB38 | NOB51 | both | new | new | - |
| NOB39 | NOB50 | both | agrees:F9 | refines:W15 | Chose agrees:F9. F9 states exactly that a command changes state and returns no value. |
| NOB40 | NOB53 | both | new | new | - |
| NOB40 | NOB54 | both | new | refines:O7 | Chose refines:O7. Ignoring a harmless repeated call defines that error out of existence (O7); throwing on other invalid transitions is the added rule. |
| NOB41 | NOB57 | both | new | refines:W15 | Chose refines:W15. A fluent modifier on a mutable object is both a command and a query (W15); the immutable case is the added condition. |
| NOB41 | NOB58 | both | new | opposes:D8 | Chose refines:D8. Same direction as D8 (wrap third-party objects), with the condition that a contained object needs no wrapper. Not a different answer, so not opposes. Neither extractor wrote this code: claude wrote new, codex opposes:D8. |
| NOB42 | NOB59 | both | new | new | - |
| NOB42 | NOB61 | both | new | split:S1:one | Chose split:S1:one. Claude row 42 bundles "Keep methods small"; no line limit is given. |
| NOB42 | NOB63 | both | new | new | - |
| NOB43 | NOB68 | both | refines:F9 | refines:M12 | Chose refines:F9. F9 matches Noback's definitions of command and query; the controller and concurrency exceptions are the added cases. |
| NOB43 | NOB79 | both | refines:F9 | refines:W15 | Chose refines:W15. W15's reason, that a query can be called repeatedly without side effects, is why a query must not call a command. |
| NOB43 | NOB80 | both | refines:F9 | refines:M12 | Chose refines:F9. The controller that must return a response is an added case for F9. |
| NOB43 | NOB81 | both | refines:F9 | refines:F9 | - |
| NOB44 | NOB69 | both | agrees:W16 | new | Chose new. No baseline position addresses mixed return types. |
| NOB44 | NOB70 | both | agrees:W16 | refines:W16 | Chose refines:W16. Null is acceptable when clients handle it, and an empty list is an alternative: conditions W16 does not state. |
| NOB45 | NOB71 | both | new | new | - |
| NOB46 | NOB72 | both | agrees:M19 | refines:M19 | Chose agrees:M19. M19 already says avoiding all queries is impractical and excepts data structures. |
| NOB46 | NOB88 | both | agrees:M19 | agrees:M19 | - |
| NOB47 | NOB73 | both | opposes:M15 | opposes:M15 | - |
| NOB48 | NOB82 | both | agrees:M8 | refines:M8 | Chose agrees:M8. M8 says a function name is a verb or verb phrase; the imperative form adds no condition. |
| NOB49 | NOB83 | both | split:S1:one | split:S1:one | - |
| NOB49 | NOB84 | both | split:S1:one | refines:D2 | Chose refines:D2. This is the events part of Claude row 49: one method, one thing (D2), with events as the mechanism. |
| NOB50 | NOB87 | both | agrees:M17 | agrees:M17 | - |
| NOB51 | NOB74 | both | new | opposes:O12 | Chose opposes:O12. O12 calls a method designed for one particular use a red flag; Noback designs the method and return type for the specific client. |
| NOB51 | NOB78 | both | new | split:S4:one | Chose split:S4:one. Claude row 51 states this in its condition. Keeping a question in the existing class until it grows takes the fewer-types side. |
| NOB52 | NOB75 | both | refines:M22 | refines:D8 | Chose refines:D8. D8 (isolate third-party systems behind your own abstraction) is closer than M22 (volatile concrete classes). |
| NOB52 | NOB89 | both | refines:M22 | refines:D8 | Chose refines:D8. Claude row 52 cites 7.6 too. |
| NOB52 | NOB76 | both | refines:M22 | refines:W18 | Chose refines:W18. Claude row 52 includes the higher-level name. Naming for what the caller gets is W18; the collection-name case is added. |
| NOB53 | NOB118 | both | opposes:W5 | refines:M22 | Chose refines:M22. Noback names which types stay concrete, as M22 does for stable classes. This also opposes W5; M22 is the closer position. |
| NOB54 | NOB90 | both | opposes:O4 | refines:F12 | Chose opposes:O4. O4 asks for a somewhat general-purpose interface from the start; Noback starts specific and generalizes after about three cases. |
| NOB55 | NOB92 | both | new | refines:W4 | Chose refines:W4. A dedicated read model per group of read-only clients is W4's client-specific interface, applied to a separate type. |
| NOB56 | NOB93 | both | new | split:S4:other | Chose new. No baseline position names or shapes a read model for its use case. Codex coded split:S4:other from "any number of read models", which is a condition, not the rule. |
| NOB57 | NOB115 | both | split:S3:one | split:S3:one | - |
| NOB57 | NOB116 | both | split:S3:one | new | Chose new. A read model that returns value objects is not a data-only type, so S3 does not apply. |
| NOB58 | NOB108 | both | agrees:M4 | refines:M4 | Chose agrees:M4. One use case, orchestrated without infrastructure, is M4's answer. The listed collaborators add no condition. |
| NOB58 | NOB109 | both | agrees:M4 | split:S3:one | Chose split:S3:one. Claude row 58 bundles the command DTO input. Plain data passed from controller to use case is S3's first answer. |
| NOB59 | NOB119 | both | agrees:M3 | agrees:M3 | - |
| NOB59 | NOB120 | both | agrees:M3 | new | Chose new. No baseline position addresses layer names in namespaces. |
| NOB60 | NOB114 | both | new | new | - |
| NOB60 | NOB96 | both | new | refines:F11 | Chose refines:F11. Using domain experts' words is F11's answer, applied to events. |
| NOB61 | NOB97 | both | new | refines:D4 | Chose new. No baseline position says how to change a service's behavior. |
| NOB61 | NOB99 | both | new | refines:O28 | Chose refines:O28. Composition is O28's answer; the warning against implementations written in advance is the added condition. |
| NOB62 | NOB100 | both | opposes:O22 | opposes:O22 | - |
| NOB63 | NOB101 | both | new | refines:O24 | Chose refines:O24. Combining listeners that do one kind of job in one class follows O24; the notification interface is the added case. |
| NOB64 | NOB102 | both | agrees:O28 | refines:O28 | Chose agrees:O28. Replacing a protected hook with an injected object is O28's composition, with no added condition. |
| NOB64 | NOB103 | both | agrees:O28 | refines:O28 | Chose refines:O28. Noback adds when inheritance is allowed: a strict type hierarchy. |
| NOB64 | NOB104 | both | agrees:O28 | new | Chose new. No baseline position addresses traits. |
| NOB65 | NOB105 | both | opposes:W10 | opposes:W10 | - |
| NOB66 | NOB106 | both | agrees:M28 | refines:M28 | Chose refines:M28. M28 covers protected variables; Noback widens it to private by default. |
| NOB66 | NOB1 | both | agrees:M28 | agrees:M19 | Chose refines:M28. Claude row 66 cites 1.2 too. Same rule as the 9.8 position, so the same code. Neither extractor wrote this code: claude wrote agrees:M28, codex agrees:M19. |
| - | NOB2 | b-only | - | new | Confirmed in 1.2 (s013.9). Phrased as "you might as well", in the primer. |
| - | NOB3 | b-only | - | new | Confirmed in 1.3 (s013.16). Claude states the same rule from 5.1.1 inside its row 22, so the rows are from different passages. |
| - | NOB4 | b-only | - | agrees:W5 | Confirmed in 1.6 (s013.29). |
| - | NOB5 | b-only | - | refines:M17 | Confirmed in 1.9 (s013.36). Same direction as the 7.4 position, from a different passage. |
| - | NOB6 | b-only | - | new | Confirmed in 1.9 (s013.36). |
| - | NOB8 | b-only | - | refines:W19 | Rejected. "they often have names indicating what they do" describes services and states no rule. Claude left it out for the same reason. |
| - | NOB22 | b-only | - | refines:O21 | Confirmed in 2.12 (s014.59): the container "can and should remain private". It states what a type shows and hides. Claude left it out as wiring. |
| - | NOB34 | b-only | - | agrees:M15 | Rejected. 3.9.1 says named constructors from primitives "results in methods like fromString()". That describes, and gives no naming rule. |
| - | NOB56 | b-only | - | refines:F12 | Confirmed in 4.12 (s016.40). A rule for production code that a test motivates, which schema.md allows. |
| - | NOB77 | b-only | - | agrees:O3 | Confirmed in 6.5 (s018.20): inline the private method "because it’s just a proxy". Given as a step in the example, with the reason that makes it a rule, so kept. |
| - | NOB98 | b-only | - | refines:M13 | Confirmed in 9.2 (s021.5): "FileLoader would be an appropriate name" for the interface, and JsonFileLoader for the implementation. |
| - | NOB91 | b-only | - | split:S4:other | Confirmed in the ch 8 opening (s020.1). |
| - | NOB94 | b-only | - | new | Rejected. 8.3 compares ways to build a read model by runtime and maintenance cost. That is a persistence technique, with no type rule. |
| - | NOB95 | b-only | - | new | Rejected. 8.4, same reason as 8.3. |
| - | NOB107 | b-only | - | refines:M24 | Rejected. 10.1 is the checklist that defines a controller. A definition with no rule. |
| - | NOB110 | b-only | - | refines:D3 | Rejected. 10.3 is the checklist that defines a write model repository. |
| - | NOB111 | b-only | - | split:S3:other | Rejected. 10.4 describes what entities usually have ("will have only a few, if any, query methods"). A definition, and its rules are in the 4.1 and 6.3 positions. |
| - | NOB113 | b-only | - | new | Rejected. 10.6 defines an event listener ("if it has at least one method"). A definition. |
| - | NOB117 | b-only | - | refines:D7 | Confirmed in 10.7 (s022.20): repositories "should be separated into an abstraction and a concrete implementation". |
| - | NOB121 | b-only | - | agrees:D3 | Rejected. Ch 11 recommends studying domain-driven design. Process advice, not a rule for a type, a function, or a name. |

## Quote fixes

- codex NOB117: the quote "The types of the return values used by the interface are also part of the abstraction" had 16 words. It was cut to the exact text "return values used by the interface are also part of the abstraction" (12 words), from 10.7 {#s022.20}.
- claude: no fix needed. 160 phrases checked, 0 missing, 0 over 15 words.

## Agreement without repeated rows

`agreement.py` counts one row per position. 29 claude rows each match two or more codex rows, so 64 of the 101 `both` rows reuse a claude row and compare its one code with the code of one part. On the 37 pairs whose claude row matches one codex row only: relation kind agrees on 17/37 (46%), kind and target on 17/37 (46%). Computed by the build script, not by `agreement.py`.
