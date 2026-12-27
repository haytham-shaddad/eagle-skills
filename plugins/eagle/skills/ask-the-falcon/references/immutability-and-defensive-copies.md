# Immutability and defensive copies

## The decision

- Should this object be immutable?
- How does a caller change an immutable object?
- How does an object protect the mutable things it holds or hands out?
- What may threads share?
- Class, record or struct for a small value?

## Start here

These hold whichever school you follow.

- **Know what immutable means.** The object receives its whole state when it is constructed and offers no way to alter it afterwards. Read-only fields help but do not finish the job: a read-only reference to an array or a collection still lets the contents change. Everything the object refers to has to be immutable as well, or protected. When some values are optional, construct through a builder or through named arguments with defaults.
- **A change returns a new object.** Each operation that would have mutated the object builds a second object of its own type that holds the new state, and leaves the original as it was. The caller has to keep the returned object. When nothing changes, returning the same instance is fine, and new versions may share data that did not change. This style is called copy-on-write, with methods such as `WithFontSize(12)`. A builder prefilled from the current values is an alternative, and cloning helps when the object has many properties. Converting an existing mutable class this way changes every caller.
- **Validity is checked where state can change.** An immutable object checks it once, in the constructor. A mutable one has to leave a valid result after every operation, for example by validating in each setter and rejecting a bad value with an exception.
- **Mark what never changes.** A field that is not reassigned after construction is declared read-only, so the compiler reports a later write. The same goes for a variable that must stay valid after it has been checked.
- **Wherever possible, don't let threads share mutable data.** Take away one of the three: the concurrency, the shared access, or the ability to change. Immutability is one route to thread safety: an object that cannot change is safe to share without locks. The API then has to be designed around objects that do not change once they are shared. Mutable local variables that no other thread sees are fine.
- **Flyweight.** When many owners share one heavyweight object that also carries state belonging to each of them, move that state into a small immutable holder, so that the shared object becomes immutable.
- **Contain third-party objects whose mutability confuses.** Use an immutable alternative, a copy or a wrapper when other code could share the object. One that never leaves a method needs none.

## Where schools of thought differ

### What justifies a mutable object

- **Mutate only when it cannot be avoided** protects against bugs, on the view that every state an object can be in is a place for one. No state change unless it is absolutely needed, even in a class with a single user.
- **Immutable by default, mutable to track state** protects shared objects and multithreaded code from accidental changes by other code. It allows mutability where the object exists to track changing state. Entities change by nature, transfer objects are filled in steps, and interactive interfaces, games and some frameworks require it. Services are immutable like everything else.
- **Immutable by default, mutable where clearer or measured** protects the reader's ability to reason about the code. It allows mutability where the mutable version is the clearer one to follow, as in a state machine, or where profiling has shown the immutable version to be a bottleneck.
- **Immutability weighed by cost** protects effort and running time. A new instance for each change, and copying where an update in place would do, can be expensive. For a type that must never hold an invalid value, weigh the bugs and churn expected in that code against the extra work of making it immutable. Between a record that is immutable and validated in its constructor and one that is mutable behind methods that keep its invariants, choose by what a new instance costs and whether threads read the data concurrently.

What decides: state that must change, a clearer model, a measured bottleneck, or the cost of copies and extra work, depending on the view. Where the views give different answers, nothing here separates them. Structural sharing between versions lowers the cost of copying, and the memory and garbage-collection cost is worth measuring. Persistent data structures usually run slower than ones updated in place.

### Protecting what the object holds

An immutable object that keeps a reference to something mutable can still be changed from outside, through the reference the creator kept or through one a getter returns. The same applies to state a component hands to listeners or to other code it does not own.

- **Defensive copying** protects by ownership: one owner per piece of state. Don't store a mutable argument as it arrives. Copy it before storing it, and copy again before returning it. It is a simple option. It costs time and memory for large objects or frequent calls, and it does nothing about mutation from inside the class.
- **An immutable wrapper** protects against a mistake going unnoticed. A read-only view over the collection copies nothing and fails at once when someone tries to modify it, where a silent copy would hide the attempt and a copy per listener multiplies memory.
- **Immutable data structures** protect the contents all the way down. Where the platform offers them, a member that must be deeply immutable uses one, and can be shared freely with no copies at all.

What decides: an API that is already immutable needs no copy and no wrapper. Between copying and wrapping, the wrapper's side prefers it outright, and the copying side sets its own limit at large or frequently copied data. For small data, nothing here separates the two.

## Exceptions and language notes

- **Framework-owned objects.** A bean that a framework requires to be mutable, and whose accessors only the framework's serialization calls, needs no defensive copies. An object-relational mapper that needs settable properties limits how immutable an entity can be.
- **C#.** A record declares an immutable class concisely, and `init` covers properties assigned during initialization. A struct suits a small immutable value that needs no inheritance. Make a struct immutable wherever you can, because assignment copies them and a change to one copy surprises a reader who expected a shared object. A large struct is slower to copy than a reference, so make it a class.
- **Java.** A class can be immutable without a single `final` field, as long as nothing can change its state. The modifier then documents the intent.
- **C++.** `const` members can get in the way of move semantics. Const-correctness often gives the protection of an immutable type without writing a separate class. Passing by value has the cost of a defensive copy.
- **Copying or sharing in general.** Prefer a copy to a shared reference while the data is small, since one owner is safer. With immutable data the question does not arise.

See also [value objects and primitive obsession](value-objects-and-primitive-obsession.md) for values that should be immutable by nature.
