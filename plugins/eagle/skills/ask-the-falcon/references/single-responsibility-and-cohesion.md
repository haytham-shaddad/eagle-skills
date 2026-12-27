# Single responsibility and cohesion

## The decision

- Does this class or module have one responsibility, and by which test?
- Which code belongs together?
- What signals that a class has taken on too much?
- How should responsibilities be drawn between modules or components?

## Start here

These hold whichever school you follow.

- **Cohesion is closeness of related things.** What is related sits near, and what is unrelated sits further off. The best gauge is how far a change spreads and what it costs. What counts as cohesive depends on the context. A reader should be able to see, in one place, every dependency, variable and decision needed to follow the code, with lower-level detail folded into a single operation at each level of abstraction.
- **Inside a class, cohesion shows in the use of fields.** It is highest when every method uses every field. A class whose methods are independent of one another, each working on its own portion of the state, has poor cohesion. A block that touches no field of the class is the first candidate for extraction. Using instance members does not rule a block out, and a single return expression offers little to gain.
- **Aim for coherent responsibilities joined by simple dependencies.** That is high cohesion with low coupling. Whether the classes should also be small is argued under [class size and Extract Class](class-size-and-extract-class.md).
- **Separate unrelated concerns.** A change to one concern should not require editing another. Business logic stays out of the user interface, and data import and export code stays out of security code.
- **A decomposition must recompose.** The pieces you cut have to fit back into behavior that works. An arbitrary cut gives pieces that do not.
- **Avoid a God class.** It takes on too much, is aware of the entire system, and has too many other objects that it relies on or directs. Code keeps flowing into it. One form is a big heap of static utility methods used everywhere.
- **Draw module boundaries by change.** Arrange code to keep the number of modules a business change reaches as low as you can, placing classes that change together in one module. Business domains overlap, so refine the boundaries with domain experts, and where coupling is unavoidable, write it down and guard compatibility.

## Where schools of thought differ

### What one responsibility means

- **One reason to change** protects a module from change requests that come from different groups of people. A module answers to a single actor, meaning a group of people who ask for changes. Code that changes for the same reason is gathered, and code that changes for different reasons is separated. This view explicitly sets itself apart from the rule about a function doing a single thing. One remedy for a class that serves several actors is to move the functions out of the data class into classes of their own behind a facade, which does not leave each class holding one function. In the same spirit, the fewer kinds of dependents, or customers, a component has, the simpler it stays. Reuse brings dependencies, and those are fine while the chain of them remains orderly and compartmentalized and breaking changes are costed in.
- **One thing** protects each part from edits made for another part's sake. One class does one thing and one method does one thing, at the scale of single functions and of whole systems. A class serves one purpose within the system, which one sentence can describe, for example a repository concerned with nothing beyond the table it owns. If a class ought to do several things, split it. A short description of the intended functionality is a way to test the responsibility when implementation proves hard, and a service may still coordinate several repositories on behalf of its own entity. For packages and modules the same test reads: one purpose, simple enough for a typical user to grasp in a sentence, so that no component carries too much and none is too fine-grained.
- **A clear name** protects the reader's ability to say what the class is for. Split a class once its name has grown overlong or vague. The number of methods, taken alone, does not settle what one responsibility is.

What decides: each view applies its own test. The second concedes that judgment is needed to tell whether added functionality amounts to a new responsibility, weighing the size its code reaches and its entanglement with the rest. Where a class passes one test and fails another, nothing here separates them.

### Advice from the small-classes side

The dispute between many small classes and parts kept together is set out under [class size and Extract Class](class-size-and-extract-class.md). The advice below comes from the small-classes side of it, and the other side does not give it. The small-classes side protects each class from the spread of changes made for another concern.

- **Shared affixes.** A prefix or a suffix shared by several methods or variables marks them as a group that probably wants a class of its own. Inside that class the helpers can be hidden and the invariants stay local, and the affix is a candidate for its name. Classes with a shared affix belong together in a namespace or package. Check that the grouping is real and lasting, because a similarity can be coincidental, and treat the signal as a tool and not a law. Sub-responsibilities tend to appear as a class grows.
- **A rising number of dependencies.** Ten may indicate trouble without being a threshold, and growth from three to five can be enough to act. A split costs extra coupling plus another class to manage, leaving the class to grow costs complexity, and the dependencies may be growing too.
- **Poor cohesion.** A class whose methods work on separate portions of the state is split into several classes. Do this before choosing a concurrency policy.
- **Command-query separation between objects.** Objects that perform tasks are usually separate from objects that retrieve information. One service may do both when the two are natural inverses, such as saving an entity and fetching it through the same repository.
- **Components small enough to replace.** Large software is best assembled out of a great many small components with no coupling between them, each small enough that discarding it and writing it again would take days or weeks. Modularization is then the first priority of design. This limits no features and requires no separate services. A monolith built from tiny, isolated, replaceable components qualifies.
- **Small first.** Early in development, while it is still unclear what a class or method is responsible for, keep units small first and refactor toward cohesion once a unit turns out to lack it.

## Exceptions and language notes

- **Behavior-preserving refactoring.** An explicit check of a property can remove an invariant, but it can also change behavior. When behavior has to stay the same, bring the things that change together into one place instead.

See also [encapsulation and accessors](encapsulation-and-accessors.md) for what a class exposes, and [function size and extraction](function-size-and-extraction.md) for the same question inside one function.
