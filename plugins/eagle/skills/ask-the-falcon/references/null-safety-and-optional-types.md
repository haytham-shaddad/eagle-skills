# Null safety and Optional types

## The decision

- How does a signature show that a value may be absent?
- A nullable type of the language, or an Optional, Maybe or Option type?
- Which members and results get declared as possibly absent?
- What can be done in legacy code that uses null everywhere?

## Start here

These hold whichever school you follow.

- **Show a possible absence in the type.** Let the static type system distinguish a reference that may be null from one that may not. When the return type shows that there may be no value, the caller has to handle both cases. A plain null return conceals the fact that there may be no result. Less defensive code is the benefit named. Scala's Option and Java's Optional put a missing result into the return type in this way, and in Kotlin nullability is part of the type system itself. Which construct to prefer where a language offers a choice is the dispute below.
- **Check before use.** A value marked as possibly absent is checked before it is used. With an Optional, clients have to test whether a value is present.
- **Make optional only what is truly optional.** Only the members that really are optional are declared as possibly absent. A required property is not made optional merely to quiet a compiler warning about initialization. In C# this goes with turning nullable references on, as the note below describes.
- **Annotate legacy code.** Legacy Java code may use null widely, and you may not want to rewrite it around Optional. There, nullability annotations on parameters and on return values (`@Nonnull`, `@Nullable`, `@CheckForNull`) tell readers and static analysis which values can be null. Put them in as you read through the code. A null in such code may stand for an error as easily as for no match.

## Where schools of thought differ

### The language's nullable types, or a separate optional type

- **The language's nullable types** protect callers through the compiler, which catches a caller that fails to check. Null safety makes a possible absence show in the types and prevents unsafe use. Where a result may be absent, the function's return type is nullable, and no sentinel such as -1 or 0 is used. Null, through a nullable type, signifies an optional value, and an empty string does not. Where the language supports nullable types, they are preferred to a `Maybe<T>` or `Option<T>` written in-house.
- **A separate optional type** protects the type's own domain, by keeping "no value" out of it. A value that may be absent gets an optional type distinct from the value's own, or a union type that includes undefined, and not a nullable reference, and callers have to check it before they use the value. A related form uses an Optional return type for missing information where the language has one and the absence means something.

What decides: the first view rests on compiler checks. It is stated for C# from version 8.0, since earlier versions gave no such assurance, and for languages where null safety is supported and can be turned on. Its forms fall back on an optional type where safe nulls are unavailable: one finds the extra verbosity usually worthwhile, and another makes null an illegal value to return and uses Maybe. On this view an optional value is allowed to be null, so no guard rejects it, omitting an argument can be signified by a null default, and an empty string may carry a legitimate meaning of its own. The second view applies when reporting the absence is all that is needed, as when a parse reports failure without throwing, and lets a nullable representation sit inside the wrapper. For a language that offers checked nullable references and can also express an optional type, the views give different answers, and nothing here separates them.

## Exceptions and language notes

- **C#.** Nullable reference types arrive with C# 8 and are enabled for a project or for a single file. Enabling them for the whole project is recommended for new projects, and existing code can move to them gradually. The same `?` notation serves nullable value types. The compiler may issue warnings and not errors, and a caller can still cast nullability away on purpose. Code that is called from outside, a public library for example, still needs explicit null checks.
- **A property that cannot be set in a constructor.** A non-nullable property with a setter may be given `null!` as its starting value, provided the code guarantees that it is initialized immediately. This is a fallback for when constructor initialization costs more effort than it is worth, or when a library, Entity Framework for one, insists on settable properties and a default constructor. The team must be reliable about initializing such properties at once, and it accepts the risk.
- **Java and Scala.** Scala has Option. On Java 8 or later use `java.util.Optional`, and before that Guava's Optional.
- **C++.** The standard optional type lacks support for references, which complicates returning some objects.
- **An optional container in an object-oriented language.** A Maybe or Option container relies on polymorphism, and generics are the preferred way to build it.

See also [null returns, Null Objects and empty results](null-returns-null-objects-and-empty-results.md) for whether to return an absence at all and for the one case where an empty string serves, [null checks and guard clauses](null-checks-and-guard-clauses.md) for checking arguments, [type-driven design](type-driven-design.md) for making invalid states unrepresentable, and [constructors and required values](constructors-and-required-values.md) for required properties.
