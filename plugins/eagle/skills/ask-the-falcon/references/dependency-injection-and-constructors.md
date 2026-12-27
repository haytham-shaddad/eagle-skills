# Dependency injection and constructors

## The decision

- Should this class create its collaborator or receive it?
- Constructor, setter or method argument?
- What gets injected: a collaborator, a container, configuration values, an entity?
- May a constructor argument of a service be optional?
- A dependency injection framework, or wiring by hand?

## Start here

These hold whichever school you follow.

- **What code needs is either visible or irrelevant.** Context that an operation depends on shows up as method parameters or as injected dependencies, and detail from higher levels that has no bearing on it disappears. A reader can then follow the operation without reading its caller. For a service, dependencies and configuration values come in through the constructor, limited to the configuration values the service actually uses, and data that belongs to one task comes in as method arguments.
- **Injected dependencies live in fields.** The constructor receives them and the object holds on to them, in preference to handing them to every method call. Passing a component as a method argument is valid as a technique, yet code that works with many objects becomes verbose and harder to read. Where no other code may swap the dependency after construction, the field is private and read-only. Context that belongs to one job, such as the current user or the request, is a separate question: whether it travels with each call or is held in an object is argued under [parameters and flags](parameters-and-flags.md).
- **No setters for collaborators.** A setter that replaces an object another object relies on forces the reader to know that object's history before saying what a call will do. A service is complete once constructed and keeps its dependencies. Its behavior is fixed at construction, and clients cannot change its configuration or collaborators later.
- **Inject the collaborator, not the thing that finds it.** A service receives the object it actually uses, and not a container, registry, manager or locator whose only role is to hand that object over. If the caller needs what the intermediary itself does, look again at how the responsibilities are divided. A repository, for one, can properly both fetch an entity and save it. In the same spirit, a consumer receives a collaborator already composed, and does not take all of that collaborator's configuration values through its own constructor, which would tie its constructor to every change in the other. Whether that collaborator is typed as a concrete class or as an interface is argued under [interfaces and dependency inversion](interfaces-and-dependency-inversion.md).
- **Bind implementations in one place.** A client that reaches another module through an interface does not construct that module's concrete implementation, with that implementation's own dependencies. Interfaces are bound to implementations at a single point, so the client depends on the interface alone at compile time, though the implementation still has to be present at run time.
- **Entities and value objects receive values, not services.** At construction they get plain values, lists of values, or value objects, and no service is injected by constructor or setter. A single method may accept a service it requires. The alternatives are to pass in the information the service would have supplied, or to move the behavior into a service, weighing closeness to the data, what the object knows, and how much of its inside gets exposed. Entities, like other data structures, are themselves not injected through a constructor. They come from repositories or factories, or arrive as method arguments. A client that already holds the entity passes it, while a service may take identifiers and fetch the entities itself, and each course has its tradeoffs.
- **Configure a service through its constructor.** A constructor argument makes behavior configurable, and a configuration value is preferred when it is enough. Larger pieces of logic are replaced by injecting a collaborator, and where no dependency yet exists for the behavior that varies, a higher-level interface is extracted for it. A setting that applies to the whole service is not something every method caller should have to supply. This is for behavior that has to be configurable. Whether to expose a setting at all, or let the module work the value out, is argued under [deep modules and information hiding](deep-modules-and-information-hiding.md).
- **Make construction easy again.** Injection makes construction more involved. Where building by hand would burden callers, offer factory functions for the common configurations and keep the injectable constructor, so that other configurations stay possible. Where the dependency has to come from the caller, the injecting constructor is the one callers are made to use, as [constructors and required values](constructors-and-required-values.md) explains.

## Where schools of thought differ

### Inject it, or create it inside

- **Inject dependencies** protects the ability to isolate a class, substitute its collaborators and configure them independently. Dependencies are supplied to a piece of code and not created by it. When a constructor creates a resource that no test can reach, the dependency is hidden, and implementations of collaborators are not hardcoded. The benefits named are lower coupling, visible dependencies, test doubles, control of shared state, verification of side effects, composition, and the freedom to move code between projects.
- **Weigh encapsulation** protects implementation details and spares the caller. Supplying dependencies from outside does help testing, but handing an internal collection to the constructor exposes a detail and puts a burden on whoever calls it.

What decides: the first view matters most, by its own account, where a subproblem may have alternative solutions, or where a dependency works outside the process, writing to a database or downloading files. One of its forms parameterizes the constructor as often as possible and still grants that the technique is sometimes the wrong choice: if a constructor creates many objects, its parameter list would become very long, and each parameter added is a further path to trace when reasoning about effects. Another form applies injection to collaborators all through the graph of dependencies, calls it optional for other dependencies, and expects its performance cost to matter only at exceptional scale. The second view injects where substitution improves isolation and diagnosis, finds it absurd for a trusted library class such as a hash set, and notes that checking or copying the argument lightens the caller's burden. For an internal helper object that a test would like to replace, the two give different answers, and nothing here separates them.

### By hand, or with a framework

- **Do it yourself** protects classes from the framework. In a simple case, wire dependencies by hand, since a framework's annotations spread into every class, coupling the code to the framework.
- **Use a framework** saves the work. On this view a dependency injection framework beats building the wiring from scratch. No further reason is given.

What decides: the first view chooses a framework when its proven features are needed, per-request scope for example, and accepts its shortcomings then. Other forms add points. A framework can cut extensive factory boilerplate at the price of configuration that may be harder to follow, it can pick an implementation when an interface is requested, and it needs care. For a small application with a handful of services, the two give different answers, and nothing here separates them.

### Required arguments for services

Whether a parameter may have a default is argued under [parameters and flags](parameters-and-flags.md). The advice below comes from the explicit-over-implicit side of that dispute, applied to services, and the other side does not give it.

- **Every constructor argument of a service is required.** Neither dependencies nor configuration parameters get default values, even where a dependency looks secondary or a sensible default exists. The default is made available to the caller explicitly, for instance through a way of obtaining a default configuration object, while the configuration argument stays mandatory.
- **An optional service is a required dependency that may do nothing.** Where an implementation that does nothing is acceptable, pass a null object.

## Exceptions and language notes

- **Interactive applications.** In a web service, behavior can be fixed when a service is constructed. A game or another interactive application may need services that are mutable, with listeners registered dynamically for example. Even there, try to do without public methods through which one object reconfigures another.
- **Legacy Java.** To make legacy code testable, add a constructor that takes the collaborator and is protected, leave the existing public constructor with its signature and let it supply the implementation used in production, and place the test in that same package.
- **Moving creation out.** A class that receives a dependency keeps one instance where it may have created a fresh one per call. If the collaborator has mutable state, that can change behavior, and tests guard against it. Another possibility is to create the dependency inside the constructor.

See also [constructors and required values](constructors-and-required-values.md) for what a constructor demands, [global state, statics and singletons](global-state-statics-and-singletons.md) for the alternatives to injection, and [testability and coupling](testability-and-coupling.md) for the clock and other external resources.
