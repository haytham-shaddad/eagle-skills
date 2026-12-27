# Value objects and primitive obsession

## The decision

- Should this value get its own type, or stay a string or a number?
- Should this tuple, pair or group of fields become a named type?
- Should these codes be an enum, constants or strings?
- How should values of the type compare, hash, sort and print?
- Is this an entity or a value?

## Start here

These hold whichever school you follow.

- **Tell values from entities.** A value object is its data: two are equal when their properties are equal, it carries no identity and no history, and a change produces a new value in place of the old one. An entity gets an identifier when it is created and keeps it through every change, while guarding its invariants. Keep one object per entity. Passing bare ids to an id-based API in place of the objects is a last resort for a program desperately short of memory.
- **Reach for an existing type first.** A purpose-built type, a URI or an IP address type for example, usually beats a string: it validates the value, states the intent, and saves checking it again. A specialized type can cost parsing time where performance is tight, and a string remains right where no better type exists.
- **Name the parts.** A pair, a tuple or a list used for one specific concept hides the meaning and order of its parts, so a caller can swap them. Declare a type with named fields. A tuple's one advantage is inline declaration. In a signature, generics nested inside generics give way to a concrete named type when the nested form has a single real use. Generics stay useful where they are reused.
- **Group fields that change together.** Fields that address one concern, or that the author set apart with blank lines, are a hint to make one type, in a storage schema as in code. Check that the grouping will last.
- **Put the unit in the type.** When a measurement gets a type, give each unit its own, with explicit conversion between them. A general name such as weight leaves the unit unstated.
- **Keep money exact.** Where precision matters, hold whole and fractional units as integers inside a currency type, and guard against overflow when they carry.
- **Stay typed.** Don't turn a value into text and back for a task that has nothing to do with text, such as a database parameter or a conversion between two types.
- **Mark trusted markup.** HTML that must reach the page unencoded travels in an explicit HTML content type, and the code that builds it encodes the parts itself.
- **Give a fixed set of values an enum.** Declare parameters with the enum, not with a number, a string literal or a coded byte. Because every enum is a separate type, the compiler stops a value of one from being compared with another. A class of constants is second best, and still better than literals. A value known at compile time becomes a constant, and one set at run time becomes read-only. To retire a primitive type code, name its values in an enum and carry over what the old constant names said. That step precedes any move to classes, and a simple selection needs no classes.
- **Base equality on the properties that matter.** Leave out what does not identify the value, such as a collection hanging off a customer. Give value equality only to an immutable class, because two mutable objects can be equal now and differ later.
- **Add operators, ordering and a printable form on demand.** Equality and inequality operators when callers compare with them, an ordering when the values are sorted, and a printable form for formatting and debugging.

## Where schools of thought differ

### Wrapping a single primitive

- **Domain-driven design** protects the meaning and validity of data, and treats a bare primitive that stands for a domain concept as the primitive obsession smell. It wraps a postal code, an email address or a quantity in a small type even with one field. The type validates itself in its constructor, so repeated checks collect in one place and a receiver can trust what it gets. Distinct types for values that are easy to confuse, such as two kinds of identifier or a name and an email address, let the compiler catch a swap. Its test: would every value of the primitive be acceptable? If not, introduce the type. A string literal written where the object is created is the accepted exception.
- **YAGNI** protects against scaffolding that outweighs the bugs it prevents. A simple prototype may need no custom type. The wrapper pays in a large project or team, where the same kind of value passes through many functions and nobody remembers whether it was validated, and for identifiers that are used together often. It costs equality members.

A related option is the narrowest built-in type that fits, such as an unsigned integer or a byte, so that a negative or oversized value cannot be passed and needs no check. It needs casts wherever the platform expects its usual integer, still admits zero, and has to be replaced everywhere if the range grows. Don't be pedantic about it: a few extra tests can be the better bargain.

On the first view, an application-specific concept, a financial quarter for example, gets its own type, which owns converting, formatting and storing it. Wrapping it at the first example eases adoption and risks fitting the design to that example, so look for other uses of the concept while designing it.

What decides: the first view wraps whenever some values of the primitive are invalid or callers could misread it. The second asks how often the value travels and whether anyone can still tell that it was validated. For a constrained value in a small or short-lived codebase, both conditions hold and nothing here separates them. Wrapping does not make a swap impossible: it can still happen where raw input is converted into the types.

### Which equality members to write

- **The equals and hash code contract** protects code you cannot see. A class that defines equality also defines its hash, and a value class always defines equality, since frameworks and libraries may call it.
- **YAGNI** protects against members nobody calls. Add an equality method when production code, not a test, needs it, and a hash only for a type that serves as a key in a dictionary or a member of a set. Most value objects need no custom implementation.

What decides: the first view states its rule without a condition. The second adds each member when its user appears: production code that compares, or a dictionary or set that holds the type. For a value class that nothing compares yet, nothing here separates them.

A hash, once written, is deterministic and evenly spread. Combine properties when one alone collides too often. When the whole value fits in an integer, that integer can serve as the hash.

Where a language resolves methods by static type, as Java does, don't add a second equality method that takes the class itself as its parameter: the two overloads can then give different answers. Where the language has no built-in equality mechanism, as in PHP, a method typed to the same class is the way to provide one.

## Exceptions and language notes

- **Standard codes.** Where an industry standard defines a string form, such as a media type or a country code, storing the string is often better than an enum. An enum can still record the supported set internally while the network API stays a string.
- **Experiments.** During rapid experimentation, named constants or meaningful strings can stand in for an enum until the design settles.
- **Storage schemas.** A stored schema is costly to change, so a field that may grow can start as a small message type holding one primitive. For a prototype the bare primitive is enough.
- **Structural typing.** In a structural type system, two wrappers around the same primitive are interchangeable unless you make them incompatible on purpose.
- **C# enums** can still hold a value outside the declared set.
- **Loopholes.** An unsigned or narrow integer still accepts a cast from a negative number. Don't use reflection to create an object without running its constructor.
- **Existing code.** Before adding a missing hash to a class that already defines equality, check the code that uses the class, because some of it may depend on the old behavior.
- **Operators.** Prefer overriding the equality method for a simple check. A comparer class is the alternative, and the equality method can call it. Overload an operator only for equality, ordering or conversion, only when the behavior it already has falls short, and overload its counterpart with it.

See also [parameters and flags](parameters-and-flags.md) for values that travel together through a signature.
