# API evolution and compatibility

## The decision

- Will this change break existing clients, and how can it avoid that?
- How large should the first version of a public API be?
- How should a setting be added, replaced or removed?
- Does this code have to cope with clients or data newer than itself?

## Start here

These hold whichever school you follow.

- **Know which clients cannot change with you.** An API whose clients cannot all be updated at the same moment goes on accepting every request its earlier versions accepted. The advice was given for large modular systems and for abstractions in wide use. An abstraction with few users, or anything inside one module, can simply change together with its clients. Where compatibility has to be broken, give clients long notice.
- **Put changed functionality beside the old.** Where callers outside your control have been promised backward compatibility, leave what the existing method or endpoint visibly does alone, and give the changed functionality a new one. Deprecate the old version, watch its use, and remove it once nobody calls it. Internal methods that you control need no versioning.
- **Plan for newer clients too.** Backward compatibility is one half. If the order of deployment can put a new client into service before the provider that supports it has shipped, the module should respond gracefully to a request whose format it does not understand yet.
- **Accept old and new inputs side by side during a migration.** When one way of supplying a value replaces another, take both while users move. Translating the old input into the new form is a short-term measure. The new property lets each user migrate when ready, and nothing needs translating once they supply it.
- **Do not rewrite a caller's configuration behind its back.** When a dependency removes a setting, a component that used to pass configuration straight through should not quietly change values to compensate. The cautionary example altered values and created temporary files, and its builder then had to know how the dependency was organized inside. Translation is appropriate where the tool itself owns the settings.
- **Change validation by adding a path.** In a library whose consumers may depend on the current checks, do not tighten or loosen, in place, what a published constructor or method validates. Either direction can break consumers without any visible sign, even when the change seems a mere bug fix or a convenience. Add a new method or an overload. A second constructor, for example, leaves the non-null contract of the first intact. For a method outside any published API, one view does the opposite when loosening. It swaps the method for a more general one and adds no overload to an interface, since every implementation has to maintain each member, and where callers are many it adds the new method, moves them across and then deletes the old one. See [general and special-purpose code](general-and-special-purpose-code.md).
- **Allow for fields unknown to older code.** Code that transforms a message has to cope with fields added after it was written. Check this for a new transformation, and again when adding a field to a message that existing transformations already handle. What happens depends on the format. Protobuf in binary form can keep fields it does not know, while conversion to JSON and hand-written transformations can drop them.

## Where schools of thought differ

Each section below gives the advice of one side in a dispute that another topic sets out in full.

### How much to offer at first

How much generality to build before a need is shown is argued under [general and special-purpose code](general-and-special-purpose-code.md). The advice here comes from the side that starts small. It protects the freedom to change an API, because withdrawing a published feature is a breaking change. The other side designs an interface for several uses, as though some other company, whose needs differ, were going to use the module, so that the module is not tied to the decisions of its first user.

- **Start a public API small.** Offer a handful of features behind a restrictive surface, which default options make possible, and grow it from what users report. Do not try to predict every use case, since support for every conceivable customization risks overengineering.
- **A shared library pulls the other way.** Where other teams in the organization depend on the library, anticipate some of the features and extension points they will need, or the API will keep changing.

### Defaults

Whether to supply defaults is argued under [parameters and flags](parameters-and-flags.md). The advice here comes from the side that supplies them. It protects callers that exist already and spares each client work. The explicit-over-implicit view set out there avoids default arguments and base-class default implementations, so that the compiler asks whoever adds a case. A related view makes every constructor setting of a service required and hands the usual value to the caller as an explicit choice. It belongs to [dependency injection and constructors](dependency-injection-and-constructors.md).

- **Give a new setting a default.** Configuration written before the setting existed does not mention it. Unless the component supplies a default or is given an explicit value, building it from the old configuration can fail.
- **Ship a default implementation with an extension point.** When an API takes an interface that clients may implement, supply the implementation most of them will use, so that not every client has to write one. This helps most where each client would otherwise have to. Clients with other needs pass their own. The provider takes on the extra complexity and maintenance.

## Exceptions and language notes

- **Adding a method to a published interface.** Every implementer breaks unless a default implementation comes with the method. Java default methods and C# default interface implementations allow such additions, and older platforms may not. An abstract method added to an abstract class breaks subclasses in the same way. A default that does nothing can hide a break in behavior, and the explicit-over-implicit view avoids a default wherever a new case could inherit a wrong assumption from it. Whether a library publishes an abstract class or an interface is taken up under [interfaces and dependency inversion](interfaces-and-dependency-inversion.md).

See also [deep modules and information hiding](deep-modules-and-information-hiding.md) for hiding what clients should not depend on.
