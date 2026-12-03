# Positions

The positions that a cell of the table may cite. `SKILL.md` step 3 reads this file. A position that is not here is "no stated position".

Each position states what the author wrote, in a paraphrase with short quotes. Each source has a key that `grounding.md` resolves to a URL or a book, and a read date. Words in quotation marks are the source's own words.

Every position here comes from its author's own text or speech. When a position comes from another writer's account of the author, mark it "account" in its row. `SKILL.md` step 5 does not count such a position in a pick.

## Fowler

| Id | Aspect | Position | Source |
|---|---|---|---|
| F1 | Functions | Split a function where intention and implementation separate. If you must spend effort to see what a fragment does, extract it and name it after the "what". A function of more than "half-a-dozen lines" starts to smell. A function can be shorter than its own name. | FunctionLength |
| F2 | Functions, Names | Small functions "only work if the names are good". | FunctionLength |
| F3 | Functions | A smell is an indicator, not the problem. "Some long methods are just fine." | CodeSmell |
| F4 | Type | A DTO exists "to shift data in expensive remote calls". In a local context DTOs are "actually harmful". Two local uses are sound: "a significant mismatch" between the presentation model and the domain model, and data that passes between isolates in a multi-threaded application. | LocalDTO, DataTransferObject |
| F5 | Type | Domain objects that are "little more than bags of getters and setters", with the logic in services, are an anemic domain model, "contrary to the basic idea of object-oriented design". | AnemicDomainModel |
| F6 | Type | A value object is equal by the value of its properties and "should be immutable". Replace common primitives, such as strings, with value objects. | ValueObject |
| F7 | Type, Functions | Two or three values that travel together become one type. That shrinks parameter lists. | DataClump |
| F8 | Type | A Presentation Model is "a fully self-contained class that represents all the data and behavior of the UI window". The view "simply projects the state" and makes few decisions. The model is not a facade to one domain object, and it may work with several. | PresentationModel |
| F9 | Functions | A query returns a result and does not change observable state. A command changes state and returns no value. Fowler breaks the rule for a case such as popping a stack: "I'm prepared to break it to get my pop." | CommandQuerySeparation |
| F10 | Type, Functions | Fowler does not use tell-don't-ask as a rule. Objects can collaborate "by providing information". He is troubled that the rule leads people to remove getters. | TellDontAsk |
| F11 | Names | Names come from the language that developers and users share, based on the domain model. Software "doesn't cope well with ambiguity". | UbiquitousLanguage |
| F12 | Type | Do not build a capability for a presumed future need. This rule does not excuse code that is hard to modify. | Yagni |

## Martin

| Id | Aspect | Position | Source |
|---|---|---|---|
| M1 | Type | A module has "one, and only one, reason to change". The reasons are people: an actor is the group of one or more people who require a change. Gather what changes for the same reasons, and separate what changes for different reasons. | SRP, CC2 19 |
| M2 | Type | An object is functions over implied data. A data structure is data with implied functions. A DTO is a data structure, and DTOs are "very useful structures". A database row is a data structure too. A hybrid, half object and half data structure, is "the worst of both worlds". Hide whichever is more likely to change, the behavior or the data. | ObjectsAndDataStructures, OOvsFP, CC2 12 |
| M3 | Type | Data that crosses an architectural boundary is "simple data structures", in the form "most convenient for the inner circle". Entities and database rows do not cross. No name in an outer circle appears in an inner circle. | CleanArchitecture |
| M4 | Type | A use case orchestrates "the flow of data to and from the entities". | CleanArchitecture |
| M5 | Names | The structure and its names tell the reader about the use cases, "not about the frameworks you used". | ScreamingArchitecture |
| M6 | Type | Keep interfaces small, so that users "don't end up depending on things they don't need". Depend in the direction of abstraction. | SolidRelevance |
| M7 | Functions | "Functions should be very small." Martin now writes functions of "a dozen lines or less". A function does one thing "if you cannot meaningfully extract another function from it". He tolerates "a bit of entanglement" when each function steps down one level of abstraction. When the entanglement is severe, the extraction "might not be worth doing", and "it's a judgment call". | CC2 7, CC2 10, Debate |
| M8 | Names | The length of a function name is "inversely proportional to the length of" its scope. A private method has a long name, and a global function a short one. The same rule holds for class names. For a variable or a property, the length is proportional to its scope. A function name is a verb or a verb phrase. Martin prefers "long names to comments". | CC2 4, CC2 7, Debate |
| M9 | Functions | For a public API, "you should certainly write good document comments". Elsewhere Martin writes interface comments "only when absolutely necessary". | CC2 5, Debate |
| M10 | Names | "Use names from the problem domain" for code that deals with problem-domain concepts, and names from the solution domain for the rest. | CC2 4 |
| M11 | Functions | Every argument makes a function harder to understand. With more than three arguments, Martin finds "some other means". | CC2 8 |
| M12 | Functions | Command query separation "should be considered where practical": a function does something or answers something, and not both. | CC2 8 |

## Ousterhout

| Id | Aspect | Position | Source |
|---|---|---|---|
| O1 | Type | A deep class has a "small interface, lots of functionality". The interface should be "much simpler than the implementation". Depth matters more than size. "Classitis" is "small classes taken to the extreme". | ModularDesign |
| O2 | Type | Information hiding is "the single most important idea in software design". Temporal decomposition is a common cause of information leakage. | ModularDesign |
| O3 | Functions | A pass-through method is a red flag. | ModularDesign |
| O4 | Type | Make classes "somewhat generic". | ModularDesign |
| O5 | Type, Functions | Pull complexity down into the module: "Let a few module developers suffer, rather than thousands of users". | ModularDesign |
| O6 | Functions | "Shorter is generally better, but only decompose if it can be done cleanly". The best methods give much functionality behind a simple interface. Combine entangled methods "so that all the code is in one place". The "one thing" rule is vague. | ModularDesign, Debate |
| O7 | Functions | Reduce the number of places that must handle exceptions. Define errors out of existence where possible, and use that idea "judiciously". Mask an exception, or group exceptions so that one place handles each group. Think about how the caller will handle it. | Exceptions, AposdDiscussion |
| O8 | Names | A name creates "an image in the mind of the reader". Be "precise and specific", with as much information as possible "in a few words (but not too long)". Use one name for one kind of thing. Very short names are fine for local use. | Names |
| O9 | Names | Long names "are awkward". Ousterhout prefers "shorter names with descriptive comments". A name such as `isTooHot` is fine. | Debate |
| O10 | Functions | An interface comment says what someone needs to know to use the class or method, and does not describe the implementation. "It should be possible to use a method without reading its code." | Comments, Debate |

## Farley

All of Farley's positions come from *Modern Software Engineering*, chapters 9 to 13. The source key gives the chapter and its section.

| Id | Aspect | Position | Source |
|---|---|---|---|
| D1 | Type, Functions | Cohesion puts related things close together and unrelated things further apart. Its key measure is "the extent, or cost, of change". A class with two methods that each use their own unrelated member variable has poor cohesion. What is cohesive depends on the context. | MSE 10, How to Achieve Cohesive Software |
| D2 | Type, Functions | Separation of concerns: "One class, one thing. One method, one thing." It applies "at the level of individual functions" as well as to whole systems. | MSE 11, opening |
| D3 | Type | Separate essential complexity from accidental complexity. The logic that evaluates a trade is separate from how the trade is stored, communicated, or displayed. | MSE 11, Separating Essential and Accidental Complexity |
| D4 | Functions | Dependencies of a piece of code are "supplied to it as parameters, rather than created by it". | MSE 11, Dependency Injection |
| D5 | Functions | Farley's commit stage rejects "a method longer that 20 or 30 lines of code" and "method signatures with more than five or six parameters". | MSE 9, opening |
| D6 | Type | By default, translate information that passes between services or modules through an adapter. The guideline applies most where the other code is in "a different repo or a different deployment pipeline". At a finer grain, keep "a consistent level of abstraction within any piece of code". | MSE 11, When to Adopt Ports & Adapters; What Is an API? |
| D7 | Type | An API is "all of the information that is exposed to consumers". The data structures in its inputs that the code understands are part of its public API. | MSE 11, What Is an API? |
| D8 | Type | "Always insulate your code from third-party code with your own abstractions", through a facade or an adapter. The language's standard libraries are excepted. Farley is "wary of all-encompassing frameworks". | MSE 12, Isolate Third-Party Systems and Code |
| D9 | Functions | In a signature, prefer the more general representation that still helps the caller: `List` before `ArrayList`, and not `Object`. | MSE 12, Always Prefer to Hide Information |
| D10 | Names | Names use the ubiquitous language of the problem domain. Code names such as `LimitOrder` and `Match` are "precisely the same words" that the business uses. | MSE 10, Context Matters |
| D11 | Type, Functions | "If our tests are difficult to write, it means that our design is poor." | MSE 9, The Importance of Testability |
| D12 | Type | DRY is good advice inside one function, service, module, or deployment pipeline. Between pipelines, "the cost of coupling can exceed the cost of duplication". "Too much abstraction and too much decoupling can be harmful". | MSE 13, DRY Is Too Simplistic; Prefer Loose Coupling |

## Known splits

A split is a point where two authors give different answers. S1 and S2 are stated in the written debate between Ousterhout and Martin. S3 and S4 are this skill's reading of the positions above, and no author states them as a disagreement.

| Id | Point | One answer | Other answer |
|---|---|---|---|
| S1 | How far to split a function | Martin, M7: very small, one thing, extract while an extraction is meaningful. Fowler, F1: split where the intention needs a name, often after a few lines. Farley, D2 and D5: one method, one thing, and no method above 20 or 30 lines. | Ousterhout, O6: split only when the parts are not entangled, and prefer deep methods. Fowler, F3: some long methods are fine. |
| S2 | Long name, or short name with a comment | Martin, M8: the long name, most of all for a private method. | Ousterhout, O9 and O10: the shorter name, with an interface comment. |
| S3 | A type that only carries data | Martin, M2 and M3: a data structure is the right thing to pass across a boundary. Farley, D6: translate information that passes between modules. | Fowler, F4 and F5: a local DTO is harmful without a model mismatch, and a domain object without behavior is anemic. |
| S4 | How many types | Ousterhout, O1: a few deep classes, and no classitis. | Martin, M1 and M6: one reason to change for each module, and small interfaces. Farley, D2: each piece does one thing. |

Martin and Ousterhout agree on two points in the debate: code can be decomposed too far, and modular design is good. In the second edition of *Clean Code*, Martin adds that an extraction may not be worth doing when the entanglement is severe (M7).

Three authors say that names come from the problem domain (F11, M10, D10). Ousterhout asks for a precise name (O8).

## Positions that speak against a pattern

`SKILL.md` step 3 keeps a position out of the cells when it would remove a required part. These are three examples. They are applications by this skill, not statements by the authors about the named patterns.

- F4, on the request and the response of a MediatR slice, when they never leave the process.
- O1 and O3, on the handler of a MediatR slice, when its one method only passes the call on.
- D8, on required parts that must implement a third-party library's types, such as the request and the handler of a MediatR slice.

The same position is a Change cell on an optional part. F4 on a DTO that the pattern does not require is a Change. F8 on a state class beside a Blazor code-behind is a Change that merges the two.
