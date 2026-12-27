# YAGNI and extension points

## The decision

- Should this abstraction, hook or extension point go in now, or when a need shows up?
- What counts as enough evidence that an abstraction is needed?
- Is this code worth keeping in case it is wanted later?
- What should an abstraction make easy once it exists?

## Start here

These hold whichever school you follow.

- **Extensibility is a feature, and it has a price.** Decide on it case by case. It is not a property every class should have by default, and it can be unwanted, impractical, unsafe or needlessly expensive. Structure added for the future adds complexity, and every extension point raises complexity at some level. Making everything extensible produces accidental complexity.
- **Leaving a capability out is no excuse for code that resists change.** Code that lacks an extension point is still encapsulated, and still free of invariants that reach across it.
- **Delete what you are sure you will not use.** Code known to be superseded, empty, unnecessary or wrong goes, and is not kept on the chance that it will be wanted. Look for side effects before deleting code that exists.
- **An abstraction needs a reason.** Good reasons include many variations, variations that have to be composed, and a decision worth hiding, and the list is not complete. The view that builds when confident adds a place where change is expected. Whether an expectation is enough, before any change has been seen, is the dispute below. The flexibility or the hiding has to justify the added complexity. Having no abstraction can be better than having the wrong one, one or two conditionals can be fine, and a stable component may need none. The school that types every dependency as an interface is set out under [interfaces and dependency inversion](interfaces-and-dependency-inversion.md).
- **Once an abstraction exists, make varying easy.** For a feature with variations, implementations can be added, removed and combined while the code that coordinates them, and the other implementations, stay unchanged. Writing a new implementation is easy: the abstraction guides the implementer without long study and is documented well enough to be learned alone. Clients that only substitute one implementation for another use the abstraction directly. Clients that combine or select variations get an extension mechanism, designed around the way the abstraction will be used. Where the variations differ only in concrete values, generalize the rule and do not write a class per instance.

## Where schools of thought differ

### Now, or when it is needed

- **Wait for the need** protects against complexity that may never pay for itself. Building a capability for a need that is only presumed is known as speculative generality, and this view does not do it. Each feature is written in the simplest code that will do, with an eye kept on duplication as features accumulate. A new component starts with the plainest design available and without extension points, since patterns put in for future extension bring levels of abstraction with them. Variation points, meaning the strategies and classes through which code is extended, are added when they are needed.
- **Build it when you are confident** protects against the cost of adding flexibility late. If you are sure from the outset that flexibility will be needed, model the abstraction or the extension point on day one, even while it has only one or two implementations.

What decides: the first view goes by what has been observed. Where the structure is still uncertain it adds no variation points. It leaves code that does not change alone, concentrates on preventing fragility where changes cannot be predicted, and accommodates a kind of change once that kind has become regular. For rules that accumulate, it keeps one or two as simple code and takes the third to fifth conditional as the sign that an abstraction is due. The numbers mark a point at which to reconsider and are not a threshold. Other signs are a class that is changed again and again, classes that keep growing, conditionals used for variability, and awkward connections between rules. It grants that deciding early risks overengineering while deciding late costs more refactoring, and that an over-engineered piece is corrected once its lack of use shows. The second view applies only where you are confident of the need, putting it off would probably cost more, and the expected need justifies the extra complexity. A test offered between the two is to ask what happens if the hook turns out not to be needed: leave it out when the cost of doing without is tolerable, and pay for it when you expect the code to grow. For an extension point you expect to need and have no evidence for yet, the two give different answers, and nothing here separates them.

## Exceptions and language notes

- **Lifecycle hooks.** A hook interface serves when clients have behavior to inject between the phases of a component's lifecycle, and it gives a good deal of flexibility where nobody yet knows the exact uses. The next phase starts only after every required hook has finished. Hooks that are independent of one another may run in parallel, though latency cannot drop below that of the slowest hook.

See also [general and special-purpose code](general-and-special-purpose-code.md) for how general an interface should be, [design patterns and strategies](design-patterns-and-strategies.md) for patterns that add variation, and [stored state and derived values](stored-state-and-derived-values.md) for fields kept for a future need.
