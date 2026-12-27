# Global state, statics and singletons

## The decision

- May this state be global or static?
- Should this function be static, or an instance behind an interface?
- Is a singleton needed, or one injected instance?
- May a service keep state between calls?
- How is one instance shared between threads?

## Start here

These hold whichever school you follow.

- **Avoid global state.** With a global variable a reader cannot tell what a piece of code is able to affect. Any code may change it, only one instance of it can exist, and it takes for granted that the whole running program is one context, so reusing or testing code independently can become unsafe. This is said of most scenarios and covers private static state too. A singleton is one way of creating a global, and so, in effect, is any static method that depends on state. State belongs in instances, kept private inside a closure, an object or a generator that can be resumed, and shared by dependency injection.
- **Avoid hidden side effects.** They are avoided for the same reason as globals: someone reading the code cannot see them. A change of state that stays inside an implementation, where no caller can observe it, does not count as a side effect. Side effects in general belong to [side effects and pure functions](side-effects-and-pure-functions.md), and [command-query separation](command-query-separation.md) has the view that lets a getter change no state of its class, with no such allowance.
- **Move globals into a class.** The variables become private fields and the instance is passed as a parameter, never reached globally, after which its invariants can be broken by no method outside the class. Keep the original lifetime: create the instance where the variables used to be declared and before its first use, and not inside a loop, where every pass would reset the state.
- **Think again before making a member static.** In general, avoid static state through which several instances change together, though sharing is sometimes the intention. A class that exists only to hold extension methods without state is static by design, and a class whose members are all static is itself declared static, so nobody can instantiate it, a point of small importance.
- **Keep state changes and external resources out of static methods.** An operation that changes state or touches an external resource is not a static method. Where a utility function is pure, has few dependencies and is unlikely ever to be swapped out in production or in a test, static is acceptable. Static functions are usually fine, too, for a truly fundamental subproblem that has a single solution. A subproblem that higher layers may want to reconfigure, or for which other implementations or test doubles can be foreseen, becomes a class that can be instantiated. The same advice puts it behind an interface, and whether an interface is due before a second implementation exists is argued under [interfaces and dependency inversion](interfaces-and-dependency-inversion.md). Static access to a service that is available globally is replaced by an injected object. Whether a method becomes static merely because it uses no instance state is argued under [method placement and nested classes](method-placement-and-nested-classes.md).
- **A service gathers no state that alters later calls.** A fresh instance for every call should behave the same as a reused one. The notes below list the state that is accepted. A service that has no state it can mutate, a stateless repository for example, lets one thread-safe instance serve every caller for the lifetime of the application, and immutable configuration fits that design.
- **One injected instance can replace a singleton.** Where one place in the application creates all its components, that place can build the shared object once and hand the same instance to each service that needs it, so a singleton may not be needed. Building in one place also allows the lifecycle to be managed in one place. This is described as the ideal, and does not say a singleton is never used. Another alternative it names is an enum, with the singleton pattern underneath.
- **Shared between threads means thread-safe.** A singleton that threads share is made thread-safe, with its initialization guarded against concurrent creation. Where a component that is not thread-safe has to serve several threads, each thread gets an instance of its own.

## Where schools of thought differ

The guide records no dispute between the rules above. Two disputes reach in: whether a method that uses nothing of its instance should be static, moved or left alone, set out under [method placement and nested classes](method-placement-and-nested-classes.md), and whether a class gets an interface before a second implementation exists, set out under [interfaces and dependency inversion](interfaces-and-dependency-inversion.md).

## Exceptions and language notes

- **Legacy code.** While dependencies are being broken, static methods serve as a staging area. Several that share variables get a new class, where they become instance methods. Those that belong to the class they came from return to it after that class has tests.
- **Caches and connections.** A service may cache as long as observable behavior stays the same, and a shared instance may be required for a resource like a database connection. Other topics accept more: mutable services in interactive applications, under [dependency injection and constructors](dependency-injection-and-constructors.md), and a cache that expires and can serve a stale value, under [side effects and pure functions](side-effects-and-pure-functions.md).
- **Static named constructors.** Static named constructors and factory methods are recommended under [factories, builders and named constructors](factories-builders-and-named-constructors.md). Being static does not automatically make a named constructor a static dependency, though a system call made inside it still needs thought.
- **Singleton costs.** In code without concurrency, or where the instance is not shared between threads, the thread-safety problem disappears. Synchronizing every access can cause heavy contention.
- **Per-thread instances.** Confining an instance to a thread makes things more complex, and the singleton for the whole application is given up. An instance per request is the alternative where creating one per thread is impractical.

See also [dependency injection and constructors](dependency-injection-and-constructors.md) for how the shared instance arrives, [immutability and defensive copies](immutability-and-defensive-copies.md) for immutable objects and thread safety, and [parameters and flags](parameters-and-flags.md) for a context object in place of a variable passed through many methods.
