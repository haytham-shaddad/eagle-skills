# Interface segregation and size

## The decision

- How many members should this interface have?
- Should this interface be split, or two interfaces merged?
- Which operations does an interface need, and which can it leave out?
- What else has to change when a member is removed from an interface?

## Start here

These hold whichever school you follow.

- **An interface holds only what its clients use.** Design it from actual client use: only the operations those clients call, and no information beyond what carrying them out requires. Client use settles which capabilities belong. A library that other teams use may include a few features they will foreseeably need, as [API evolution and compatibility](api-evolution-and-compatibility.md) explains. How general each operation should be is argued under [general and special-purpose code](general-and-special-purpose-code.md), and how to divide an interface among its clients is the dispute below.
- **Leave out accessors the client does not need.** Where clients own the underlying object and can inspect it themselves, a provider interface needs no accessors for it. A component that records metrics into a registry the client injected only needs operations for recording, because the client can read the metrics from its own registry.
- **Finish the removal of a member.** After callers have migrated and a method is deleted from an interface, delete it from every implementing class as well. The compiler does not point out the implementations left behind. A published API needs compatibility precautions first, as [API evolution and compatibility](api-evolution-and-compatibility.md) explains.

## Where schools of thought differ

### Small interfaces, or as broad as the job

- **Interface segregation** protects clients from depending on things they do not need. Interfaces are kept small. In a large class it is rare for every client to use every method, so each group of clients gets an interface of its own, a role interface. A class that is left only delegating to smaller ones becomes a facade, which can be the easier thing to manage. Interfaces are assembled from smaller, reusable ones, which are combined when a single consumer needs several capabilities. A specialized API with few members is preferred to a Swiss Army knife that gathers many capabilities and ends up a God class. An interface that callers implement so as to inject behavior of their own is kept simple and small, which makes a fake for it easy to write. Faking a base class or an interface that has many methods demands a good deal of knowledge about internal state and behavior.
- **As broad as the job needs** protects against the overhead that overly fine-grained interfaces bring. An interface is divided according to what the design actually requires and not to satisfy a criterion of granularity, and an interface of broad scope can be the right one for the job. Two features that are conceptually independent share one interface when their clients always use the two together.

What decides: the first view builds from small pieces where the capabilities can be supplied separately by other types. It illustrates its preference with numbers that set no limit on members: with three or four methods the type of each tends to tell it apart from the rest, and with dozens it does not. Its remark on fakes was made while judging how testable a third-party library is. The second view splits an interface when the single one does not suit the job, and holds that scope or granularity is not reason enough. It joins two independent features for no other reason than their constant use together, and grants that they could otherwise be two interfaces. A class that only delegates is a facade to the first view, while the view that removes pass-through methods, set out under [deep modules and information hiding](deep-modules-and-information-hiding.md), treats a method that merely forwards a call as a warning sign. For a broad interface whose clients each use a part of it and which gives no trouble, the two give different answers, and nothing here separates them.

See also [interfaces and dependency inversion](interfaces-and-dependency-inversion.md) for whether to have an interface at all, [single responsibility and cohesion](single-responsibility-and-cohesion.md) for the God class, and [read models and view models](read-models-and-view-models.md) for giving read-only clients a model of their own.
