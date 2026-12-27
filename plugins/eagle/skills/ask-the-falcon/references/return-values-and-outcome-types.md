# Return values and outcome types

## The decision

- What type should this function return?
- How do I hand back several values?
- When does a result deserve a named type or an enum?
- How far can a caller trust what comes back?

## Start here

These hold whichever school you follow.

- **One predictable type from a query.** A query always has a return value, so `void` is not open to it, and every value it returns is of a single type. A result that is a Boolean in one case and an error string in another, or any such switch between unrelated types, is avoided. Returning a nullable is legitimate at times, and [null returns, Null Objects and empty results](null-returns-null-objects-and-empty-results.md) argues when. A declared result type that holds a value or else an error is argued under [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md).
- **Several values travel as one.** Group them in a tuple or a record in preference to out parameters. A tuple serves for an ad hoc group, and named components are better once the group gets passed around. [Value objects and primitive obsession](value-objects-and-primitive-obsession.md) asks for named fields whenever the group stands for one concept, [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md) argues whether a value may travel beside an error, and [side effects and pure functions](side-effects-and-pure-functions.md) notes the languages and codebases that expect output parameters.
- **Make the return value trustworthy.** The stronger its guarantees, the less defensive code a caller has to write. The guarantees hold for a caller who has met the preconditions, which [preconditions, contracts and fail fast](preconditions-contracts-and-fail-fast.md) covers. One practice under [null returns, Null Objects and empty results](null-returns-null-objects-and-empty-results.md) still tests a result for null even when the callee's contract says it throws.
- **Name a result that a primitive leaves ambiguous.** A named result type makes the returned value intelligible and lets a reader discover the outcomes that are possible. An enum fits outcomes that form a discrete set. Whether failures are among the outcomes a function returns is disputed in the topics named below.

The guide records no dispute between the rules above. The disputes named above reach in from other topics, and the next section belongs to one side of two that do.

## Outcome values: advice from one side

Whether a failure is thrown or returned is argued under [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md), and whether a method that acts returns anything at all under [command-query separation](command-query-separation.md). This advice comes from the view there that returns errors as values for routine failures. When a caller has to tell several expected outcomes apart, the function returns an enum, and the enum lists only those the caller plans to act on. A Boolean that already carries another meaning, or the need for a third state, can justify a result richer than a Boolean. Bugs and unexpected infrastructure failures still raise exceptions.

See also [deep modules and information hiding](deep-modules-and-information-hiding.md) for a return type that belongs to its layer, [type-driven design](type-driven-design.md) for returning the parsed value in place of a validity flag, and [parameters and flags](parameters-and-flags.md) for output arguments and for returning no more than callers need.
