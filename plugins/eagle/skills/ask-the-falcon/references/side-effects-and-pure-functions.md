# Side effects and pure functions

## The decision

- May this function have a side effect, and can its caller see it coming?
- What makes a function pure, and which logic should be?
- May a function change an argument it was handed?
- Where do side effects live: at the edge, or behind injected services?
- Where does a cache of results go?

## Start here

These hold whichever school you follow.

- **Know what pure means.** Purity is a property seen from outside. A pure function is one whose arguments alone determine what it does and which changes no state that anyone outside could detect. One account adds the immutable fields of its class to what it may read. The clock, a generated ID, a random number, a file and a database each make a function impure. In time, a side effect ties what runs before it to what runs after it. A class can keep a change of its own state out of sight behind its public functions, and a change no caller can observe leaves them pure. Decoupled code is what makes code testable.
- **No side effect that would surprise a caller.** A function whose job is to get or read a value causes none. An effect that is obvious and intended is fine: a function named for showing an error message is expected to draw. Where an effect cannot be avoided, it has to be obvious to callers, and [descriptive and precise names](descriptive-and-precise-names.md) argues whether the name or a comment reveals it. Think about what the effect costs, what it assumes about state, and concurrent access. Whether one method may change state and also return a value is argued under [command-query separation](command-query-separation.md).
- **Treat an argument as borrowed.** A function that needs to change a value it was handed makes a copy first and delivers the result as a return value. Copying costs memory and processor time, and a change in place may be justified by very large data or by low-end hardware, as with sorting a large collection. A deliberate mutation of that kind is announced in the name of the function and in its documentation. Expectations differ by language and codebase: in some, older C++ with its output parameters for one, a mutated parameter is more expected. An operation that must also modify an object it was handed, as under the next rule, is one more exception.
- **An instance method changes its own object.** In a class that is well designed, the state an instance method alters belongs to the object it was called on. That is not always possible: an operation like connecting groups of containers has to modify several objects. Services, which keep no state that changes their behavior and act on what they are given, are covered under [global state, statics and singletons](global-state-statics-and-singletons.md).

## Where schools of thought differ

### Where side effects live

- **Functional core, imperative shell** protects what a reader can see: a query with a side effect hidden inside it has lost something essential. Complex logic is written as pure functions, deterministic and free of observable side effects, which work on nothing but their arguments and the immutable fields of their class. Composition in sequence, with each pure function handing its data to the next, is preferred to objects nested in objects with side effects concealed within. Side effects and nondeterministic queries stay at the system's edge, as [layers, domain and infrastructure](layers-domain-and-infrastructure.md) sets out.
- **Dependency injection for outside resources** protects testing. Access to the clock, the filesystem, a database or another outside resource is made explicit as a service dependency and injected, and logic in an application service reaches the outside through it. This view too keeps injected services out of entities and value objects. [Testability and coupling](testability-and-coupling.md) and [layers, domain and infrastructure](layers-domain-and-infrastructure.md) state this view.

What decides: the first view requires that what one function returns fits what the next accepts. For cross-cutting concerns it still nests decorators, under [decorators, wrappers and adapters](decorators-wrappers-and-adapters.md), and it favors queries over commands, under [command-query separation](command-query-separation.md). The second view accepts implicit system defaults in code that need not be tested, and lets a method argument replace the dependency when the caller can simply supply the information, the current time for example, and there the two meet. For logic that needs a database partway through its work, the views give different answers, and nothing here separates them.

### Secondary effects of a command: advice from one side

Where a command has secondary effects, tasks that belong with it and yet are distinct responsibilities, explicit event dispatch with listeners keeps them apart from the primary work. The caller is then not left to remember a second public call. Those effects can run in the background, and because the dispatch is explicit a reader can find the work that is implemented elsewhere. [Class size and Extract Class](class-size-and-extract-class.md) has the view that keeps an event-based design for complex workflows needing flexibility, or steps that run in different services, and a notification interface as an alternative to generic dispatch.

## Exceptions and language notes

- **The clock.** A function becomes deterministic when it is handed a value already computed, a time interval for instance, and does not read the current time itself. Calculating the interval is thereby separated from formatting it, and the difference can be calculated by a wrapper of its own. This applies when reading the time inside makes results and tests unreliable. A rule tied to an absolute date, legal age for one, still needs calendar dates and not a number of days. How code reaches the clock otherwise is argued under [testability and coupling](testability-and-coupling.md).
- **Result caches.** Where a cache of results goes depends on whether repeated calls with identical arguments yield identical results. Arguments that recur are a precondition. Stable results permit a cache outside the function, which in the example shown needs hashable arguments. Results that are stable for a time can be cached with expiry, at the risk of serving a stale value. Otherwise the cache stays internal, and its invariant is kept for as long as the class lives. Other views differ: [global state, statics and singletons](global-state-statics-and-singletons.md) lets a service cache only while observable behavior stays the same, and [decorators, wrappers and adapters](decorators-wrappers-and-adapters.md) puts a cache in a decorator and leaves the implementation unedited.
- **Parallel streams.** Once stream processing moves to several threads it is kept stateless, and that includes any method used as a filter. Going parallel also brings costs of splitting and of the thread pool, which may outweigh the gain.

See also [constructors and required values](constructors-and-required-values.md) for side effects in a constructor, [parameters and flags](parameters-and-flags.md) for output arguments, and [immutability and defensive copies](immutability-and-defensive-copies.md) for copies.
