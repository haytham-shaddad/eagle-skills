# Method placement and nested classes

## The decision

- Which class should this method live on?
- Should a method that uses no state of its own class move, or become static?
- Extension method, static helper or member?
- Should this helper class be nested, and should the nested class be static?
- Should a class be spread over several files?

## Start here

These hold whichever school you follow.

- **Keep what classes know about each other small.** Classes cannot avoid knowing something about each other, so keep that knowledge to the minimum the relationship needs. Whether logic that works on another object's data and uses nothing of its own class should move to that object or become static is the dispute below.
- **A large function may be a class in hiding.** Its local variables play the part of fields and its indented regions the part of methods. When a class's responsibility moves elsewhere, rename the class.
- **Make a method a member when it can be one.** One use of an extension method is adding functionality across a dependency boundary, for example web code that extends a library class. It fits when the new dependency is the consuming project's business, and a method added to the class itself would force that dependency on the library. A method with one specific purpose does not belong on a widely used platform type as an extension. A static helper class is the place for it, `Cdn.MakeFilename()` for example. A general operation that makes sense anywhere, reversing a string for instance, may be an extension. Where independent classes share a small operation on a primitive type, one view makes it an extension method even so; see [duplication and reuse](duplication-and-reuse.md).
- **Nest a support class that clients never use.** Such a class can be a private nested class, which the enclosing class still uses directly. For a small class with a single user, nesting in place of a separate file is advised more cautiously: only sometimes, when another file would make the project's structure harder to follow. Access to a nested class remains subject to the visibility of the class around it.
- **Keep a class in one file.** Spreading a class over several files generally makes it harder to read, and is to be avoided where it does. Partial classes earn their place when part of the class comes from a code generator.

## Where schools of thought differ

### Logic that works on another object's data

- **Move Method** protects the small amount that one class has to know about another. A class looks after itself. If a piece of logic needs nothing except the details of some other class, that other class should have it: a chapter counts its own words, and the book does not count them for it. A method that works with what its argument offers and touches no instance member of the class it sits in shows feature envy, and its place is on the argument's class. The view reads three further signs in the code: all the conditions in a function are about one parameter, the code calls the same instance again and again, or the bulk of the method works on that instance. This is not limited to equality tests on a type code. You can move the code without extracting it first, though that takes more care. A name is a sign as well. A method whose natural name would include a variable's name probably belongs on that variable's class. `recalculateOrder(order)` is a candidate for `Order`, where it needs a well-considered name if `Order` has a `recalculate` already. In a long, untested method, extract into the current class first and move the result later.
- **Make it static** records in the signature that the method needs no instance. A method that gets by without instance fields is declared static. The advice was given for a private method that parses, and no further reason is given.
- **Static for pure utilities only** protects the ability to replace a method in production or in a test, which a static method does not allow at run time. Being independent of instance state does not, taken alone, make a method static. Where a function is a pure utility, has few dependencies and is unlikely ever to be swapped out, static is acceptable. An operation that changes state or touches an external resource should not be.

What decides: the first view grants that being static is not always a fault in a method, while holding that it may be one where the design is object-oriented. The second names no condition beyond the absence of instance fields. The third asks whether the method is a pure utility that nobody is likely to replace. For a private helper that works only on its argument and touches no instance field, the views give different answers, and nothing here separates them.

A conversion from an entity into a structure built for a client is a separate case. See [read models and view models](read-models-and-view-models.md), where one view keeps the conversion off the entity.

## Exceptions and language notes

- **C# partial classes.** A `partial` keyword on a class that nothing else adds to can be removed, though removing it is optional. Edits to generated files are overwritten when the generator runs again.
- **Java nested classes.** A nested class should be static if its instances have no need of a lasting link to the object of the enclosing class that created them.

See also [single responsibility and cohesion](single-responsibility-and-cohesion.md) for what belongs in a class, [class size and Extract Class](class-size-and-extract-class.md) for when to split one, and [encapsulation and accessors](encapsulation-and-accessors.md) for telling an object to act.
