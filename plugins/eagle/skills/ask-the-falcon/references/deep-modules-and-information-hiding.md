# Deep modules and information hiding

## The decision

- What should this module hide, and what must it show?
- Does this method or layer only pass calls through?
- Should the module absorb this complexity or hand it to its callers?

## Start here

These hold whichever school you follow.

- **Hide design decisions, not only fields.** Each module keeps a few design decisions to itself, and marking a variable private does not achieve that alone. A class shows its clients the minimum they need and conceals whatever is likely to change, and no class relies on the details of another. Not everything can be concealed, so decide what to show, with most care where a change would reach many clients. An abstraction can fail in either direction: by exposing detail that is irrelevant, or by hiding detail that is not, which makes it a false abstraction.
- **Callers work from the contract.** They use an object without knowing how it is implemented, and the contract is simpler than what lies behind it. A good abstraction says what is done and knows nothing of how its concrete implementations do it. Keep it minimal and leave the rest to them.
- **Give each decision one home.** Information leaks when one decision lives in several modules, and the worst leak is the one no interface reveals, as with a serializer and a deserializer that both understand a file format, where changing one forces a change in the other. Merge the classes, or put the knowledge into a single reusable class with a simple interface that both use, and state shared details once even inside that class. Temporal decomposition, dividing a design by the order in which things happen, invites this leak. Divide by the knowledge each task needs.
- **Keep implementation details out of everything a caller sees.** That covers public functions, parameters, return types, the concepts that names expose, and anything extra a caller must know, such as an order in which calls have to be made. A detail showing up in any of them means the layering is not clean, with or without a separately declared interface. Everything visible to consumers is the API, including any data structure the code understands in its inputs, and the types of its results.
- **Return a type that belongs to the layer.** A function that happens to use HTTP does not return HTTP status or payload types. Define a type of your own, for instance an enum or a class listing only the statuses that matter to callers. Check nested return types too. A read-model repository, or a service that supplies information under another name, keeps its interface apart from its implementation, with queries shaped by their use and return types that conceal storage.
- **Make the interface differ from the representation.** Over text stored as lines, an interface of lines is shallow and an interface of character ranges is deep. Take the concepts of an interface from the class and not from one caller: a text class accepts a position in general form, where a cursor would mirror one user interface. How far its operations should be tailored to one use is argued under [general and special-purpose code](general-and-special-purpose-code.md). Keep data behind as few operations as will do, and storage or caching can then change while domain code stays as it is. When you replace a data structure, keep an equivalent interface. A second implementation can justify extracting an interface, and a representation may be changed locally to suit different uses. A date and time library likewise hides its internal epoch, on which sharers of a numeric representation must agree, and can still convert to forms such as Unix seconds.
- **Judge an interface at the call site.** It should be easy to use for present needs. Much extra code where it is called suggests that the right functionality is missing from the interface. A client should need only a few lines, without elaborate setup or a required sequence of calls.
- **Hide information inside the class as well.** Each private method conceals some information or capability, and each instance variable appears in the fewest places possible.
- **Thread safety is the class's business.** Such a class handles synchronization itself, so clients may call its methods concurrently, and that is all they need to know. Its concurrency policy concerns implementers, though users may ask for it to judge performance. When locking is necessary, lock on a private object dedicated to that purpose, not on `this` and not through synchronized methods. Outside code can lock an exposed instance too, causing delays, deadlocks, or a clash when a client treats the object as a monitor of its own. A private lock costs some space and code.

## Where schools of thought differ

### How far depth applies

A deep module offers a lot of functionality behind a small interface, one much simpler than its implementation.

- **Depth at every scale** protects the system from the summed cost of its interfaces. A module here is anything that has an interface and an implementation, a function or a method as much as a class. A one-line method wrapped around a single map insertion is shallow: it adds an interface and brings no benefit. Small modules tend toward shallowness.
- **Depth for business modules** protects clients from the complexity of an entire capability. A business module puts a small, simple interface over everything belonging to that capability and owns all of it. The claim is made for modules hiding an entire area of the business, in a modular monolith or in microservices, and not for a class whose job is to encapsulate business rules. It also rules out masses of single-class modules.

What decides: both want deep modules at the scale of a business capability. Below that scale, the first view applies the same test to classes and methods, and the second makes no such claim. The disputes over small classes and small functions are set out under [class size and Extract Class](class-size-and-extract-class.md) and [function size and extraction](function-size-and-extraction.md), and nothing here separates them.

### Pass-through methods and layers

- **Remove the pass-through** protects depth and keeps classes apart. A method that does little besides calling another with a similar signature makes its class shallower and binds the pair of classes together. Functionality and its interface belong in one class. The remedies are exposing the lower class directly, moving the work, or merging the two. Inline a private method once it is only a proxy for an extracted service that already supplies its behavior.
- **Keep the layer** protects against tight coupling between the layers on either side. In the repository and service pattern, the only collaborator of a controller is its service, and the repositories belong to the service, so no controller calls a repository. The service layer stays even where a service mostly relays data between the two.

What decides: the first view accepts methods that share a signature when each adds real function, as a dispatcher does, and as the implementations of a shared interface do. The second was stated for services called by a controller, and for no others. For a service method that only forwards to a repository, the two give different answers, and nothing here separates them.

### Who carries the complexity

- **Pull complexity down** protects the many callers at the cost of the few who implement the module. A simple interface matters more than a simple implementation. Raising an exception, or adding a configuration parameter, for a case the module is unsure about pushes the problem onto every caller. Where the module can compute a value it does so, and it supplies defaults. Where a feature does need intricate setup, most of that stays inside the module, which provides clean ways of taking complex inputs. Design for the most common use to be as simple as possible, and give a rare case its switch in a constructor or method of its own.
- **Decide higher up** protects the reuse of low-level code. Reusable low-level code reports that a value is absent, and a layer above chooses the default.

What decides: the first view pulls down only complexity that belongs with the module and whose removal simplifies both the interface and the code elsewhere. The second applies where different callers may want different defaults, or may care whether a value was supplied explicitly, and it lets a higher layer tied to one use make the choice out of sight, behind an API of its own. For a missing value in reusable low-level code, the two give different answers, and nothing here separates them.

## Exceptions and language notes

- **Data transfer objects.** A DTO, whose only job is to carry named values, may publish its data directly.

See also [visibility and access modifiers](visibility-and-access-modifiers.md) for exposing what callers need and for DTOs, [parameters and flags](parameters-and-flags.md) for the dispute over defaults, and [decorators, wrappers and adapters](decorators-wrappers-and-adapters.md) for shallow wrappers.
