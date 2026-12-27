# Overriding, sealing and substitution

## The decision

- May a subclass override this method?
- Should this class be sealed or final?
- What does a subtype owe the code that uses it as its parent?
- May a subclass hide a member of its base class?

## Start here

These hold whichever school you follow.

- **A subtype can stand in for its parent.** Whatever the parent type can do, the subtype can do too, which is what lets it take the parent's place anywhere. The same applies to an implementation passed in where a dependency is declared: it honors the contract of the interface it provides. This is the Liskov substitution principle. One view accepts it in principle and finds that, in its general formulation, it offers little practical help in daily work.
- **Avoid overriding concrete methods where you can.** A hierarchy is normalized when no class in it holds two implementations of one method. A handful of concrete overrides does no damage as long as clients can go on using the subclass unaware that they have one. What is usually wanted is a hierarchy whose leaves are concrete and whose parents are all abstract. The aim is that a child which overrides does not surprise a caller treating it as its parent. The rule concerns your own hierarchies. Overriding the platform's equality and hash methods on a value or an entity is a separate matter, covered under [value objects and primitive obsession](value-objects-and-primitive-obsession.md).
- **Think twice before hiding a base member.** A subclass that hides a non-virtual member of its base class goes around the base author's decision not to allow overrides. The advice is a warning and not an absolute ban.

## Where schools of thought differ

### Sealed by default, or sealed sparingly

- **Sealed by default** protects a class from derived classes. Classes are marked non-inheritable as often as possible, services, entities and value objects included, and behavior is extended or replaced through composition. A class is not subclassed merely to change what it does, and an entity is edited directly when knowledge of the domain changes.
- **Sealed sparingly** protects the ability of tests to substitute a class. Until tests get special access from the language, `sealed` and `final` are used sparingly, and a coding convention can sometimes serve as well as a restrictive language feature.

What decides: the first view leaves a parent open when a genuine hierarchy is being declared, and applies where the language supports sealing. One of its forms seals a class once it is known to be the lowest level of inheritance, where protection against tampering is wanted. The second view names no condition beyond what tests need. For a class that a test would subclass in order to fake it, the two give different answers, and nothing here separates them.

## Exceptions and language notes

- **C#.** The member hiding warned against above is done with the `new` keyword. When a class is sealed, remove its virtual members.
- **Database models.** The form that seals the lowest level includes database model classes. Sealing them prevents a derived instance from being inserted polymorphically.

See also [inheritance and composition](inheritance-and-composition.md) for whether to inherit at all, [interfaces and dependency inversion](interfaces-and-dependency-inversion.md) for volatile concrete classes as parents, and [visibility and access modifiers](visibility-and-access-modifiers.md) for widening access for a test.
