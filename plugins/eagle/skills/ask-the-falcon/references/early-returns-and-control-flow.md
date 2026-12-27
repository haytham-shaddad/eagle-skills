# Early returns and control flow

## The decision

- In what order does a method do its work?
- Return early, or nest?
- Does this `else` need to be there?
- Where does exit code that repeats go?
- A loop, a library algorithm or a generator?

## Start here

These hold whichever school you follow.

- **Give a method a regular shape.** It opens with checks on its preconditions, deals with the failure cases it can recognize, does its task, checks the outcome if that is wanted, and returns a result where one is due. Assertions serve for checks that the type system cannot express, and an input type that is validated already can take checks out of the method. Normally only queries return a value.
- **Return once the answer is known.** Validate early and return early. A failure is raised as soon as it is known, with the checks for failure at the top of the method. The exceptional cases go inside `if` blocks, and the happy path stays outside them. An `else` is left out where a return has already ended the flow, and it pays to look for `else` branches that can go. Comparing secrets is an exception and calls for different treatment.
- **Flatten deep nesting.** Deeply nested code is restructured until little nesting is left, by returning early for example. That is usually straightforward when each of the nested branches finishes with a return. When branches have to carry on to later work, the function has taken on too much and may need splitting first, as [function size and extraction](function-size-and-extraction.md) describes.
- **Keep repeated exit code in one place.** Where several exit points of one function repeat the same code, the code moves to a single place: a `goto` label or a local function. Colleagues unused to `goto` can be perplexed by it, and the local function, which C# has from version 7, may be the easier one for them to understand. A `goto` can also do cleanup where `try`/`finally` and `using` do not suit.
- **Look for a library algorithm before writing a loop.** Before a loop over a sequence is written, see whether an algorithm from a library, or several in a pipeline, would do the job, and if so prefer that. Arrays and objects are all that some libraries support. What to write when nothing fits is under [general and special-purpose code](general-and-special-purpose-code.md).
- **Consider a generator for a traversal.** Where the language has `yield`, a generator usually leaves the traversal of a data structure cleaner and more concise. A reduction to a scalar needs no generator, and with a custom iterator protocol the `yield` syntax may be lost. In TypeScript a generator returns an iterable iterator, which serves directly or as the implementation of `Iterable`.

The guide records no dispute between the rules above. Disputes reach in from other topics. Whether a check is a guard that throws or an assertion, whether a method repeats a check that its caller or a validated type has already made, whether a method accepts input it can still make sense of instead of rejecting it, and whether the outcome is checked at all, are argued under [preconditions, contracts and fail fast](preconditions-contracts-and-fail-fast.md). Whether a failure is thrown or returned as a value is argued under [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md), which also has the pipelines of optional and Either results that need no error-checking branches. Whether a method that acts returns anything is argued under [command-query separation](command-query-separation.md). Whether an `if` may have an `else` at all is argued under [conditionals and polymorphism](conditionals-and-polymorphism.md), and [function size and extraction](function-size-and-extraction.md) has the view that makes a leading `if` the only thing in its function. [Duplication and reuse](duplication-and-reuse.md) argues whether a repeat of a line or two is worth extracting.

See also [null checks and guard clauses](null-checks-and-guard-clauses.md) for the checks on null, and [declared types and generics](declared-types-and-generics.md) for loops written against an iterable.
