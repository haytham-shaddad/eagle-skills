# Parameters and flags

## The decision

- How many parameters are too many?
- Should these values become one object?
- Should this Boolean or mode parameter stay?
- Should this parameter have a default?
- The whole object, or only the values the function uses?
- Should context, such as the current user, be an argument?

## Start here

These hold whichever school you follow.

- **Treat the count as a symptom.** Each parameter is one more thing the caller supplies and the reader holds. No number is a law: one comfort limit is three, and one automated gate rejects more than five or six. A list that is long, or grows with each feature, often points to a missing abstraction. Count locals and fields too: about seven variables in one method is a guide, however few are parameters. That count does not apply to an interface or abstract method.
- **Values that mean nothing apart become one type.** A point's x and y, or an amount and its currency, get a type with a domain name. Move the behavior that uses them into it.
- **Never trade parameters for a string-keyed map.** It moves the compiler's knowledge of names and types to run time.
- **Make each argument readable at the call site.** `DrawBox(10, 20, 40, 80)` hides which number is which. Use named arguments where the language has them, or a type that says what the value is. Without either, a comment label beside each argument is the last resort: a stale label misleads, but a builder or setters would let a required value go missing.
- **Require what the function cannot work without.** Accepting a missing argument and then quietly doing nothing hides the caller's bug.
- **Return results.** Use a return value, or one function per result, in place of an output argument.

Established patterns:

- An operation that can run long enough to be cancelled takes a cancellation token, which may be optional. A quick single-record operation needs none.
- When a costly value might never be used, accept a function that produces it on demand, unless the language is lazy.
- An update takes the fields to change with their values (patch semantics) and leaves the other fields alone.

## Where schools of thought differ

### Boolean and mode parameters

A parameter that selects behavior, as in `Send(notification, bool retryOnFailure)`, draws three answers.

- The **small-functions school** protects single-purpose functions, and reads the flag as proof that this one has two purposes. It writes one function per behavior, named for what the caller means, and shares the common code privately. It treats an enum or mode parameter that picks the operation the same way. Each added flag doubles the combinations, many of which no caller wants, so for several flags it composes small functions.
- **Type-driven design** protects the reader at the call site. It keeps the function and replaces the Boolean with an enum or small type that names the alternatives, such as a retry policy. Where the Boolean is a hidden type code, the enum is a step toward one class per alternative.
- The **deep-modules school** protects a small interface. It distrusts a method built for a single use and prefers one general method to several special ones, provided the signature stays simple.

What decides: the split applies when the flag alters what the function does. The named type applies when a primitive argument says little about its meaning. For a flag that does both, the conditions overlap and nothing here separates them. A Boolean that is plain data can stay, and so can a setter such as `SetEnabled(bool)`.

### When to group parameters into an object

- **Introduce Parameter Object** protects the signature. It groups values, or moves them to fields of the class, once a list passes about three or too many arguments, locals and fields interact. Settings that are always used together become one configuration object, and values that always occur together qualify even when each can be used alone.
- **The data clumps test** protects the new type's cohesion. It groups only values that no realistic caller wants apart, and warns against bundling several concepts into one class.
- A third view protects the design from a disguise. It rejects an object made only to shorten a signature, because such an object hides the smell and rarely matches the real structure. It finds the truly coupled parameters by moving behavior into classes (Move Method), and restores plain parameters when a grouping has no meaning of its own.

What decides: a group that no caller wants apart and that behavior belongs with passes every test here. Values that occur together but are sometimes wanted apart fail the second test, and a group formed only to reduce the count passes the first alone. Nothing here separates the views in those cases. Similar values in two signatures can be a coincidence or a sign of a wrong dependency, so check that the link is real.

### The whole object or its parts

- **Narrow parameters** protect the function from knowing more than it uses (stamp coupling). When it reads a couple of values, hand over those values, not the object that holds them. A test that builds a large object to supply one value is the warning sign. A complex calculation takes exactly its inputs: a thin public method gathers them and delegates, and the calculation stays non-public, visible only as far as its tests need. The same applies to what it returns.
- **Preserve Whole Object** protects a short signature. It passes the existing domain object, a message for example, in place of the separate values it holds.

What decides: the narrow view sets its own limit. When the function reads most of the object, it also passes the object, because a long list of the parts costs more. For a function that reads a few values of an object its caller already holds, the two views differ and nothing here separates them. Moving to the object changes every caller. Where there are too many to change, keep the signature and group the dependencies behind a new class instead.

### Defaults

- The **deep-modules school** protects the common call. It gives defaults for the common use, treats an argument that most callers don't need as a design mistake, and lets a function that can proceed without the caller's value do so.
- The **explicit-over-implicit** view protects against silent assumptions. It wants the compiler to ask whoever adds a new case, so it avoids default arguments, a default branch, and a default implementation in a base class.

What decides: a default fits when it suits the intended uses and no higher layer needs to tell a chosen value from a default one, such as an optional transformation that defaults to the identity function. An explicit argument fits when the default would let a new or changed case inherit a wrong assumption, or would come from the environment, such as the system time zone. An explicit zone also makes the function testable. When a default suits today's callers but would let a new case inherit a wrong assumption, both conditions hold and nothing here separates them. A library default that covers the only case you have can stay implicit.

### Passing context or holding it

- The **deep-modules school** protects the methods in between. It objects to pass-through variables, which travel through methods that never read them, and keeps shared context in one immutable object handed to constructors. It rates a global variable as worse.
- **Stateless services** protect reuse. They take the current user, tenant, language, request and time as method arguments, so that one service instance can serve many different jobs in a row.

What decides: the stateless view applies the reuse test. Could one instance serve a second job with a different user or time? Then that value is an argument, even where the runtime discards objects after each request. The deep-modules objection applies when a value crosses methods that never read it. When a per-job value crosses many such methods, both apply and nothing here separates them.

## Exceptions and language notes

- **Named arguments**, where the language has them, make a longer list tolerable. In TypeScript and JavaScript, object destructuring serves the same purpose. Don't fake them with an unfamiliar trick or rely on editor hints.
- **C# optional parameters** come last, and an override keeps them. When an overload without the optional parameter exists, a call that omits the argument binds to that overload.
- **Patch semantics** are critical when the server controls the API version, except in the simplest cases. They are optional only when clients pin the version and preserve unknown fields themselves. Don't count on unknown fields surviving a round trip through another object model.
- **A library signature that grows with every release** is a reason to consider an options type.

See also [function size and extraction](function-size-and-extraction.md).
