# Layers, domain and infrastructure

## The decision

- Where does business logic go, and where does the code that talks to a database, a file or a network?
- What does an application service do, and what does it leave to the domain?
- Which layer may know about which?
- Where do side effects and nondeterministic calls belong?
- May this module use another module's classes?

## Start here

These hold whichever school you follow.

- **Keep essential complexity apart from accidental complexity.** Working out the value of a trade is one job. Storing the trade, sending it and displaying it are others, and the code for them is kept apart from that logic.
- **Keep domain classes pure.** A domain class holds data of its own and the operations on that data, and it depends on no database and no external system. A check that needs such a dependency moves to a service, and [dependency injection and constructors](dependency-injection-and-constructors.md) gives the other courses, passing the service to the single method that requires it among them. Active Record frameworks let an entity reach the database, which is described as something usually avoided. An entity may take the form of an object that has methods, or of data structures with functions alongside, a choice argued under [data structures and objects](data-structures-and-objects.md).
- **Put infrastructure in thin classes of its own.** Such a class does nothing except talk to the external system, and it holds no business logic. Infrastructure code and business code are never mixed. Reading a simple configuration file, or making a single call to a library, belongs outside business logic too, with or without an interface in front. In the same way, the code that loads configuration from a file format stays apart from the client that uses it. The client is handed a configuration object, through its constructor in the example given. The separation is called particularly useful where further file formats may come to be supported.
- **An application service coordinates and holds no infrastructure.** A use case directs data as it flows to the entities and back again. The application service that carries it out coordinates the steps, and SQL, web requests, access to the filesystem and other details of the infrastructure stay out of it. It can fetch an entity through a write-model repository and call it, or collect information through a read-model repository in order to act further. Whether the service may hold business rules itself, and whether it serves one use case or one entity, is the dispute below.
- **No layer depends across an abstraction boundary.** The database layer knows nothing about the web layer or the business layer. Nor does the web layer know anything about the database.
- **Avoid dependency cycles.** One example: the domain model declares an abstraction, and the abstraction and the class implementing it each depend on the other. Mainstream languages do nothing to prevent cycles. The note on packages below says what does.
- **Use another module through its public API.** One module leaves another's internal classes alone, its entities for example, even where shared code or a monolith puts them within easy reach. The module that provides the API hides its details and documents what is public.

## Where schools of thought differ

### A service that only coordinates, or a service that holds the logic

- **Coordinate only** protects the simplicity of the code and of the domain. Control flow and business logic are kept apart: an application service carries out a single use case and does nothing except coordinate, and the rules live in an entity or a domain service.
- **Capable services** gives no reason beyond keeping repositories simple and free of coupling to each other. In the repository and service pattern, a service exists for an entity that a controller calls, and it combines small repository methods, coordinates across entities and does work of its own, resolving a foreign key for instance. [Repositories, services and controllers](repositories-services-and-controllers.md) describes the pattern.

What decides: the first view is lenient at the beginning, when one simple service may play both roles, and separates the two as soon as complexity grows. How readily a class should be split at all is argued under [class size and Extract Class](class-size-and-extract-class.md). The second view is stated for the repository and service pattern and names no point at which rules move to an entity or a domain service. Nothing here separates them.

### Shared model classes

- **A shared component.** Where layers genuinely need the same functionality or the same model classes, and sharing them directly would break a boundary, one view extracts them into a separate component that those layers can reach. It gives no reason beyond keeping the boundary intact.
- **Plain structures only** protects the inner layers, and keeps an entity's changeable state and unneeded data away from clients. Entities do not cross a boundary, and an entity is converted into a separate structure for a client that needs less. [Data structures and objects](data-structures-and-objects.md) and [read models and view models](read-models-and-view-models.md) set this view out.

What decides: the first view is stated for functionality and model classes that are genuinely shared. For a model class two layers both use, the views give different answers, and nothing here separates them. Between services, see [translation at boundaries](translation-at-boundaries.md).

### Side effects at the edge: advice from one side

Where side effects live is argued under [side effects and pure functions](side-effects-and-pure-functions.md). This advice comes from the side that keeps side effects in view. Queries that are nondeterministic, and behavior that has side effects, stay close to the system's edge, in places such as the main method, the controllers and the message handlers. This is the functional core inside an imperative shell. Code at the edge gathers the data, passes it to logic that is pure, and then carries out what that logic decides. It is under no obligation to be pure. The boundary advice below takes another course, in which an application service reaches the outside through injected interfaces.

### Interfaces at the boundary: advice from one side

Whether an interface is due between the domain and the infrastructure is argued under [interfaces and dependency inversion](interfaces-and-dependency-inversion.md). How much outside code gets wrapped at all is argued under [third-party code and wrappers](third-party-code-and-wrappers.md), where one view builds no abstraction to make a remote call look local or to let the database type be switched. The advice below comes from the view that requires the interface.

- **A query that crosses a system boundary.** Each time a query crosses the boundary of the system, a service interface hides the low-level communication. Network, filesystem and clock access all count. An interface for the transport alone does not hide the data format of a particular provider. One implementation is enough, and an interface is preferred to an abstract class.
- **A command that reaches beyond the application.** It goes behind an interface that represents a capability at a higher level. Databases, devices, filesystems, remote services and boundaries like them all qualify. The concrete details of the communication stay in the implementation.
- **Where the contracts live.** Services that face the outside are injected through their abstractions. Application and domain types depend on those contracts, and the infrastructure implementations sit outside both. Interfaces for write-model repositories go in the domain, interfaces for read-model repositories go in the application, and the infrastructure implements both. Any other service that reaches outside follows the same rule.

## Exceptions and language notes

- **Prototypes.** A shortcut across a boundary, SQL written directly in a web controller for instance, may be acceptable for a prototype, or where downtime and breakage are tolerable. It is not acceptable in a production system. Think about testing, maintenance and schema changes before taking one.
- **Packages and cycles.** In a language that does not prevent cycles, splitting the code into separate packages can keep dependencies acyclic, at a coarser grain. A single package is accepted for a team with long experience of a language that does prevent them.
- **Sharing during a migration.** While code is migrated from one project to another, share only what works in both without excessive adaptation.
- **Data access interfaces.** A data access interface declared in the domain model neither takes nor returns classes that an ORM defines. See [data structures and objects](data-structures-and-objects.md). What else may cross a boundary is the dispute over shared model classes above.

See also [repositories, services and controllers](repositories-services-and-controllers.md) for the layers of a request, [translation at boundaries](translation-at-boundaries.md) for converting data between services, [testability and coupling](testability-and-coupling.md) for the Humble Object, [deep modules and information hiding](deep-modules-and-information-hiding.md) for layers that only pass calls through, [dependency injection and constructors](dependency-injection-and-constructors.md) for how a service receives its dependencies, and [side effects and pure functions](side-effects-and-pure-functions.md) for purity.
