# Decorators, wrappers and adapters

## The decision

- Should this added behavior go into a decorator or into the class itself?
- Where do logging, caching and fault tolerance belong?
- Is a class that only wraps a collection worth having?
- When does an adapter fit?

## Start here

These hold whichever school you follow.

- **An adapter joins two types when neither should change.** It wraps a single component and implements the interface some other component expects, so both stay as they are. It pays most for code outside your control, an external library for instance, and where altering an established model would mean refactoring widely. The wrapped component can stay private to the adapter.
- **A collection wrapper should do more than forward.** A class around a single standard collection that merely relays the collection's operations offers little over the collection. Move behavior onto it, and it becomes a class that knows more and shows less. The natural behavior to move is the set of queries clients make. A class over the list of trainings an employee has taken answers the questions clients ask about them, which is worth most where the list gets queried in more than one way. Subclasses that are thin, but that client code constructs today, can stay, since deleting them would force client code to change and keeping them does little harm. This advice concerns wrappers around collections. It says nothing about DTOs, records or other types whose job is to carry named values, and it sets no general rule about small classes.

## Where schools of thought differ

### A decorator, or the class itself

- **Decorators for cross-cutting concerns** protect business logic from work that is not its own. Logging, caching and fault tolerance go into decorators, each implementing the interface of the object it wraps, with the wrapped service injected. Business logic takes no logging dependency, and an implementation is not edited merely to add logging. Behavior that several implementations share is written once and sits on top of whichever one is wrapped, so a cache is not written twice. Tests can then target every concern and every business rule separately, and the layers can be added, taken away or put in another order. The same move serves a responsibility that has nothing to do with an interface, such as keeping a list of observers and notifying them. A wrapper forwards the ordinary calls and sends notifications on changes, and the interface stays free of clutter.
- **The class itself first** protects against shallow classes, a term explained under [deep modules and information hiding](deep-modules-and-information-hiding.md). A decorator tends to be one. Before writing it, consider four other homes for the feature: the class it would decorate, the use case it serves, a decorator that exists already, or a class that stands alone. Logging is the example. One-line logging methods collected in a separate class, and called a single time each, added complexity, and the log statement is better placed at the point where the error is detected.

What decides: the first view names its cases. They are behavior shared across existing implementations, business logic interleaved with logging, exception handling and similar processing, a responsibility unrelated to the interface, and cross-cutting concerns in general, which it applies consistently and typically around impure actions. The second view asks first whether one of its four other homes will do, and accepts a wrapper where an external class has to match another interface. For logging added to a single class you own, the two give different answers, and nothing here separates them.

## Exceptions and language notes

- **Security.** The first view does not write security as a decorator of its own. It prefers the features built into the framework.
- **Logging that is costly to separate.** Where keeping logging apart takes an excessive amount of code, the first view names aspect-oriented programming support as an alternative.

See also [class size and Extract Class](class-size-and-extract-class.md) for a decorator that keeps instance reuse out of a factory and for Chain of Responsibility, and [representation exposure and collections](representation-exposure-and-collections.md) for what a class that holds a collection returns, and [invariants, validators and aggregates](invariants-validators-and-aggregates.md) for a collection that guards its own invariant.
