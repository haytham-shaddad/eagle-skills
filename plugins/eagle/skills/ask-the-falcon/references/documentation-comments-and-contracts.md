# Documentation comments and contracts

## The decision

- Which members get a documentation comment?
- What does the comment say, and what does it leave out?
- How do exceptions, a null return and calls between overridable methods get into the contract?
- Does a private or package-private method get one?

This topic is about comments that state a contract for callers: Javadoc, XML documentation comments and the like. Comments inside the implementation are under [comments and self-documenting code](comments-and-self-documenting-code.md).

## Start here

The guide records no dispute about these rules. How far the second reaches is the dispute below.

- **Let the code state the contract where it can.** Names, parameter types and return types make a contract apparent, and what a caller cannot overlook is preferred to what a caller has to read. Documentation can be missed, misunderstood or left to go obsolete. A caveat that cannot be avoided, awkward behavior forced on the code by a dependency included, is documented clearly, and the code still does not count on engineers reading it. Whether checked exceptions belong on that list is disputed under [exception types and messages](exception-types-and-messages.md).
- **A published API gets documentation comments.** An API published to users who may have no access to the source is documented, and an interface written for a separate team can need comments too. Which of its members get a comment is the dispute below. Functions still have to be small and clear.
- **The comment is for the caller.** It holds what a user of the class or method has to know, and it does not describe the implementation, apart from the calls between overridable methods noted below. Natural language carries the details of the contract that the language cannot express.

## Where schools of thought differ

### Which members get a documentation comment

- **Every public method** protects the client, who should not have to read a method's code in order to use it. The class and each public method get a documentation comment in a standard format that can be browsed, a trivial constructor or getter not excepted. This view is generous with documentation comments and sparing with implementation comments, and holds that good names reduce comments but cannot replace them.
- **Only where the code does not say enough** protects against comments that get in the way or that nobody keeps true. Not every method is documented. A comment goes on a method that holds complex business rules or came out of interesting decisions, and it gives the purpose, the caveats and what happens when a precondition fails, where name and parameters leave that unsaid. A small function is usually better served by a good name and signature than by a comment header.

What decides: one form of the first view means the class and every public method when it speaks of the public API, the part more stable than the implementation. It keeps its comments current and gives private methods none. Another documents a published API even when the implementation looks self-explanatory and whether or not a given comment seems useful. The second view also comes in more than one form. One writes documentation comments only when absolutely necessary and trusts a comment only if the code validates it. It finds long comments on interfaces inside one team often a hindrance more than a help, and grants that certain interfaces need comments even inside the team. Another improves the clarity of the code first, and deletes a comment nobody updates and one that is truly of no use. It accepts that every public method of an open source library with millions of users may be documented, and it also puts a comment where clients will go looking for a behavior that actually lives in a service. For a public method of a class that only its own team calls, a trivial getter above all, and for the plainer members of a library published to a modest audience, the views give different answers, and nothing here separates them.

## What a documentation comment holds

Each item is advice for a comment that is being written. Which members get one is the dispute above.

- **The whole interface.** The deep-modules school lists what the comment on a method gives: the behavior, every argument and the returned value together with their limits, and any side effects, exceptions and preconditions. It writes the comment before the body. It counts documentation that must be long in order to be complete as a red flag, and takes an interface comment that also has to describe the implementation as the sign of a shallow class or method. Whether a side effect belongs in the comment or in the name is argued under [descriptive and precise names](descriptive-and-precise-names.md).
- **Parameters and the return value.** One form of the first view has a public method's comment describe each parameter and the value returned, where the sparing view writes only what name and parameters leave unsaid. The summary sentence stays even when it says the same as the description of the return value: Javadoc shows the first sentence in the summary and the `@return` line in the detailed entry.
- **Unchecked exceptions.** Any unchecked exception that a function can throw is documented, and that is advisable in a language that does not enforce it too. For a public method each one is part of the contract and gets a `@throws` line, called standard practice. That practice does not document an `AssertionError`, which is thrown only on an internal error such as a broken invariant and is no penalty a client can bring on. It adds that a non-null requirement so trivial that breaking it raises the null-pointer exception anyone would expect need not be documented. As a means of making callers aware of a failure they could recover from, documentation is unreliable, and [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md) has the view that makes such a failure explicit.
- **A null return.** Where a method can return null, the return is outside its author's control and null cannot be designed away, the comment says so, and callers know they have to handle it. See [null returns, Null Objects and empty results](null-returns-null-objects-and-empty-results.md).
- **When a handler is called, and surprises.** The interface comment of an event handler tells when it gets called. Code that goes against a reader's expectations, a constructor that starts threads for instance, is documented at its definition and again at its uses.
- **Abstract methods.** Lacking an implementation, an abstract method is contract and nothing else, so its contract is clear and detailed. That matters most in a root interface that many specializations have to fit. Implementations may settle some details, with the response specified for inputs they reject.
- **Self-use in a class designed for inheritance.** Where inheritance is permitted and an overridable method calls another overridable method, the call belongs to the public contract and is documented. Reversing the delegation between two overloads can bypass what a subclass does. A final class or method avoids this exposure, and [overriding, sealing and substitution](overriding-sealing-and-substitution.md) argues when to seal.
- **A class's own terms.** A term that is specific to a class and that clients need is introduced in the class's opening documentation comment: the group, say, for a set of connected containers.
- **Tuned code.** Methods and classes extracted during performance tuning are named and documented with special care when they are extracted. An ordinary name can get better as understanding grows, but whoever extracts tuned code probably understands it better than anyone will later.

## Exceptions and language notes

- **Private and package-private methods.** One form of the first view writes no documentation comment on a private method, and keeps such comments for the public API. Clients never see the method, so a comment there is an implementation comment, and since a private method has few readers who need its details, a comment seldom repays what it costs to write and maintain. Another shows a package-private method with a documentation comment that gives the exact behavior, the parameters and what is returned. It grants that tastes vary: a shorter comment or a link to the public method would also do, the team's sense of what is clearest sets the length, and the public documentation makes no reference to a private field.
- **Exceptions in the signature.** In a language with a `throws` clause, one practice has a public method declare its unchecked exceptions in the signature, where they document its preconditions. It calls this viable in some situations. It is useful for a public API used as a black box and for functional callers that have to know which methods may throw, and the declarations make it easier to wrap the API in a `Try`. They are informational, too many make the code verbose, and on a private method they can be left out.
