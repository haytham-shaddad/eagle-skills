# Repositories, services and controllers

## The decision

- Which entities get a repository, a service or a controller of their own?
- What belongs in a repository, and what in a service?
- May a controller call a repository, or one repository call another?
- Is a service that mostly passes data along worth keeping?

## Start here

These hold whichever school you follow. All of them are stated for the repository and service pattern, in which a controller calls a service and the service calls repositories.

- **Keep each repository method small.** A repository method carries out one small task against the database, and the single responsibility principle is applied to it strictly.
- **No repository calls another.** Where checking a foreign key needs a second entity, a service looks it up. The constraints in the database still apply when the data is saved.
- **A controller for each entity the endpoints address.** Look at the paths of the endpoints that are required. An entity they address directly gets a controller, and several endpoints for the same entity share it. An entity that is involved only indirectly gets none, and neither a nested element of a path nor a parameter has to have one.

## Where schools of thought differ

### One repository for each entity, or for each aggregate

- **A repository per database entity** gives no reason. Each entity in the database has a repository of its own. An entity with no controller and no service may still need its repository, so that other entities' foreign keys can be resolved.
- **A repository per aggregate root** protects the consistency of the aggregate. The whole aggregate is passed to the repository, never one of its inner objects, and the repository offers no operation by which that consistency could be broken.

What decides: the first view is stated for the repository and service pattern. The second grants that some persistence frameworks demand a repository for every entity. It asks you to be pragmatic there, to weigh the tradeoff, and to reconsider the aggregate before going around it. For an entity that lives inside an aggregate the two views give different answers, and nothing here separates them. Aggregates themselves are described under [invariants, validators and aggregates](invariants-validators-and-aggregates.md).

### Services and layers in the pattern: advice from one side

Three disputes set out elsewhere reach this topic. The advice below is the pattern's own, and it comes from one side of each.

- **Capable services.** A service combines repository methods and coordinates across entities: it resolves foreign keys and puts together the result the controller needs. The single responsibility principle is applied to services more loosely than to repositories. A service may call every repository it has a reason to call, the repositories of other models among them. The opposite view has an application service do nothing except coordinate, and [layers, domain and infrastructure](layers-domain-and-infrastructure.md) sets out both.
- **A service for an entity that some controller calls.** The required API endpoints tell you which entities those are. An entity that is reached only when other services call its repository can do without a service of its own, which limits the pattern's starting point of one service for each entity. The opposite view gives a service one use case and not one entity, and the same topic sets out both.
- **Keep the service layer.** A controller holds its service and nothing else, and the service holds the repositories, so no controller ever calls a repository. The service layer stays even where a service does little more than pass data between the controller and the repository, because it guards against tight coupling between those two. This applies only to a service that a controller calls. The opposite view treats a method that only passes a call along as a warning sign, and [deep modules and information hiding](deep-modules-and-information-hiding.md) sets out both.
- **Let a change of database touch one layer.** Ideally, abstraction layers separate the controller from the database: the service, the repository and database access. A change of database vendor then affects the database access layer alone. Another view builds no abstraction for switching the database type without a compelling business reason, and [third-party code and wrappers](third-party-code-and-wrappers.md) sets out both.

## Exceptions and language notes

- **Prototypes.** A shortcut from a controller straight to the database can be tolerated in a prototype, or where downtime and breakage are tolerable, but not in a production system. See [layers, domain and infrastructure](layers-domain-and-infrastructure.md).
- **Read models.** A repository that serves a read model keeps its interface apart from its implementation. See [deep modules and information hiding](deep-modules-and-information-hiding.md).

See also [layers, domain and infrastructure](layers-domain-and-infrastructure.md) for where repository interfaces live, [testability and coupling](testability-and-coupling.md) for a call made at the wrong level of the architecture, [YAGNI and extension points](yagni-and-extension-points.md) for not building what nothing calls, and [single responsibility and cohesion](single-responsibility-and-cohesion.md) for the principle itself.
