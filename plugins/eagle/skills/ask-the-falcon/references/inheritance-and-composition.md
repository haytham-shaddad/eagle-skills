# Inheritance and composition

## The decision

- Should this class inherit from that one, or hold an instance of it?
- Is shared code a good enough reason for a base class?
- What may a subclass know about its parent's state?
- When do traits or mix-ins fit?

## Start here

These hold whichever school you follow.

- **Interface inheritance gives leverage.** An interface grows deeper with every implementation it has.
- **Keep hierarchies shallow.** In a deep class hierarchy, methods and state arrive from many different levels, which makes the code hard to navigate. No number is attached to this.
- **A base class does not single out a subtype.** A parent meant to work on a common abstraction must not treat one child specially, by testing for its type for instance. Doing so binds parent to children and lets the subtype's logic leak into the generic class. Sometimes changing a parameter is enough to avoid it. If requirements keep diverging, a return to separate, independent implementations may be necessary.
- **Combine implementations behind their interface.** More complicated behavior can be built by composing implementations of a common interface, with no change to the client that uses it. A composite is for the case where several implementations are really needed. An abstraction allowing alternatives is no reason to write them speculatively.

## Where schools of thought differ

### Inherit, or compose

- **Composition over inheritance** protects parent and subclass from each other, since inheriting an implementation ties the parent to every subclass. Shared code goes into another class that the sharers refer to, small helper classes for example, and each class then decides explicitly how it supports a new operation. One form receives the reused class through the constructor as an abstraction. Behavior that several classes must keep in step, and that ought to converge, likewise gets a class of its own, and here another form adds an interface only when variation is needed. Composition is preferred to overriding existing behavior, and independent building blocks are preferred to extending a parent as requirements grow, when arbitrary buffering has to combine with arbitrary transformation, say. Reuse alone is not enough to justify a subclass. The stated risks of inheriting are these: unrelated operations of the parent can be exposed and reconfiguration blocked, an inherited public member cannot be hidden, whereas a part that is contained can stay private, and in a single-inheritance language taking one base class shuts out every other.
- **A base class for shared code** protects against duplicated code and against the extra abstractions that composition makes a reader learn. When most of the code is common to several implementations of one interface, an abstract class is inserted between the concrete classes and the interface. The shared behavior and state live in it, and the one method that varies stays abstract. In the same way a common base class can carry the rules and implementation that several specialized value classes share, with derived classes specialized as needed. A skeleton in the parent, with the missing parts supplied by subclasses, is a third form.

What decides: the first view sets a test for when inheritance is allowed, and its forms draw the line in different places. One test is is-a against has-a: inherit only where every object of the subtype is also an object of the parent type and the relationship is clear, and compose otherwise. One form keeps inheritance between classes for a strict hierarchy of types, where each subclass is a specialization of what it extends. It calls good cases rare and offers families of custom exceptions, and the different kinds of content block, as examples. Another names two situations, both still subject to the is-a test: a data model that is itself a hierarchy, each child refining the parent by adding data or behavior, and types that have most of their state and behavior in common, with the small varying part left abstract by the parent. Another grants that genuine subtyping can justify inheritance and still warns of base-class changes, ambiguity under multiple inheritance, and single-inheritance hierarchies that overlap. Where a hierarchy cannot be avoided, it defines the hierarchy with interfaces and shares the implementations by composition. The strictest form inherits from interfaces only, never from a class or an abstract class, and offers that as a tool and no law for all production code. It leaves methods abstract so that every implementation decides for itself, moves out a method that all implementations need, makes the choice explicit when only some need it, and regards a problem that requires inheritance as extremely rare. One form says exceptions to avoiding inheritance exist and gives no test for them. One form also grants that composition can need a good deal more code, so that the gain in loose coupling is weighed against the extra code and interfaces, and that inheritance can be useful where the dependency is contained.

The second view names its conditions too. The abstract class fits where the concrete classes differ in a single method. The shared base for value classes fits where they are variants of one primitive that have rules in common, and the dependency stays contained. The skeleton fits where every subclass has a set of requirements that is well defined, relatively separate from the others, and it is granted that sharing a skeleton limits independent change. On either view, where the handler is isolated, configured during dependency injection for example, switching between the two approaches is cheap. For several implementations of one interface with most of their code in common, the second view inserts an abstract class, one form of the first accepts that where the is-a test passes, and its other forms compose, one of them unless the dependency is contained. Between those answers, nothing here separates them.

### The parent's state

- **Private to the parent** protects against the tie that inheritance creates between a parent and its subclasses. If you inherit, the parent manages its own state, and a subclass reads that state, or works with it by calling methods of the parent. A related rule against protected variables is given under [visibility and access modifiers](visibility-and-access-modifiers.md).
- **A protected field** was chosen in the abstract class described above, which makes its array of parameters protected. Efficiency is the reason given.

What decides: neither view names a condition beyond its reason. The protected field is one class's choice and no rule for hot paths. For a subclass that would read the parent's data directly, the two give different answers, and nothing here separates them.

## Exceptions and language notes

- **Template method.** The composition-first view takes the protected extension point of a template method and turns it into a public method of an object that is injected. A template method whose state is private and whose concrete methods are final exposes less, and limits composition as well. The same holds for extensible classes of a framework or library: use their published public API.
- **Traits.** For objects into which service dependencies cannot be injected, entities and value objects for instance, a trait can supply a shared implementation. An interface may state the capability while the trait provides the code.
- **Mix-ins.** A mix-in adds behavior shared across several types, such as caching, persistence or reference counting, without the forwarding code composition needs. Mix-ins are controversial and many languages lack them. A type with a mix-in fails the is-a test, and multiple inheritance may imply an is-a relationship nobody intended.
- **Structs.** Where inheritance is used for variants of a value type, classes give more flexibility than structs.
- **Prototypes.** A prototype may not warrant the work of a shared base class.

See also [overriding, sealing and substitution](overriding-sealing-and-substitution.md) for what a subclass may change, [interfaces and dependency inversion](interfaces-and-dependency-inversion.md) for interface or abstract class, and [decorators, wrappers and adapters](decorators-wrappers-and-adapters.md) for composing by wrapping.
