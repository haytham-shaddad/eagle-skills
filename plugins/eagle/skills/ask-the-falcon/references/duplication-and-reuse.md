# Duplication and reuse

## The decision

- These two pieces of code look alike: unify them or leave them apart?
- Is a repetition this small worth a method?
- Unify now, or after the code has settled?
- Should two modules or services share this code, or each keep a copy?
- Where does a shared helper live?

## Start here

These hold whichever school you follow.

- **Remove duplication that changes together.** Where many fragments repeat the same logic, one extracted method takes their place, and a change is then made once. How small a repetition still earns a method is disputed below. If two classes both work out the same function, that work moves to whichever single type owns the concept.
- **Inside one unit DRY is sound advice. Between pipelines, weigh the coupling.** The unit may be a single function, module, service or deployment pipeline. From one pipeline to another the coupling can cost more than the duplication, and too much abstraction and decoupling can do harm. Between independent services or codebases a duplicate can be worth keeping, since the teams stay loosely coupled and need not coordinate.
- **Before depending on another module, get an API or a small module.** Before you depend on another module's classes, get the part you need exposed as a public API or extracted as a small shared module, above all when the module is large and the part small. A shared library needs a commitment to compatibility. Avoid many tiny modules of one class each.
- **After a split, share the common logic privately.** When a function has been split in several, the logic they have in common moves into a shared private function, provided the common behavior really is identical and removing the repetition is worth it. The saving can be negligible in a small case. Do not introduce combinations of operation parameters for the sake of sharing code.
- **Use the library's data structure.** Where a library offers a generic data structure that fits, use it and do not write your own.

## Where schools of thought differ

### Extract every repetition, or only what belongs together

- **Strict DRY** gives no reason beyond calling copy and paste bad practice. Code that appears a second time is extracted into one method that every place calls, a one-line check included. One form of this view says the same of types: where a single algorithm or layout is repeated in several types or functions, once for each element type, one generic function or type replaces them.
- **Where it pays** protects against an extracted method that costs more than the repetition it removes. Repeated code is a warning sign, and it is extracted when a long snippet would yield a method with a simple signature. A few lines repeated in a few places are held to do very little harm.
- **Only what should stay the same** protects against coupling code that will change in different ways. Code that merely looks the same may serve different business goals, and duplicates that arose by accident change at different times. They are not forced into one function or one shared abstraction. Duplicated code invites divergence, so copies that ought to diverge stay as copies, and copies that ought to converge are unified.

What decides: the first view applies within one method, across a class and across the codebase, and reaches repeated validation conditions, loops that differ only in the collection, and a pair of property setters. It stops short of making unrelated repositories depend on each other in order to share a method. The second view doubts the value of extracting a snippet of one or two lines, or a snippet bound up with many local variables. The third has several tests. Where two similar pieces serve different actors, the likeness is probably accidental. Four questions come before unifying: is the similarity intended, should the copy be coupled to its source, do the two change together, and does your team own the code that would result? A single no keeps them apart. New code is not unified with old code straight away: wait, as a rule of thumb, until both are about as stable as each other. Equal age is not required, since a second instance settles faster than the first, and a third faster again. Sometimes it is better to begin with independent components, tolerate a little duplication, and draw the abstraction out once common patterns show, because two concepts are easier to merge later than to pull apart. During a spike or an experiment duplicate freely, and look again when the code has settled. Across modules, a copy is right where sharing would tie together code that evolves on separate paths, where neither an API nor a shared module works, and where the coupling would cost more than keeping the copies in step. Different stakeholders strengthen that case. One form of this third view sides with the first on size: once the copies are about equally stable and their behavior ought to converge, it extracts even a single duplicated statement, statements into methods first and then methods into classes, whether they sit side by side or in different classes. The third view grants that telling the two kinds of duplication apart can be hard when a design begins, that separating early can be easier to undo than sharing too soon, and that maintaining complicated shared logic in two places is expensive and invites errors. For two similar setters that serve different actors, and for a one-line check that appears twice, the views give different answers, and nothing here separates them.

### Reuse lowers risk, or raises it

- **One tested component** protects against the risk that error-prone code carries. Error-prone code goes into a single reusable component, and reuse lowers risk once the implementation is tested and stable.
- **Isolation through copies** protects one feature from changes made for another. Some duplicated code between features is accepted, because reuse that the code was never designed for is the cause of many bugs, and the more code sits in one place, the likelier a regression through reuse.

What decides: the first view asks for a stable, tested implementation. The second is stated for features isolated in separate services, and for utilities that teams truly share it has a platform team write a generic library. For error-prone logic needed by two features in separate services, the views give different answers, and nothing here separates them.

### A home for shared helpers: advice from one side

- **A public utility class.** A constant or helper that other engineers may need goes in a public utility class. Left on the class where it was first used, it would add an unrelated operation to that class's public API. Another view keeps logic that is specific to one use close to that use, away from generic helpers, as [general and special-purpose code](general-and-special-purpose-code.md) sets out.
- **An extension method on a primitive.** Where several classes use the same small logic on a primitive type, it becomes an extension method, if sharing it through one of the classes would couple classes that are independent, two repositories for example. This suits operations on primitives that recur often, and the receiver type has to make each call unambiguous. Whether such an operation should be an extension or a static helper is argued under [method placement and nested classes](method-placement-and-nested-classes.md).

## Exceptions and language notes

- **Ways to unify.** A generic function or type takes the element type as a parameter and, where needed, a condition passed as a function. It fits when nothing in the mechanics depends on the concrete type. Similar functions whose shared flow belongs together, and whose differences are real variation, become one function that receives the varying behavior as a strategy. A constructor can supply the strategy too, and where constructing it again and again inside a loop hurts performance, an instance is kept. Where a business rule recurs with nothing changed except its values, the general rule is implemented by one class, which is given the concrete data. That fits when structure and behavior match and the data alone differs, and each different strategy still gets its own implementation. Plain glue code often does well enough, though it can grow complicated as new kinds of rule appear. Whether one shared function should serve callers whose requirements differ is argued under [general and special-purpose code](general-and-special-purpose-code.md).
- **When sharing wins across codebases.** It depends on context. In a monolith DRY is the easier rule to keep. With shared code a bug is fixed once for all its users, where duplication can multiply bugs and their fixes. For difficult security logic the cost of a shared library can be justified, even though it takes longer to develop.

See also [design patterns and strategies](design-patterns-and-strategies.md) for the Strategy pattern, [declared types and generics](declared-types-and-generics.md) for generic types, and [translation at boundaries](translation-at-boundaries.md) for keeping conversion and formatting code in one place.
