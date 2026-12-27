# Null returns, Null Objects and empty results

## The decision

- This function has nothing to return: null, an Optional, an exception, an empty result or a Null Object?
- May null stand for "not found" here?
- Is an empty collection or an empty string an honest answer?
- Who chooses the default when a value is absent: this function or its caller?

## Start here

These hold whichever school you follow.

- **Design special cases away.** Shape the ordinary case to cover the edge conditions as well. An empty selection in place of "no selection" is one example, and the next rule gives the test for when an empty value may stand in. An array field that starts as an empty array, and not as null, is another: the first operation then takes the same path as every later one. The empty array has to be a correct picture of the initial state. Creating the array lazily, with null until then, saves space and pays for it in special cases, which is judged a needless complication.
- **An empty collection where empty is the truth.** When having no entries means the same, usefully, as an empty collection, return the empty collection. That holds when it is unlikely that any caller cares whether the collection was never set, does not apply or was emptied on purpose, and it is the answer for a search with no matches. The empty result has to make sense for the operation. The side that does not mask failures adds that it must not stand in for one, as the advice on failures below explains.
- **No magic values.** A function does not return minus one, the largest integer or a similar value as a signal for a missing value or for an error. What takes its place is the dispute below, and the second view there prefers a safe null, an optional or an error signal. Legacy code, and code that has to be optimized with care, may have no practical alternative. Magic values also arise by accident on unusual inputs, an empty collection among them, so watch for them.
- **One meaning for a null.** Do not load a null return with several meanings that callers have to tell apart. A single obvious meaning may need little explanation. If callers need to know why something failed, give them error information. A collection that can hold null needs a separate way to detect that it is empty, or a rule that keeps null elements out. Where a reader retrieves and advances in separate operations, it gets a third that says whether input remains, in place of a null that signals the end.
- **A missing identifier is not an empty string.** A string that carries meaning, above all an identifier that stands for a relationship, is represented as explicitly absent when absence affects the logic, since an empty string can suggest that a valid identifier exists. Free-form text is treated in the notes.
- **Tame a null that comes from outside.** A null returned by a library you do not control is dealt with, where possible, by wrapping the call and transforming the result. A wrapper can likewise strengthen an existing result that is unreliable.

## Where schools of thought differ

### Never return null, or return an absence the caller can see

- **No null returns** protects callers from a check they did not expect to need. Returning null makes every client check for it, and callers seldom expect it. Methods do not return null, and null is not passed in production code unless there is no other choice. In its place comes a result of the declared type that is of some use, an object that stands for nothing, a Null Object of your own in place of the language's built-in null, or an exception.
- **A visible absence** protects callers from mistaking a substitute for a real answer. Where a value cannot be obtained or worked out, and its callers have to know that it may be missing, return a safe null or an empty optional. Avoid handing back a made-up object or an implementation that does nothing if callers could take it for a real result, and do not return a Null Object in order to conceal an error. A lookup that failed has to stay distinguishable from a lookup that succeeded and found nothing.

What decides: the first view gives each replacement a condition. A Null Object suits a client that has no need to care whether the operation succeeded. An exception suits a lookup that cannot produce the object the client expects to exist. One form on this side accepts null where clients handle it, another finds that a return type declared nullable makes null less of a surprise, and a third grants that design effort is needed to avoid null, and that it may not be possible for a result outside your control. The second view applies where the result need not carry the reason for the absence. It asks you to explain what null stands for if that is unclear, holds that the protection usually justifies the extra check, and turns to another way of signalling an error, a result type for one, when callers need the reason. It prefers the safe null or optional if any caller might be surprised by a substitute, noting that a dedicated null implementation allows an instance check while doing little to show that one is needed. It accepts a harmless empty result where the distinction does not matter. For a lookup that may find nothing, in a language that can mark the return type as nullable, the views give different answers, and nothing here separates them.

### A failure is not an absence: advice from one side

Whether a failure may be masked, by a Null Object or a default, is argued under [catching, handling and propagating errors](catching-handling-and-propagating-errors.md). This is the side that does not mask. Where execution fails, the method throws, or returns an object that describes the problem. It does not return null. This is meant for a genuine problem in execution, and the first question is whether the contract can be designed so that the failure cannot arise.

### Who supplies the default: advice from one side

Whether a module should work a value out or leave the choice to its caller is argued under [parameters and flags](parameters-and-flags.md). The advice below comes from the side that leaves the choice to the caller.

- **Return the absence from low-level code.** Reusable low-level code returns the absence, and the decision about a default is made higher up. That fits when callers might each want a default of their own, or might need to know whether a value was supplied explicitly. A higher layer that is tied to one use can make the choice and keep it behind its own API.
- **A default the caller passes in.** Consider a parameter through which the caller supplies the value to return by default. It fits where the fallback is the caller's to choose and null handling would mean boilerplate, most of all in a language with no null coalescing operator.

## Exceptions and language notes

- **A callee's error contract.** One practice does not rely on a called method to throw as documented. It also tests the result for null, against the day the method returns null in place of throwing. This is stated for a single check inside one service method.
- **Free-form text.** For free-form text that is absent, one view returns the empty string, where the string is only a run of characters with no meaning to the code, an optional comment for example, and empty and absent are interchangeable. Another signifies every optional value by null, through a nullable type, and not by an empty string, as [null safety and Optional types](null-safety-and-optional-types.md) sets out.
- **A null that means something.** One method, the add operation of a bounded set, returns the element it evicted and null when it evicted nothing. For that reason it refuses null arguments, and its return value then cannot be read two ways. This is stated for that one method, by a view that lets null carry a meaning.
- **Legacy code.** In legacy code, keeping clear of unsafe nulls is still a reason to return an empty collection.
- **Naming and documenting.** Where a null return cannot be designed away, it is documented, and a lookup's name can say whether a result is promised. See [documentation comments and contracts](documentation-comments-and-contracts.md) and [method names, getters and commands](method-names-getters-and-commands.md).

See also [null safety and Optional types](null-safety-and-optional-types.md) for showing absence in a type, [null checks and guard clauses](null-checks-and-guard-clauses.md) for null arguments, [dependency injection and constructors](dependency-injection-and-constructors.md) for a Null Object as an optional service, [constructors and required values](constructors-and-required-values.md) for a collection property that starts empty, [third-party code and wrappers](third-party-code-and-wrappers.md) for wrapping a library, and [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md) for reporting a failure.
