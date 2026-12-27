# Testability and coupling

## The decision

- This code is hard to test: change the test or the design?
- How should code reach the clock, the filesystem or a random source?
- May code rely on the system locale, culture or time zone?
- How many dependencies are too many?

## Start here

These hold whichever school you follow.

- **A test that is hard to write points at the design.** Difficulty in writing tests means the design is poor. When a test needs delicate setup, a lot of duplication or a complicated supporting structure of its own, proper architecture is missing from the code being tested, and the production code is what gets refactored, not the test. The signal can hold even where the code is more complicated than its test. Tests that are unreliable because of what a production function depends on, a function whose result varies with the moment it runs for example, are evidence of the same kind. How far a design should bend for the sake of a test is disputed where the fix would expose an implementation detail or widen access: see [dependency injection and constructors](dependency-injection-and-constructors.md) and [visibility and access modifiers](visibility-and-access-modifiers.md).
- **Let callers supply inputs and check results.** Design an API so that its callers pass inputs in directly and can verify each behavior they expect. Input drawn from a file, a database, a network connection or a GUI is harder to control, because a test then has to simulate the far end. How code should reach the clock and other external resources is the dispute below.
- **Make what cannot be tested humble.** Where a subsystem that is hard to automate is the source of the difficulty, turn the object into a Humble Object: drain out of it the branching logic, along with any other behavior that tends to cause defects. A null guard may stay. A cyclomatic complexity of one can still hide a mistake, two arguments swapped for instance.
- **Keep classes loosely coupled.** Classes that are loosely coupled can be run and changed independently of each other. Above all, avoid a direct call at the wrong architectural level, one repository calling another for example. Some coupling between adjacent layers remains.
- **Keep dependencies few.** A class has a small number of dependencies, knows little about each, and prefers stable ones. Delegation can justify more of them for the sake of small classes, and an indirect dependency that is well encapsulated is less of a worry than a direct one. Fewer than seven in one piece of code is a guide that stands in for what short-term memory can hold, and no exact limit. Dependencies that are used together can be grouped in a wrapper class offering a single operation that carries out their combined work, and above all if the group can be given a meaningful name from the domain. That helps when changing an existing interface would be costly. The wrapper has to encapsulate its dependencies well, and it adds a class that has to be managed.

## Where schools of thought differ

### Explicit resources, or system defaults

Whether code may fall back on a default is argued under [parameters and flags](parameters-and-flags.md). The advice below comes from the explicit-over-implicit side of that dispute, together with the exceptions it grants. The other side has a module work a value out, or supply a default, for the common use.

- **Make external resources explicit.** No component constructs for itself its access to the clock, the filesystem, a random device or another external resource. Access comes from outside as a service dependency, at whatever level suits. A method argument is valid too and leaves lifecycle management to the caller, though [dependency injection and constructors](dependency-injection-and-constructors.md) prefers a field for a dependency the object keeps. If the caller can simply provide the information, the current time for example, an argument replaces the dependency. For a calculation that depends on the date, a function supplied by the caller does the same job. Prefer an abstraction that already exists and fits. This is most valuable for hidden state and behavior that depends on time, where it allows precise tests at the boundaries, and no framework is required for it. For dependencies that are hard to test, a testing framework is sometimes a help.
- **No implicit locale or culture.** Date and time operations do not depend implicitly on the locale or culture of the system. Name the calendar whenever the system locale determines the default. A fixed Gregorian default, where it is the only calendar supported, is usually clearer left implicit. The matching rule for time zones is under [parameters and flags](parameters-and-flags.md).
- **Code that will not be tested.** Implicit system defaults, the system clock among them, are acceptable in code you have no need to test: a desktop application, for instance, meant for the same culture and zone as the system it runs on.
- **A default clock in production.** A class that takes a date supplier for the sake of its tests may keep its normal constructor, which uses the default supplier based on the system date, and add a second constructor that only tests need. The view that requires every constructor argument of a service, set out under [dependency injection and constructors](dependency-injection-and-constructors.md), keeps the supplier argument required and hands the default to the caller to pass. For a service's clock the two differ, and nothing here separates them. The rule that keeps an injecting constructor compulsory is under [constructors and required values](constructors-and-required-values.md).

See also [dependency injection and constructors](dependency-injection-and-constructors.md) for how dependencies arrive, [visibility and access modifiers](visibility-and-access-modifiers.md) for widening access for a test, [dates, times and durations](dates-times-and-durations.md) for time zones, [class size and Extract Class](class-size-and-extract-class.md) for extracting a class in order to test it, and [side effects and pure functions](side-effects-and-pure-functions.md) for purity.
