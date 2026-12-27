# Type-driven design

## The decision

- Can the compiler rule out this mistake?
- Validate the input, or parse it into a stricter type?
- Should this type be written out or inferred?
- Is a cast, `any` or `dynamic` acceptable here?
- What should a signature tell its reader?

## Start here

These hold whichever school you follow.

- **Make illegal states unrepresentable.** Shape the types, and the states they allow, so that misusing or misconfiguring them fails to compile. A type should be tight enough that the compiler rejects an invalid value on assignment or on a call. A parameter whose type is loose enough for anything to fit postpones the error to run time. Compile-time errors are preferable to run-time exceptions, and this is the goal in compiled, statically typed languages to the extent it is practical. Not every contract can be enforced before run time. A restriction that static checks cannot express is enforced at the moment an instance is created. Languages with sum types make all this easier. Object-oriented languages get there with the Visitor pattern, at greater length. Narrow types have costs of their own, in casts, compatibility and later changes, which [value objects and primitive obsession](value-objects-and-primitive-obsession.md) weighs.
- **Parse, don't validate.** Data with little structure, a DTO say, is converted to data with more, a domain object say, at the earliest opportunity, and only when the preconditions are met. If they are not, no object comes out. Text is not the only case: DTOs and other outside formats that guarantee little are covered too. The result of the check should be the parsed value. A Boolean flag discards what was learned, so code that needs it later must check all over again.
- **Pass the validated type on.** Functions that need the value declare the validated type as their parameter and so depend on its validity with no check of their own. This requires a type that cannot be constructed unvalidated. A public API that receives primitives still validates them, and callers inside the codebase, private ones included, may have to as well.
- **Translate foreign types at the edge.** Input from outside the application, whether typed at a keyboard or read from a database, comes in types that belong to someone else and cannot be changed. Convert it at the program's edge into types the application owns. Untrusted input is parsed by a parser written for the purpose and never merely cast. The conversion sits with the I/O code, apart from the core. Some existing external formats have to be left alone.
- **Fix a type mismatch where it starts.** A cast that discards what the compiler knows treats the symptom. Type information may be hidden in one situation: values of several types need uniform handling. Even then, keep a record of the type each value really has and bring it back once uniform handling is over. Casting bypasses the type checker and calls for care. Going up the hierarchy or widening is safe. Going down or narrowing may fail, or may lose information.
- **Stay inside the type checker.** `any` in TypeScript and `dynamic` in C# turn type checking off. Avoid them even if the operation is likely to be there at run time, and if a misconfigured compiler is what makes them tempting, repair the configuration. Deserialized data, such as untyped JSON, could be anything: type it as the top type, `unknown`, and inspect it at run time before narrowing, testing for null, for undefined, and for the type of each member you rely on. A type guard may take `any` as its own parameter to keep the inspection simple. Alternatives that are known keep their more precise types. Code that works the same way for every concrete type takes a type parameter, which also preserves how the output type relates to the input type.
- **Let the signature speak.** From the declaration alone a reader should learn which arguments to supply and what is returned. An inferred return type is argued below. Reading the body, or following callers and callees, should be unnecessary. A written-out type outranks a comment: the compiler holds code to it. Where primitive types under generic names keep the reader guessing, introduce types: a `MoveResult` enum as the return type, `TopicId` for the parameters, after which `from` and `to` are sufficient names. Names and comments keep their value, and types are an additional layer. One test of an API is to cover the method name and read only the types, together with what the enclosing type is called. The test suits objects that offer a handful of interactions with distinct types. Commands tell less, having no return data.
- **Say "never returns" and "returns nothing" differently.** If a function cannot return, because it throws every time, never leaves its loop, or terminates the program, declare its result as `never`, the empty type, not as `void`. In a language without an empty type, use an enum with no members or a class nobody can instantiate. If a function completes but has nothing meaningful to hand back, its result is the unit type, spelled `void` in most languages. Should the language limit how `void` may be used, an enum with a single member or a singleton without state does the job. In structurally typed languages, make sure these stand-ins cannot be matched by accident.
- **Encode behavior in data values only as a last resort.** Control flow and the shape of the types come first. A compiler offers little support for behavior that lives in values, and copies of mutable data risk inconsistency. Performance is an acceptable reason, for example with numeric representations imposed from outside. Generating structures from data costs tooling or a dependency.
- **A resource-holding result says so in its type.** If callers must free a resource held by an object that an API gives them, the object's type is closeable.

## Where schools of thought differ

### Explicit or inferred types

- **Explicit types** protect the reader's view of the type at the point of declaration.
- **Inference where the type is clear** protects against repetition. Write the type when a human reader would have trouble working it out, although the compiler has none. The danger zone is code that is easy for the compiler and hard for people. Genuine ambiguity has to be annotated. When all return paths share one type, the return type may be left to inference.

What decides: for variables, the first view calls itself a personal preference and accepts inference, or a mixture, especially where the type is unimportant. The second asks whether a person can infer the type as readily as the compiler. For a variable whose type is plain from its initializer, the two give different answers, and nothing here separates them. For a return type that all paths share, the signature rule in "Start here" asks for it written out and the second view lets it be inferred, and nothing here separates them either.

### Disputes that reach in from other topics

- **Casts and type inspection over classes you control.** One view finds a cast useful when the programmer knows something the compiler does not. Another selects behavior through interface dispatch wherever the classes are yours, and confines type inspection, casts included, to the application's edge. [Conditionals and polymorphism](conditionals-and-polymorphism.md) sets out both, under casts and type inspection.
- **Types between your own services.** One view has sender and receiver share a single set of types, so that the compiler's knowledge survives the call. Another translates through an adapter by default, most of all when the other code lives in a different repository or deployment pipeline. [Translation at boundaries](translation-at-boundaries.md) sets out both.

Nothing here separates the sides of either.

## Exceptions and language notes

- **Java.** For a binary method, one whose argument is a second object of the receiver's type as in a comparison, give the interface a type parameter that stands for the argument's type and has the interface as its bound, following `Comparable<T>`. The alternatives, an `Object` parameter or one of the interface type, both need a run-time type test followed by a downcast. Nothing in the language makes implementers pass their own class as the type argument, so the pattern depends on their cooperation. An object returned with a resource inside implements `Closeable`, and the automatic resource management statement asks for `AutoCloseable`.
- **No automatic cleanup.** In a language without it, the cleanup still has to happen when an exception is thrown.

See also [constructors and required values](constructors-and-required-values.md) for checks made at creation, [value objects and primitive obsession](value-objects-and-primitive-obsession.md) for wrapping a primitive, and [invariants, validators and aggregates](invariants-validators-and-aggregates.md) for invariants in general.
