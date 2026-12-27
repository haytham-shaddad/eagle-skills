# Enum values and exhaustive switches

## The decision

- How does code that consumes an enum cope with a value added later?
- Is a `default` branch safe?
- Reject an unknown value, tolerate it or pass it on?

## Start here

These hold whichever school you follow.

- **Handle every known value explicitly.** Code that consumes an enum which may grow names each value it knows, and is arranged so that a value added later and handled nowhere breaks the build or a test. An exhaustive switch is one way. A test can block the change when the enum and its consumer share a codebase and enough checks.
- **Beware the default branch.** A `default` that quietly gives behavior to values of the future is avoided. Even a default that looks conservative can be wrong.
- **Fail after the switch where a default would hide a warning.** In a language that warns about a switch that is not exhaustive, C++ for one, a `default` branch would silence the warning. The failure for an unhandled value is therefore placed after the exhaustive switch. Whether an unknown value should fail at all is the dispute below.
- **A fixed set may reject.** Where the set is genuinely fixed, the four suits of traditional card games for example, rejecting an unknown value with an exception is reasonable. Some enums only feel fixed: the US states may need a new value one day. So ask whether extending the set would force a rewrite.

Two disputes reach in: whether `switch` is used at all, argued under [conditionals and polymorphism](conditionals-and-polymorphism.md), and whether a default of any kind is supplied, argued under [parameters and flags](parameters-and-flags.md).

## Where schools of thought differ

### An unknown value of an enum that can grow

- **Fail fast** protects against a new value getting behavior that nobody chose for it. A value that arrives from another system and is not handled fails at run time, and that failure stays useful wherever a newer value can arrive.
- **Tolerant reader** protects the value for later code that does understand it. Code that requires exhaustive handling is updated before it meets a new value. Other code may ignore a value it does not understand, as long as it preserves that value.

What decides: the first view makes failure the default and names one exception to consider. An enum owned by another project, released on that project's schedule, may gain values without warning, and where failing at once would break the consumer, more permissive handling may be necessary. The view under [parameters and flags](parameters-and-flags.md) that supplies no default case states no such exception. The second view depends on the value surviving. Binary protobuf keeps the numeric value of an enum value it does not know, while [API evolution and compatibility](api-evolution-and-compatibility.md) warns that conversion to JSON and hand-written transformations can lose what older code does not understand. Whether doubtful input is tolerated at all is argued under [preconditions, contracts and fail fast](preconditions-contracts-and-fail-fast.md). For code that reads a value it does not know but does not need every value handled, the views give different answers, and nothing here separates them.
