# Translation at boundaries

## The decision

- Should two services share a model, or each keep its own and translate?
- Where in the code does data get converted from one representation to another?
- How does new code live with a legacy database it cannot change?
- How are several versions of a network API handled inside the server?
- Where does the code that converts, formats and parses a value live?

## Start here

These hold whichever school you follow.

- **Convert at the system boundary: early in, late out.** Where a mismatch forces data to take a different representation at a system boundary, incoming data is converted to the in-memory type you prefer at the earliest point, and outgoing data to the type of its destination at the latest. Conversions for the mismatch then happen at the system boundary, and as little code as possible has to deal with it. Boundaries between layers and modules inside a system have rules of their own, in [data structures and objects](data-structures-and-objects.md) and in the dispute below.
- **One place for each conversion and each format.** Within one system, code that converts between representations lives in one central place, so every conversion is done alike. Formatting and parsing of text is written once for each concept and audience and called from everywhere, in place of repeated format strings. A different audience or concept can need a conversion of its own, and you still have to choose the right one for each. The notes below give the common audiences. Whether separate services should share such code is weighed under [duplication and reuse](duplication-and-reuse.md).
- **Seal off a legacy database.** Where rewritten code has to share a legacy database whose schema is fixed, a translation layer separates the legacy data from the new domain models, and nothing leaks through it. Domain-driven design calls this an anti-corruption layer. Legacy models and compatibility hacks then stay outside the new domain. The notes below say where the translation is written.
- **One internal format for every API version.** Requests and responses of each version of a network API are translated to and from a single internal format that belongs to no version. The notes below say where this helps most, and [API evolution and compatibility](api-evolution-and-compatibility.md) warns of fields that such a translation can lose.

## Where schools of thought differ

### Translate between your own services, or share the types

- **Translate by default.** Whatever passes from one service or module to another goes through an adapter unless there is a reason against it. Each service has a domain model of its own. Two models that look alike in two services are still different things, and a translation layer converts one into the other. One form gives the reason: every service stays free to change its model without affecting the others. At a finer grain the same view keeps any one piece of code at a consistent level of abstraction, and [function size and extraction](function-size-and-extraction.md) sets out how strictly that is held.
- **Share the types** protects what the compiler knows. A type mismatch is corrected where it arises, and a cast would throw the compiler's knowledge away. So for input that comes from a service of your own, the sending side and the receiving side reuse the same types.

What decides: the first view counts for most where the other code lives in a different repository or goes through a different deployment pipeline, and one of its forms states the rule as a characteristic of microservices, borrowing domain-driven design's idea of the bounded context. The second view is stated for input under the developer's control. For input from a third party both views translate: the second maps it at the program's edge into types the application controls, as [type-driven design](type-driven-design.md) describes. For two services that you own, the views give different answers, and nothing here separates them.

## Exceptions and language notes

- **Where a legacy translation is written.** The translation runs in both directions. It can be written as database views. The advice itself prefers application code, since the logic is easier to find, read and test there, unless performance comes first. [Third-party code and wrappers](third-party-code-and-wrappers.md) gives the case for using a feature of the infrastructure fully.
- **API versions.** A single internal format is useful when clients control the version, and it copes with incompatible corrections such as a renamed field. Where the server controls the version the design is the same and needs fewer adapters. Clients may still have to change when they upgrade.
- **Formats by audience.** Text shown to a user usually follows that user's locale, in a general format the library provides. Data meant for machines follows a standard, ISO-8601 as a rule. For diagnostics the general choice is ISO-8601 with no culture, with context added or parts left out where that helps. Avoid parsing text displayed to users unless you must, and name the locale if you can. Central conversion matters most for mismatched representations and for date and time formats repeated for one purpose.

See also [third-party code and wrappers](third-party-code-and-wrappers.md) for a library's types in your signatures, [decorators, wrappers and adapters](decorators-wrappers-and-adapters.md) for the Adapter pattern, [data structures and objects](data-structures-and-objects.md) for what crosses an architectural boundary, [API evolution and compatibility](api-evolution-and-compatibility.md) for changing a published API, [dates, times and durations](dates-times-and-durations.md) for date and time types, and [layers, domain and infrastructure](layers-domain-and-infrastructure.md) for the layers inside one application.
