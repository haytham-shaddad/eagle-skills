# Null checks and guard clauses

## The decision

- Should this function check its arguments for null?
- Which exception reports a null argument?
- May a function accept null and quietly do nothing?
- Are the checks still needed when the compiler tracks nullability?

## Start here

These hold whichever school you follow.

- **A critical parameter is required.** A parameter is critical when, without it, the function cannot do the thing its name promises. Such a parameter is required, which means non-nullable. The function does not take a null and then do nothing without saying so. Handling the missing input falls to the caller, even at the price of checks in many call sites.
- **Let the compiler find the null where it can.** Where the language allows null in spite of a parameter's declared type, support from the compiler or a static analyzer is the preferred way to check arguments for it.

## Where schools of thought differ

The guide records no dispute between this topic's own rules. Two disputes set out under [preconditions, contracts and fail fast](preconditions-contracts-and-fail-fast.md) reach in: whether a violated precondition is met by a guard that throws, by an assertion or by the runtime's own error, and whether a method checks again what its caller or the compiler has already checked. The advice below comes from one side of each.

### Guards that throw: advice from one side

- **Check at the start.** Arguments are tested for null first thing in the function. It then fails early, where otherwise it might halt later in an undefined state.
- **Name the argument in the exception.** A required argument gets a guard against null that throws an exception naming it, `ArgumentNullException` in C#, so that no bare null reference error occurs further on. What is gained is diagnostic information in the message. That is worth having even if no handler can deal with either exception, as may happen when recovery is impossible because an object that is required is absent.

### Where the compiler already checks: advice from one side

With nullable references enabled, explicit null checks are not needed inside a project that is aware of nullability. They are kept at public boundaries that unaware code can call, a public library for example. Optional values need no check, nor do arguments of a suitable non-nullable value type. The opposite view has every method validate all of its own arguments, whatever its caller has done.

## Exceptions and language notes

- **Java.** By the Java convention, passing null where null is forbidden produces a `NullPointerException`. The check is written out with `Objects.requireNonNull` and given a message, which is what lets the message be specific, though the exception raised automatically can be enough. This applies only where null is illegal. The case for `IllegalArgumentException` is judged the stronger one, and the convention is followed all the same.
- **Passing null at all.** Whether null may be passed as an argument is part of the dispute under [null returns, Null Objects and empty results](null-returns-null-objects-and-empty-results.md), and [null safety and Optional types](null-safety-and-optional-types.md) gives the view in which a null default signifies an omitted argument.

See also [parameters and flags](parameters-and-flags.md) for optional parameters, [constructors and required values](constructors-and-required-values.md) for required constructor arguments, [invariants, validators and aggregates](invariants-validators-and-aggregates.md) for validating input, and [exception types and messages](exception-types-and-messages.md) for which exception to throw.
