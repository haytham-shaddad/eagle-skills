# Exception types and messages

## The decision

- Checked or unchecked?
- A built-in exception, or a class of your own?
- Which exception fits an invalid argument, and which an invalid state?
- What goes into the message, and what stays out?

## Start here

These hold whichever school you follow.

- **A message that explains what happened.** The message says in detail what went wrong, and that stays necessary however informative the type of the exception is. Detail about the failure need not include the caller's data. The values of input arguments are kept out of any exception message that travels beyond the method, and are logged for developers, by the simplest logging mechanism that is adequate. A service with a single client that you control is the exception.
- **An informative error where the implementation would give a poor one.** Where the code underneath would fail unhelpfully on input that breaks a requirement, as when an empty array leads to a division by zero, the caller gets an informative error instead, one that makes sense from the caller's side. The check can live in an assertion method of its own.
- **A custom exception extends a built-in one.** A custom class extends an exception class that is built in.

## Where schools of thought differ

### Checked or unchecked exceptions

- **Checked for whatever can happen** protects against an exception that nobody deals with. An exception that can occur is either declared to the caller or handled at some point, which is what checked exceptions enforce. Unchecked exceptions are kept for what cannot happen, and a single exception type, named for the impossible, is enough.
- **Checked for what the caller cannot prevent** protects the caller from handling or declaring an error it could have avoided. Breaking a precondition is punished with an unchecked exception. A condition the caller does not directly control, a file that vanishes before it can be opened for example, is reported with a checked exception, and the caller is thereby forced to handle it. A usage error with no recovery, an invalid argument for one, gets an unchecked exception and fails fast.
- **Checked where the callers are unknown** protects the contract callers see at compile time. A public API with callers outside your own code declares the checked exceptions each method can throw, and callers decide at compile time how to handle them.

What decides: the first view applies where the language has checked exceptions. Where an invariant at a call site shows that a declared exception cannot occur there, it catches the exception and throws the impossible one. That is meant for an invariant which is known to hold and which cannot be expressed in the language. Such an invariant may break later, so the throw is no lasting proof, and removing the invariant or encoding it is preferred when feasible. The second view asks one question: can the caller reliably avoid the condition? It adds that unchecked exceptions are simpler to use from APIs built on lambdas. The third view is offered as a set of tradeoffs with no definite answer, and it calls neither choice universal. It applies to an API called by unknown code, teammates' code included. Where you own the caller and the implementation alike, unchecked exceptions are reasonable, and an internal method that is not exposed can do without the declarations. Verbosity alone is not reason enough to hide an exception that is expected, and a language that treats every exception as unchecked cannot enforce the choice. For an invalid argument the first view declares the exception and the second throws an unchecked one. For internal code that meets a condition its caller cannot control, the second view uses a checked exception and the third finds an unchecked one reasonable. Nothing here separates them. A further test, whether recovery is something the caller might want, is set out under [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md).

### Generic exceptions first: advice from one side

Whether an exception from a lower layer, a framework or a library is wrapped in a type of your own is argued under [catching, handling and propagating errors](catching-handling-and-propagating-errors.md). The view that wraps has a further reason for a custom class, which the list below does not hold. The advice here starts from generic exceptions.

- **Tell bad input from a failure found at run time.** The two get different exceptions: a logic exception, or one for an invalid argument, when the input is bad, a runtime exception when the failure could only be detected while running. What separates them is how much can be established by inspecting the arguments supplied. An exception that comes from further down is usually left to propagate to handling at a higher level. Whether the exception for a failure found at run time is checked is the dispute above.
- **A generic exception for a client's mistake.** A client that misuses a method normally gets the generic invalid-argument exception. The method fails at once, and the misuse is fixed. A subclass of your own is rarely needed there, unless a caller has to tell that particular failure apart and handle it. Other advice gives a lookup a not-found exception specific to the domain, as the C# note below says, and treats an error in supplied input as possibly recoverable when the callers are unknown, unless the contract makes the input plainly invalid and easy to check first, as [catching, handling and propagating errors](catching-handling-and-propagating-errors.md) sets out.
- **A custom exception class needs a concrete reason.** Three reasons are named: a caller higher up has to catch one particular failure, a single type is to serve several failure cases, or named constructors would make the exceptions easier to create. Custom runtime exceptions earn their place more often, for recovery or for messages shown to users.

## Exceptions and language notes

- **Converting checked to unchecked.** A caller may convert checked exceptions into unchecked ones on purpose. It then keeps the cause, and does not wrap a runtime exception a second time. The option exists for when handling explicitly again and again is a problem. As a general policy it is usually a poor one, since it hides expected failures and lowers fault tolerance.
- **An exception you do not handle.** One view has a method leave uncaught any exception it does not handle at its own level: the method declares the exception in its signature and the strategy belongs to its callers. This holds for an error that will be handled higher up. Where an error is handled locally, the diagnostic information is kept. Logging happens where the error is handled and not at each rethrow on the way, though in high-frequency, low-latency processing its cost can be significant. Where errors are caught is argued under [catching, handling and propagating errors](catching-handling-and-propagating-errors.md).
- **C#.** An argument error is reported with `ArgumentException`. A lookup may instead throw a not-found exception specific to the domain, and an operation whose contract is a Boolean or a tuple returns that.
- **Java.** `IllegalArgumentException` reports an argument whose value breaks the precondition, with `NullPointerException` by convention for a forbidden null, as [null checks and guard clauses](null-checks-and-guard-clauses.md) describes. `IllegalStateException` reports that the object's current state does not allow the method being called. Where the state clashes with the argument supplied, and not with the operation, `IllegalArgumentException` fits as well and is the one used.
- **Named constructors.** Named constructors are named for the data supplied or for the reason of the failure, and the constructor builds a detailed message from what it is given, subject to the rule on argument values above. Read together, the class name and the constructor name can form a sentence, and one exception type can serve several reasons.
- **Naming and documenting.** How a custom exception is named is disputed under [domain and caller vocabulary](domain-and-caller-vocabulary.md). Documenting the unchecked exceptions that a public method can throw is under [documentation comments and contracts](documentation-comments-and-contracts.md).

See also [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md) for whether to throw at all, [preconditions, contracts and fail fast](preconditions-contracts-and-fail-fast.md) for checking input, and [factories, builders and named constructors](factories-builders-and-named-constructors.md) for named constructors in general.
