# Preconditions, contracts and fail fast

## The decision

- What does this method promise, and what does it require of its caller?
- Which methods check their input, and with what?
- Reject doubtful input, or accept it?
- Is a postcondition worth checking?
- How is user input validated?

## Start here

These hold whichever school you follow.

- **Write the method as a contract.** Say outright what input is acceptable and what the caller can count on in return. A contract has three parts: a precondition, which binds the caller, a postcondition, and a penalty for breaking the precondition. The postcondition describes the value returned and each change of state in any object. It can speak of the arguments, the receiver before and after, global effects and effects on other objects, and it says what happens when a precondition is broken. The caller meets the preconditions before relying on the postconditions. For each input the valid values are made plain, and the conditions are documented together with what invalid input leads to. The response to a violation is chosen for each method, and business validation may ask for more than the method needs in order to run.
- **A precondition holds only what the caller controls.** Something outside the caller's full control, whether a file still exists for instance, cannot be one. No precondition, no penalty. The classic contract assumes sequential execution.
- **Fail fast.** An error is signalled as near to its source as possible, whether or not it is recoverable. A function handed an invalid argument fails on receiving it. What counts as invalid is argued below. A method takes input for exactly as long as it can do something meaningful with it, and rejects the rest the moment the problem is detected. It throws as soon as it cannot do its job correctly, and clients may count its exceptions as part of the object's behavior. An empty result that is valid is no failure.
- **Let the compiler enforce what it can.** Enforcement at compile time is better. Where the compiler cannot enforce a contract, or an assumption the code needs, a run-time check or assertion enforces it and fails fast. The check may fall on input, on setup, on state or, as argued below, on a result. A run-time failure shows only when the bad path actually runs and somebody notices. Numerous checks in one place suggest that the contract itself should be redesigned.
- **Keep only assumptions that pay.** An assumption whose gain is marginal leaves code fragile and risky to reuse, so avoid it. One that is necessary, or that buys a large gain in performance or much simpler code, can be kept. Put it in the layer where it belongs and enforce it where possible.
- **Money and identifiers never round or overflow in silence.** An amount of money that cannot be represented safely is reported as an error, and the normalized amount is checked too. A generator of identifiers stops with an error on overflow and neither saturates nor wraps around, because identifiers have to be unique. How overflow is handled otherwise varies with the scenario.
- **Collect a user's mistakes, throw on a programmer's.** A command DTO is validated before it reaches the service, and its errors are gathered in a list, so that a user can correct all the mistakes in a single submission. A method on the DTO, or a forms or validation library, can do it, and the input is valid when the list is empty. Precondition checks at the top of a constructor or method are for programming mistakes, and they throw on the first violation. Where callers are unknown, that label is argued under [catching, handling and propagating errors](catching-handling-and-propagating-errors.md). Assertion functions can be reused for repeated checks and for gaps in the type system.

## Where schools of thought differ

### Which methods check, and with what

- **Defensive programming** gives no reason beyond treating each method as a black box. A method always validates all of its own arguments, null checks and input-specific checks included, even when the caller ought to have validated them already.
- **Checks at the public boundary, assertions inside** protects production code from callers that break the contract, while letting internal checks be switched off. Preconditions of a public method are checked at run time by plain conditionals, which remain active in production, and a violation throws the penalty exception. Assertions check the rest: postconditions, invariants, and preconditions of methods that are not public.
- **An assertion where nobody could recover** gives no reason beyond the absence of recovery. A violated assumption that no caller could reasonably recover from is met with an assertion.

What decides: the first view places database checks that span entities in the service. The second holds that testing does not replace its checks, and that its split assumes proper encapsulation and classes that are adequately developed and tested. It turns assertions on as needed during development, and safety-critical software can justify leaving them on in operation. It lets a trivial non-null precondition go undocumented and unchecked where the violation raises a null pointer error anyway, though a check written out can make the intent clearer or the message better. The third view notes that release builds normally have their assertions removed. That can save effort, or favor availability, at the price of bugs that go undetected, and assertions left enabled behave much like checks. For data that a user or an external system supplies it turns to explicit error signalling. For a public method whose caller could not recover, and for a private method called with a bad argument, the views give different answers, and nothing here separates them. [Null checks and guard clauses](null-checks-and-guard-clauses.md) gives the guards for null, and the view that drops them where the compiler tracks nullability.

### Postcondition checks

- **Usually omitted** protects against checks that add nothing. A strong return type can enforce validity by itself, and tests can already establish that outcomes are correct.
- **Asserted, and substantial only where justified** protects against paying more for the check than for the work. Postconditions are checked with assertions that can be turned off. A substantial check inside a method is kept for situations that justify its cost, and it reaches the outcome by an independent and simpler route, since repeating the original calculation proves nothing.

What decides: the first view finds postcondition checks useful in legacy code that has implicit casts and lacks assertions. There the result or the state can be inspected before the method exits, a validated object can be returned, or a wrapper method can hold the checks. The second names three situations that justify a substantial check: development, safety-critical software, and routines that are particularly tricky, because verifying can be costlier than the operation verified. Nothing here separates them.

### Tolerate or signal: advice from each side

Whether an error may be defined out of existence is argued under [catching, handling and propagating errors](catching-handling-and-propagating-errors.md).

- **Code that cannot fail.** Preconditions are simplified until clients have fewer corner cases to meet. The method returns an empty list, or does nothing for an invoice that has been paid already, where the alternative was to throw. The input has to have a sensible interpretation. A null list read as empty, and a cancellation ignored for a missing object, are further examples. Tolerance costs the method's author more code, and the choice is called a tradeoff with no right or wrong. On this side a broken precondition leads to an exception when the method, if it went on with invalid data, would have no sound course of action, and handling is meant to be the caller's. A throw halts execution at once, and where that is the intention it is the right decision. Where the method could handle the input safely, tolerating it deserves thought. An optional value that is missing, a name for example, can be turned into an empty string if there is another way to identify the caller.
- **Make a possible failure apparent** protects callers who cannot reasonably know in advance whether an input is valid. A function that owns complicated validation shows them that it can fail, above all where the abstraction exists to spare them those rules.

## Exceptions and language notes

- **Startup configuration.** Configuration read at startup is mapped onto a domain object without validation in the mapping code. A bad value makes the domain constructor throw, the application crashes, and a log entry is left. Recovery is impractical at startup, unlike for a DTO reaching a running service.
- **Floating point.** A method that accepts floating-point input states in its contract how it reacts to NaN and to positive and negative infinity. For an amount of water, say, it is reasonable for the precondition to rule them out, and an ordinary range check can let NaN through.

See also [exception types and messages](exception-types-and-messages.md) and [invariants, validators and aggregates](invariants-validators-and-aggregates.md).
