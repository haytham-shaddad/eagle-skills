# Encapsulation and accessors

## The decision

- Getter and setter, or a method that does the work?
- When is a query on an object legitimate?
- Should this attribute have a setter?
- Public field or property on a data model?
- Property or method?

## Start here

These hold whichever school you follow. They concern classes with behavior. A data structure such as a DTO shows its data by nature, and the second difference below is about it.

- **Encapsulation means the object keeps itself valid.** The operations an object offers are exactly those that leave its invariants intact, so a missing operation is a message to the caller: this is not something to do. Putting a field behind a getter and a setter does not achieve that.
- **State changes happen inside the owner.** Code that alters an object's state belongs to that object. When another object needs to change a value that has constraints, it calls the owner, and the owner applies its own rules and throws if the change would break one. Nobody reaches for the field.
- **Wrap each state check in a method.** Even a trivial check gets a method of its own, such as `hasAvailableSpots()`, and clients stop depending on how the state is stored. If the only purpose of the check is to guard a call, let the called operation do the checking.
- **Don't walk from object to object.** The Law of Demeter is broken by a call chain that steps through one object to get at the next. Data structures are outside the law, since exposing structure is what they are for.
- **Let clients learn of changes through events.** A mutable entity can keep a log of domain events and make the log available. Clients then find out what changed without the entity having to expose all its state for that purpose, and commands need not return the new state. Each event is a small value object. Record one when the entity is created and when a change matters. An operation that was allowed but changed nothing can go unrecorded, and dispatch can wait.
- **Keep the follow-up with the prerequisite.** Suppose one operation only makes sense after another has established some fact. Prefer to place the second operation on the class that established the fact, so the fact can stay private. The alternative, a public read-only field read by a function elsewhere, encapsulates less. A function elsewhere whose typed parameter demands the proof object comes close to the same guarantees.

## Where schools of thought differ

### Getters and setters on a class with behavior

- **No accessors** protects invariants from becoming global: a returned field is something code anywhere can depend on. A class has no method and no property whose job is to hand back a field or to assign one. Boolean fields are the single exception. What counts is what the member does, whatever it is called, so a method that converts the representation, or does some other work, falls outside the ban. Mutation is the danger with mutable objects, yet the ban extends to immutable fields, because keeping fields private drives computation toward the class that owns the data. Its proponents present it as a tool and not a law, one that production code will sometimes be right to break.
- **Tell, don't ask** protects an object's decisions from leaking into its clients. Give the object the instruction and leave it to judge whether the action may proceed; do not fetch its state and judge for it. A getter or setter reveals a variable just as a public field would, so use as few as you can, and hand the object whatever calculation or decision its clients were making with the data. A client that reads an object in order to pick the next command is a hint: think about moving the choice into that object, if the object can then keep the knowledge private. Decide accessors one attribute at a time and offer only those that clients need. Some fields never leave, and for others a richer query is the better offer. A setter fits a mostly descriptive attribute, a name or a description say, and it may still do a basic check such as rejecting null. Where a change carries consistency rules or other logic, the maximum attendance of an event for example, write a real method, on the class or on a service. Treat that as a rule of thumb and make each setter a conscious choice. Watch how clients really use a modifier: if they keep computing something before they set a value, the computation belongs in the object, as `toTheLeft(steps)` replaces a setter for the coordinate, and if there is nothing to add, the modifier at least carries a domain name. Queries that are needed remain, because doing without any is impractical, and a command is free to query for what it needs.
- **Queries are part of the interface** protects collaboration and the ability to observe an object. Supplying information is one of the ways objects cooperate. On this view tell, don't ask is no rule, and the worry is that it makes people delete getters. Whatever influences how a class behaves from outside should be readable through methods that change nothing, including facts a client could work out indirectly, because what a mutating method returns may not be enough to see the resulting state. Testability is the motive. The representation itself stays hidden.

What decides: the first view asks whether the member hands back or assigns a field that is not Boolean. The second asks whether the client reads the state merely so that it can choose what to do to that very object. Queries that answer some other need for information survive, and so does a getter that certain clients require. The third sets no limit except that the representation stays hidden. For a getter that returns a field to a client with a real need for the information, the first view says no and the other two say yes, and nothing here separates them.

### Public fields or accessors on a data model

- **Encapsulate Field** protects the class's say over who reads and who changes each value. Public fields of a model are replaced by getters and setters or by an auto-property, and read access can then differ from write access.
- **Public fields on a data structure** protects against accessors that add nothing, which is the usual case for a type whose purpose is to show its structure. A DTO may expose every property, and the case against JavaBean-style accessors does not target it.

What decides: the first view puts every public field of a model behind accessors and names no exception. The second asks whether the type is a data structure with no behavior. For such a type the two give opposite advice, and nothing here separates them.

## Exceptions and language notes

- **Frameworks.** Some frameworks insist on a getter and a setter per field. Either map through separate classes, or supply the accessors and live with weaker protection, in a legacy system above all.
- **C# properties.** Where a property is the right choice, an auto-property is preferable to two accessor methods as long as the access control comes out the same. Switch to a backing field with explicit accessor bodies once custom logic is involved. For a value that outside code may only read, make the getter public and the setter private, or protected if subclasses also write it. If the value is assigned during construction and never again, the property can be init-only, getter-only or read-only.
- **Property or method.** The .NET guidelines make a member a property if it needs no input, does something simple, has no preconditions and never throws, though a parameterless method remains possible. Because a property looks like reading a field, it must not hide heavy computation. Loading the data a single time works only for data that seldom changes in an application that can be restarted. Caching is the other route. A member that returns a new value every time it is called, the current instant for example, should be a method. That last point comes from a single library's choice for a single member and was given no general justification.

See also [visibility and access modifiers](visibility-and-access-modifiers.md) for what to make private, [representation exposure and collections](representation-exposure-and-collections.md) for returning collections, and [data structures and objects](data-structures-and-objects.md) for DTOs.
