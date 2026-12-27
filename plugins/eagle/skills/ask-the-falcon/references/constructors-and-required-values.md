# Constructors and required values

## The decision

- What must a constructor demand from its caller?
- Should the constructor validate, and what happens to bad input?
- Constructor argument, default value or object initializer?
- How much work may a constructor do?

## Start here

These hold whichever school you follow.

- **An instance is valid from the moment it exists.** No entity or value object can be built in an invalid initial state. Whatever the compiler cannot check through the underlying types is enforced at creation, and that includes rules across fields, such as the day, month and year of a calendar date. Leave no second route to an instance, apart from the guarded constructor for mocking noted below. The check then runs once and an invalid instance cannot exist. Afterwards, protect the value by making it read-only, or private with a getter.
- **Demand what consistent behavior needs.** An entity or a value object takes, at construction, the minimum data its domain invariants call for. It never exists half-built, waiting for setter calls. A DTO, by contrast, may be filled in stages. A value the object needs, which a caller could otherwise leave out, is better made a constructor argument, and it is perhaps better still to delete the parameterless constructor, so the constructor that takes the injected dependency is the only way in.
- **Demand no more than current behavior uses.** Only the data and dependencies that existing behavior needs are required. An event whose consumers are not yet known can begin with an empty constructor and gain data as listeners turn out to need it.
- **Drop an argument the object can work out.** When one value follows from the others, the way a total follows from two positive amounts, compute it inside. The invariant then holds by construction, and the combined check disappears.
- **Check arguments before assigning them.** Arguments that a business rule ties together are checked together. Where you can, put each single check directly above the assignment it guards, and let independent assignments work in whatever order they come. A service's constructor checks whatever lies beyond the type system's reach, down to the keys and elements of a collection, with assertions or typed helper methods if you like. An unusual value, an empty routing table say, is fine when the service still behaves correctly with it.
- **Keep heavy work and side effects out.** A constructor initializes the members and stops. Validation that is simple may stay. By one rule of thumb, complex construction or validation moves to a factory, and when a factory is warranted is disputed under factories, builders and named constructors. A constructor free of side effects counts as a query. A service's constructor only validates and assigns, and its assignments work in any order. Work that can wait goes into a method. If a setup failure has to show up earlier, use a factory or the application's startup, and say what the caller must then do.
- **Fixed starting data is not an argument.** A hardcoded initial value belongs in the property's declaration or in a constant. An initial value that the client must supply, because it varies from instance to instance, is a constructor argument.
- **Assign real defaults at construction, and only real ones.** A non-nullable property that has a meaningful default receives it during construction, which makes the class's behavior and intent visible. A collection property that the object needs from the start starts as an empty collection, assigned in the constructor, because a reference type would otherwise be null. Callers are not asked to pass it.
- **Mark what must exist.** A value that has to be present is a required read-only field. Where the compiler enforces definite assignment, assign it in the declaration or before the constructor ends. Applied to an existing collection, the wrapping may change how that collection gets built.
- **Keep construction in the object's hands.** Avoid mass assignment, a filler that copies an arbitrary map or array straight into the properties. A DTO may have one, since its data is exposed anyway.

## Where schools of thought differ

### Reject bad input or repair it

- **Rejecting** protects the guarantee that whatever was constructed is valid. The constructor refuses a meaningless argument at once and throws, and a service's constructor does the same with an invalid value.
- **Rejecting or coercing** holds that turning the input into a valid value is as legitimate as throwing. It gives no reason beyond fit with the scenario.

What decides: the first view states its rule for entity, value-object and service constructors, and for any constructor that is how a validated value comes into being. The second leaves the choice to the scenario. For an out-of-range argument that could be clamped, or a missing required string that could get a fallback in place of no placeholder at all, the two can give different answers, and nothing here separates them.

## Exceptions and language notes

- **Failure without an exception.** A constructor has no way to hand back a failure value of its own. Where that is wanted, use a factory.
- **Null or malformed.** When both must be checked, report them as different failures.
- **Several checks on user input.** User data that must pass several checks before an entity can be built may wait in an intermediate, unvalidated structure until it has passed them.
- **C# object initializers.** Setting many properties through an object initializer is for a class with no suitable constructor. Where callers must supply particular values a constructor is better, because an initializer lets a caller forget one. Collection initializers are the counterpart for collections.
- **C# structs.** A struct gets a constructor too, so none of its properties is left unset at creation. In the language version this advice was written for, such a constructor has to assign them all. The zero value a struct gets automatically may be an unwanted default.
- **Object-relational mappers.** Relationship collections that the mapper manages are not required arguments.
- **Mocking.** A mocking library may need a public parameterless constructor if a private one is out of the test assembly's reach. Guard that constructor against production use, so the injecting constructor stays compulsory. The options are friend assemblies, a `#warning` directive, or checking which assembly is calling. The last is offered as something of a hack: it is not foolproof, and it needs inlining switched off.

See also [factories, builders and named constructors](factories-builders-and-named-constructors.md) for other ways to construct, [invariants, validators and aggregates](invariants-validators-and-aggregates.md) for keeping an object valid after construction, and [data structures and objects](data-structures-and-objects.md) for holding input until it is valid.
