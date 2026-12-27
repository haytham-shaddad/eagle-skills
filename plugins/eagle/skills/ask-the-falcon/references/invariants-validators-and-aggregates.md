# Invariants, validators and aggregates

## The decision

- Who keeps this object valid?
- Where does a check go when the object cannot make it alone?
- Should a validation rule get a class of its own?
- What belongs in one aggregate, and who may touch its parts?
- How is an invariant enforced: by types, by tests or by documentation?

## Start here

These hold whichever school you follow.

- **The object answers for its own validity.** Encapsulation, properly understood, is a promise: this object will not be found in an invalid state. Keeping the promise falls to the object, never to the code that calls it, and wrapping fields in getters and setters does nothing toward it. The data's own class guards consistency continuously, concurrent operations included where they could break it, and clients are spared the effort.
- **The constructor establishes, public methods preserve.** Class invariants are set up by the constructor and left intact by each public method. Private methods carry no such duty. They exist to support a public method, so they may be entered or left with the object in an intermediate state, as long as the invariants hold again when the public method returns.
- **State an invariant precisely.** A good class invariant picks out exactly the states reachable through legal operations. It talks about the present state alone. A before-and-after comparison across a call is the business of a postcondition.
- **Every modifier validates.** Mutable or immutable, an object's modifier checks what it is given and keeps the invariants. Where rebuilding the object through the constructor lets the modifier reuse the constructor's checks, prefer that. If the modifier clones, it must apply those constraints on its own.
- **Refuse forbidden transitions.** No method lets through a state change that is not allowed. A logic exception or a custom one can report the attempt. A repeated request is a special case: think about whether it merits an exception at all, since a harmless duplicate can usually be ignored.
- **A collection owns its own rule.** If a list of recipients must never hold the same address twice, build that into the collection object. Otherwise the service has to remember what it was given before, or have the collection remove duplicates on request. In an immutable collection, adding a value that is already there can simply return it unchanged.
- **Prefer no invariant to an enforced one.** Getting rid of the invariant is the first choice. Next best, when removal is not feasible, which is a lower bar than impossible, is to have the compiler hold it, using types and fields declared read-only. An automated test comes third, and documentation last. Short-lived code, a throwaway prototype for example, may settle for a lower rung. How much a compiler can guarantee varies with the language and with the property expressed.
- **A check the entity cannot make moves to a service, with its operation.** Some consistency checks need information from outside, the database for instance, or exceed what the entity can reasonably handle in complexity, or would drag in dependencies it should not have. Then the whole operation, checks included, belongs in a service class. Whatever the entity is able to check alone it goes on checking, and an aggregate root stays in control of its invariants.
- **That service is then the only way in.** A client must not be able to skip it and call the entity's method. That can be enforced with visibility modifiers, with modules, or with static analysis. Add a comment that points to the service, placed where a developer would go looking for the behavior.
- **Model aggregates explicitly.** Objects that share invariants form an aggregate, and its root answers for the consistency of the whole cluster. Putting objects in a collection does not make them one. A member tied in by no real invariant, or by one that could be dropped, may not belong.
- **Go through the root.** The root is the only part of an aggregate that clients reference, and it mediates every change to the objects inside. A framework's constraints, performance, or boilerplate may tempt you to make an exception. Revisit the design and its invariants before you do. Going around the root comes last, and only if what it buys is worth more than the consistency and maintainability it costs.
- **Split an aggregate that nothing holds together.** Without an essential invariant that keeps the objects together, divide the aggregate, having first asked whether an unnecessary invariant can go. A sign that this is due: you want direct access to a child for performance. Should an invariant survive, two aggregates linked by domain events remain possible, provided temporary inconsistency is acceptable.

## Where schools of thought differ

The guide records no dispute between the rules above. One dispute from [class size and Extract Class](class-size-and-extract-class.md) reaches into this topic: how readily a rule should become a class of its own.

On the side that favors separate classes, complex business validation gets validator classes apart from the entity, and simple rules may sit in the service. Business validation is a different thing from a basic precondition, and from a check the entity can do itself. Before carrying out the operation, the service runs the validators, and it alone knows their order. Validators need external dependencies, which is why an entity never calls one. Most rules serve one feature or one service, so make a rule reusable and composable once you are certain that other use cases need it, and not before. For flexible combinations there is the Specification pattern. Validation classes are easy to overdesign.

The other side keeps a check in the existing class for as long as a private method will do.

See also [constructors and required values](constructors-and-required-values.md) for validity at creation, [type-driven design](type-driven-design.md) for invariants the compiler can hold, and [encapsulation and accessors](encapsulation-and-accessors.md) for what an object exposes.
