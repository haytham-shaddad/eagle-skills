# Read models and view models

## The decision

- Should a client receive the entity, or a model shaped for that client?
- Should the network API and the database share one schema?
- Where does display logic live?
- What goes into a view model?

## Start here

These hold whichever school you follow.

- **The view holds no business decisions and no complex logic.** It decides little, and a front end that is a separate service is kept as thin as it can be, free of business logic.
- **The model holds no HTML.** The model supplies values, and the template renders them.

## Where schools of thought differ

### The model itself or a type shaped for the client

- **A separate read model** protects the entity. An entity handed to a client that needs less couples the layers, exposes state that can be changed, shows information the client has no use for, or fetches data nobody reads. That holds for a getter called locally and for a response sent to a front end. Clients that only read get a dedicated read model, so a mutable entity stays out of reach of code with no right to change it. For a screen the separate type is a presentation model, introduced when handing the model over unchanged would push transformation into the template, which happens when the model follows the database schema because several purposes share it. Likewise, the schema of a network API stays apart from the storage schema, with a transformation between them, even when the two match today.
- **Reusing the model** protects against types that add complexity without need. A view is justified only when the client wants part of a model, or several models combined, and no single model supplies that.

What decides: the first view separates when the client needs less than the entity, may not change it, would need transformation in the template, or depends on an API that must stay stable. It accepts that a first prototype can publish the storage schema, while stability does not yet matter, and that separation costs tedious manual mapping or complex automation. The second view asks only whether an existing model already gives the client what it needs. For a stable API over stored data of the same shape, and for a single model that needs only formatting before display, the two give opposite advice, and nothing here separates them.

When you do write the separate type:

- **One per use.** Name it after that use, as in `StockReport`, and write as many as there are distinct uses. A qualifier taken from the use tells it apart from the entity. Give it a structure the client can use as it comes. It can be built from a single model or from several.
- **Immutable and complete.** It holds just what its use case needs and answers without a further query. A controller's outward response is a DTO of primitive results that suit the template or the API. A read model that an application service consults for a decision is often richer and can return validated value objects, and still cannot be changed.
- **For a screen, a presentation model.** It is also called a view model or a view adapter: a class on its own, independent of the view technology, that holds the state and behavior of the screen, so the view only displays it. It is more than a front for a single domain object: it may wrap one model and add computed display properties, or draw on several. It holds values ready to show, chiefly strings and flags, with dates and money already formatted. The transformation becomes testable, and a template language that allows no logic enforces the split.
- **Plain data between the layers.** In a layered request, the controller hands the use case its input as a plain data object, the use case returns its output as another, and a presenter repackages that output as the view model.
- **Trim the entity afterwards.** Code that changes the entity may keep querying it to decide and to validate. Delete the getters it no longer calls.
- **Convert on the client type.** A static method there builds it from the entity, so the entity knows nothing about its clients. A summary method on the entity is acceptable too.
- **Storage usually remains the authority.** The API schema may differ from it in types, such as an enum stored and a string published, in granularity, or in how far it is denormalized.

## Exceptions and language notes

- **C#.** A record or a tuple cuts the boilerplate of a view model, down to a one-line immutable record. In Razor Pages one class can hold both the view model and the controller logic.

See also [data structures and objects](data-structures-and-objects.md) for DTOs at the boundary and data-only types in general.
