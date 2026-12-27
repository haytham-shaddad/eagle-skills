# Command-query separation

## The decision

- Should this method change state, return a value, or both?
- May a command return anything?
- Is the separation needed everywhere, or only where a condition is evaluated?
- What about popping a stack, a generated ID, an atomic insert or a web controller?

## Start here

These hold whichever school you follow.

- **Commands and queries.** A query answers a question and a command changes state. Command-query separation (CQS) keeps the two apart, and how strictly to hold it is argued below.
- **A modifier that returns a copy can be read as a query.** On an immutable object a modifier hands back a new object and leaves the receiver untouched. Its name and signature differ from those of a mutating modifier, and calls to it chain safely.
- **A command may call queries.** That is how it gathers the information it needs.

## Where schools of thought differ

### May one method change state and return a value?

- **Strict separation** protects communication. A method is a command, or it is a query, and never the two at once. A command, meaning any method with a side effect, hands back no data: its return type is `void`, or a `Task` with no result when the code is asynchronous. A query, meaning any method that hands back data, has no side effect a caller can observe. Seeing a query, the caller knows that repeating the call is harmless.
- **Separate, with exceptions** protects, in one form, against the complexity that strict separation can bring and, in another, against a separate read. Its remaining forms give no reason. A function performs an action or gives an answer. A query returns a result of a specific type and leaves observable state alone, and a command produces its effects and returns nothing. The rule is one to consider where practical, and it is broken for a case like popping a stack.
- **Separate at conditions** gives no reason. Reading and mutation are kept apart where a condition is evaluated. In what follows an `if` or a `while`, and in the second clause of a `for` header, no variable is assigned, no exception thrown, no I/O performed and nothing mutated, so a reader is not advanced there. Elsewhere one method may mutate and also return a value. Allowing side effects only in void methods is an easy route to strict separation, and this view treats that wider restriction as style.
- **A state change reports back** protects testability. A state-changing method hands back a value too, as feedback: whether anything changed, the new value, or an element that was evicted. A void method is harder to test.

What decides: one form of the first view holds that separation is always possible, even for an insert that must yield the new row's generated ID, though it grants that some cases need practice. The same form counts a change to local state that is invisible to every caller as no side effect, and lets a query be nondeterministic. Another calls it essential and unbreakable that a getter leaves the state of its class alone, and states no such allowance. The first form's own examples have controllers that still write data and answer with an HTTP response, and a logging decorator that wraps a query. The second view names its exceptions. One form breaks the rule for a pop only after weighing the possible outcomes. Concurrency is an exception: allocating a unique sequential ID has to reserve the value it returns, and separation is relaxed where enforcement would add substantial complexity. An atomic insert-if-absent is another: it returns a Boolean that tells the caller whether the database changed, which spares a separate read. A web controller that has to answer is a third, taken up in the notes. The third view applies to conditions only and loosens the classic rule. Where the implementation cannot be split, it puts a cache around the call, which keeps the side effect apart from the return value. It offers its rules as tools, not laws: following them may be wrong on some occasions, and they are not meant to bind production code in every circumstance. The fourth view is moved by testability. One API of its own, aiming at simplicity, has no return values. Where the value a mutation returns shows too little, it adds a separate read-only method as well, and a returned null has to be unambiguous. A related form leaves the return value out when normal completion already tells the caller everything, as with an upvote that is expected to succeed every time and whose caller would do nothing with a result. Another lets an operation that exists to perform an action report success or failure, under [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md). [Descriptive and precise names](descriptive-and-precise-names.md) adds a view that accepts a function doing both, when the side effect cannot be avoided and its name makes both plain. For a method that changes state and has something to tell its caller, the views give different answers, and nothing here separates them.

## Advice from the separating side

This advice comes from the views that separate, and whether to follow it turns on the dispute above.

- **Modifiers of a mutable object are commands.** A modifier that actually changes its receiver gets an imperative name and a `void` return type.
- **Avoid a fluent interface on a mutable object.** When a mutating method returns its receiver, nobody can safely assume that the intermediate stages of a chain are independent and reusable.
- **No command anywhere beneath a query.** The whole call chain of a query stays free of commands. Web responses and concurrency can justify exceptions.
- **Favor queries.** The input and output types of a query hint at what it is for, and a query is easier to reason about. Side effects remain necessary, and they stay near the boundaries.

## Exceptions and language notes

- **Web controllers.** When a controller carries out a command and a response has to come back, it keeps the command part and the query part separate inside itself. When the caller needs the resource just created, the preferred course is to get hold of the identifier before running the command and to query the read model afterwards. The controller still returns an HTTP response.
- **Insert-if-absent.** For deduplication, true means the row went in and false that the identifier was there already, and a predicate asking whether something is a duplicate reverses the result. [Idempotency and retries](idempotency-and-retries.md) covers the atomic operation itself.

See also [side effects and pure functions](side-effects-and-pure-functions.md) for hidden and expected side effects, [return values and outcome types](return-values-and-outcome-types.md), and [async functions and promises](async-functions-and-promises.md).
