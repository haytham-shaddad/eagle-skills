# Factories, builders and named constructors

## The decision

- Plain constructor, static factory method or named constructor?
- When does a builder pay off?
- How are optional values supplied?
- How do I make sure one step happens before another?
- How do I copy an object, or forbid instances altogether?

## Start here

These hold whichever school you follow.

- **Never hand out a half-initialized object.** A class that becomes usable only after several setup calls in a fixed order can be used too early. Hide both the constructor and the setup functions as private, and expose a static factory function. The factory returns an instance only once it is fully initialized, and it signals when creation fails. The second view below keeps such setup in a plain constructor for as long as it stays simple and a failure may throw.
- **Let construction prove a prerequisite.** When one call has to come before another, do the first in a constructor and put the second on the resulting class. Holding an instance then proves the first step ran. Every step enforced this way costs a class. The proof runs in one direction only: nothing makes the caller go on to the later operation, and enforcing completion may take one more wrapper.
- **Supply optional values without a long constructor.** For an immutable object with optional values, consider named arguments with defaults where the language has them. A mutable builder that produces the immutable object takes over once the optional values become unwieldy. That is likeliest when some values, or all of them, are optional. A big constructor with mostly optional fields turns into a builder that gives those fields default values. The same move helps once a class becomes immutable and every field has to arrive through the constructor.
- **A builder's constructor takes the required values.** Its setters are for optional ones. If a required value had a setter, a caller could build an invalid object unless a run-time check caught it, and a compile-time guarantee is better.
- **A builder can modify, with effort.** A builder prefilled from an existing object can produce a changed copy, but that route gets cumbersome, and copy-on-write suits the case.

## Where schools of thought differ

### Named constructors by default, or a factory only when needed

- **Named constructors** protect callers from combining arguments that do not belong together. Entities and value objects are created by calling public static methods, each of which returns an instance, and the ordinary constructor is private so nobody can go around them. Variants with different input requirements get distinct named constructors, as when one argument decides whether another means anything: a solid line and a dotted line. The named constructors share their invariant checks in the private constructor, which helps most where different input representations are normalized into one internal form.
- **A factory only when needed** gives no reason of its own. A factory, backed by a private constructor reserved for it, is for two cases: invalid input should yield something other than an instance, `undefined` for example, in place of an exception, or the object is complex to construct and validate.

What decides: the first view is meant for entities and for value objects. It is content with regular constructors for services and DTOs, and a simple value wrapper may have a public one too. The second view asks only whether one of its two cases holds. For an entity with a single, simple way of being created, the two give different answers, and nothing here separates them.

## Exceptions and language notes

- **Classes that must not be instantiated.** Give the class one constructor only, a private one. This suits a stateless utility class and a module with static state, where neither instances nor subclasses serve a purpose. An abstract class is the wrong tool, and so is an interface, since both invite extension.
- **Copying.** A new class should be copyable through a copy constructor, one whose parameter is another instance of that class, in preference to `clone`.

See also [constructors and required values](constructors-and-required-values.md) for what a constructor demands and checks, and [immutability and defensive copies](immutability-and-defensive-copies.md) for copy-on-write.
