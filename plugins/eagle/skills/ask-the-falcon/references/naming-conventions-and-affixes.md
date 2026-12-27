# Naming conventions and affixes

## The decision

- Follow the convention that exists, or improve on it?
- Does an interface get an `I`, an implementation an `Impl`, an async method an `Async`?
- How are constants, type parameters, exception classes, versions and internal namespaces written?

## Start here

The guide records no dispute about these rules themselves. A convention can still call for a name that one view below rejects, and the section on affixes and the bullets on constants, exceptions and type parameters say where.

- **Follow the conventions already in place.** Do what the code already does: when a similar decision has been made before, find an example of it and copy it. Design patterns, documentation and naming stay consistent, with no change of course in the middle of development, because consistent naming across a whole codebase does a great deal for readability. The team's style guide is followed consistently, and so are the conventions the language documents or has established, camel case in Java and the .NET naming guidelines as a starting point for C#. Pascal case for classes and camel case for variables are a common convention, offered as examples and not as a universal mandate, and production code and test code need not share one convention.
- **Changing a convention takes more than a better idea.** Change one only on significant new information, something not known at the time the convention was set, and only if the gain is large enough to be worth updating every old use. After the change the old convention leaves no trace. Things that are dissimilar are not forced under one name or into one pattern.
- **A Boolean variable is named as a predicate.** Its name says what is true, that the cursor is visible, and not that there is some blink status.

## Where schools of thought differ

### Affixes that mark a kind

- **No encodings** protects the reader from deciphering. An interface carries no `I` prefix and stays unadorned. Encoding a type or a scope in a name only adds a burden, and `m_` in front of a member is encoding of the same kind. The interface takes its name from the task that can be replaced, and the implementation takes its name from the particular means it uses, a file loader and a JSON file loader, so that what the concrete implementations do is what the name of the interface indicates.
- **A suffix the caller needs** protects the caller from forgetting to await. An async function carries the `Async` suffix, since `async` as a keyword does not belong to the signature and the caller has to know.

What decides: the first view states no exception for a convention. One of its forms does. It drops the `I` prefix unless the codebase already has that convention, and counts a codebase in which half of the type names carry it as the worst case. That exception covers the codebase's convention and not the language's. So in a new codebase, where the language's documented guidelines put an `I` on interfaces, as the .NET guidelines do, this view and the rule to follow those guidelines give different answers. The same form keeps class names simple, big abstractions included, so that turning a class into an interface needs no rename.

The first view agrees on naming an implementation for its means, which applies where part of what a service does has to vary and looks for the more abstract concept first. Its forms part only over a bare `Impl`. Where one of the pair has to be marked, one form marks the implementation with a suffix and does not say which. Another, when an interface is extracted, judges the interface's name plus `Impl` a horrible name for the concrete class, and uses it all the same on a class that will shortly be replaced.

The second view is a convention and no language requirement. It leaves the suffix off where a name has to stay fixed, for example a controller action, where the name designates the URL route, and notes that the suffix also tells apart synchronous and asynchronous variants that their return types alone could not distinguish as overloads.

Two pieces of advice under [name length, abbreviations and redundancy](name-length-abbreviations-and-redundancy.md) reach in. A name does not say what a type can say, which bears on `Async` wherever the return type already shows it. Classes that share an affix, as the two loaders do, go into a namespace and lose it.

For an interface in a language whose guidelines prefix it, for a bare `Impl` on the concrete class behind an extracted interface, and for an async method, the answers differ, and nothing here separates them.

## Conventions for particular names

Each bullet is advice from one side. It applies only where the code follows that side and has no convention of its own for that name, since the first rule above puts an existing convention first. Where a bullet goes against a convention or against advice elsewhere in the guide, it says so. [Method names, getters and commands](method-names-getters-and-commands.md) has the conventions for getters, setters, commands, lookups and listeners.

- **Constants.** One convention prefers upper-case snake case for every constant, so that the reader sees at once that the value is fixed. It states the preference for all constants and makes no exception for a language whose documented conventions say otherwise, as the .NET guidelines do. There the preference and the rule to follow the language's conventions give different answers, and nothing here separates them.
- **Exceptions.** The `Exception` suffix is not obligatory on an exception class, and for an invalid argument or a logic error the name can be `Invalid` plus the concept at fault. This is an aid for naming custom exception classes and no requirement to create them. Where a language's documented conventions call for the suffix, as the .NET guidelines do, this advice and the rule to follow them give different answers, and nothing here separates them. Other forms are under [domain and caller vocabulary](domain-and-caller-vocabulary.md).
- **Constructor parameters.** When a constructor parameter and a field share a name, one of them is renamed, usually the parameter. `this` is used only when the new name would be less clear, and the developer chooses.
- **Generic type parameters.** Any letter will do if its use is consistent within the class or the signature of the method, and different type parameters may take different letters. A language's documented conventions can ask for more, as the .NET guidelines do for type parameters. There this advice and the rule to follow them give different answers, and nothing here separates them.
- **Versioned entry points.** When a public entry point changes, the new version is shown in its name and the old version is kept intact, under a consistent scheme from which the newest version can be told. This applies to the outermost layer, the one users call. A method whose callers the team controls needs no version in its name. [Descriptive and precise names](descriptive-and-precise-names.md) has the rule against a version suffix as the only difference between the names of methods that differ subtly. See [API evolution and compatibility](api-evolution-and-compatibility.md).
- **Internal namespaces.** Types that have to be exposed, yet are not for regular users, go in a package or namespace with a name ending in `internal`. It is a practical compromise and not ideal: a name or an annotation is easily missed. An unstable part of a release that is otherwise stable can be marked with an annotation. See [visibility and access modifiers](visibility-and-access-modifiers.md).
- **Layers in namespaces.** Where the code should make the layers of the application visible, a class's namespace can include the layer's name. This is optional.
