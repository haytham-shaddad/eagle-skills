# Magic numbers and named constants

## The decision

- Should this literal value get a name?
- A constant, an enum value, a local variable or a function?
- Does a unit belong in the name?

## Start here

The guide records no dispute between these rules. Where advice from another topic limits a bullet, the bullet names it.

- **Name a hard-coded value.** A magic number becomes a named constant, an enum value or a local variable: a status from an HTTP status enum, say, where a bare number stood. The rule is stated with two reaches: for every constant and every literal, and for a value whose meaning is not obvious, a conversion coefficient, a tunable parameter or a template for instance. With a name the value shows its intent and its meaning is documented, and there is one place to set it and to change it, which helps most with a value that occurs more than once or is likely to change. A constant private to the class or a variable local to the method, final in one form of the rule, is enough, and so is a function that returns the value. A value that other engineers may need has a wider home, under [duplication and reuse](duplication-and-reuse.md). When a numeric condition repeats, a named predicate gives it its context.
- **Prefer an enum for discrete values.** Constants gathered in a class beat literals, and for values that form a discrete set, distinct enums protect further. Where an API needs the integer, the enum is cast. That costs extra code, which clarity is held to justify. [Value objects and primitive obsession](value-objects-and-primitive-obsession.md) has two limits: an industry-standard string, and constants that stand in for an enum during rapid experiments.
- **Put the unit in the name of a bare duration.** A duration left as a plain integer constant carries its unit in its name, an expiration in minutes for example. That is the minimum precaution and second best: a time-span type is preferred, since callers then need not know the unit. See [dates, times and durations](dates-times-and-durations.md).

See also [value objects and primitive obsession](value-objects-and-primitive-obsession.md) for giving a value a type of its own, and [naming conventions and affixes](naming-conventions-and-affixes.md) for how a constant's name is written.
