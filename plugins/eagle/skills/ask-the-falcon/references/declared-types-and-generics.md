# Declared types and generics

## The decision

- Which type should this parameter ask for?
- Should this variable or field be declared as an interface or as the class it holds?
- Which collection type says what this collection is?
- Should this code be generic, and from when?
- What must a type parameter be able to do?

## Start here

These hold whichever school you follow.

- **A parameter asks for no more than the function uses.** In a signature, choose the more general representation as long as it still helps the caller: a list interface ahead of one concrete list class, and never the root object type. Within a hierarchy, pick the level at which the behavior the function calls is available. For behavior all subtypes share that is the common parent, and a particular subtype is named only when the function needs something that subtype alone has. Among collection types, take the one with the least functionality that serves: something enumerable for going over the items in sequence, something with a count when the count is read repeatedly. This rule is about how general a representation is. A method whose argument is a second object of its own kind, and the choice of a narrow value type, are separate questions, treated under [type-driven design](type-driven-design.md) and [value objects and primitive obsession](value-objects-and-primitive-obsession.md).
- **Loop over an iterable, not over one data structure.** Logic that could run over any data structure is written against an iterable or an iterator, so traversal is not built into the function, and ordinary element loops take an iterable as input. An operation that changes structure, rewiring a singly linked list for example, has no need to generalize. A data structure, for its part, implements the iterable interface of the language, and a single structure can offer several orders of traversal through different iterators. An algorithm written generically asks for the weakest iterator that supports it at the complexity it requires. One pass of reading or writing is enough for linear processing. Changing elements in place needs writes, traversing more than once needs an iterator that can be cloned, reversing needs an iterator that moves backward, and for binary search the iterator must jump in constant time. The more an iterator can do, the fewer data structures offer it.
- **Let the collection type state the intent.** Settle two things: may the collection hold duplicates, and does order matter? A set tells the reader that the elements are unique and unordered, and declaring the same field as a list conceals it. Where order follows from the content of the elements, a sorted set may be the answer.
- **Standard collections before plain arrays.** A resizable list or a hash set grows without help, works with generics and reads better, being at a higher level of abstraction. An array with a fixed bound risks either failing or wasting space. The notes below list where an array is still right.
- **Use generics when the code does not care what the other type is.** The sign is code that refers to another type without depending on anything about it. It fits where the solution carries over readily to other data types and the language has generics or templates. Whether to make something generic while only one type exists is the second dispute below.
- **Say what a type parameter must be able to do.** Where generic code, a function or a data structure, relies on something its type argument can do, constrain the type parameter accordingly, through an interface. Generic data structures mostly need no constraint. Algorithms more often do, ordering or rendering for instance. Alternatively, the caller can pass the operation in as a function.

## Where schools of thought differ

### The declared type of a variable or field

- **The type it was created as** protects the reader from wrong conclusions. A variable declared as the list interface, while holding an array-backed list, can mislead about performance and thread safety.
- **The most general type that does the job** protects the surrounding code from a change of implementation, and keeps polymorphism and substitution open. A field is declared with the most general interface that serves, a set say, and assigned an instance of a concrete class such as a hash set, so that nothing else in the class changes when the implementation does. One form of this view extends this to variables, properties, parameters and return values alike, wherever an interface can be used.

What decides: the first view speaks of variable declarations and names no condition. The second requires that the interface really does the job, and is applied where it can be. The form that extends it also rejects the root object type as a lazy way out: an endpoint, for example, returns the framework's general result type, wrapped in a task when asynchronous. For a private field or a local variable that holds a concrete collection, the two give different answers, and nothing here separates them.

### Generic before a second type exists

How much generality to build before a need has shown itself is argued under [YAGNI and extension points](yagni-and-extension-points.md) and [general and special-purpose code](general-and-special-purpose-code.md). The rule below comes from the side that builds this kind early. The generics bullet above puts code that does not care about the other type on the same side, whatever kind of code it is. It protects a data structure from a needless tie to one element type, and from being copied once per type. The other side waits for the need to show, as those topics set out.

- **A data structure is generic from day one.** Do not bind it to one element type while waiting for a requirement that names a second. This applies where the element type is incidental: the structure looks after how the data is laid out, what shape it has, and the operations that preserve that shape.

## Exceptions and language notes

- **When an array is right.** Plain arrays remain the choice under severe memory constraints, where cache locality matters, or on a limited runtime. Another view finds arrays suited to local collections of fixed size that stay inside one function, as [representation exposure and collections](representation-exposure-and-collections.md) records.
- **Memory-optimized code.** The view that picks a collection type for its intent gives that up in a version tuned for memory. There a list is used, duplicates are prevented by other means, and the result is admitted to be less readable.
- **Null as the sign for empty.** When a generic type uses a null result to mean "nothing here", it cannot also store null values without ambiguity. Consider whether null elements must be allowed, and if they must, add a query such as `hasNext()`.
- **Hash keys.** A key type needs hashing, which calls for a constraint unless the language provides hashing for every type.
- **C# collection interfaces.** `IEnumerable<T>` serves sequential access and `ICollection<T>` reading the count repeatedly. LINQ may already get a cached count by way of `IReadOnlyCollection<T>`. `IReadOnlyCollection<T>`, `IReadOnlyList<T>` and `ISet<T>` meet other requirements.

See also [interfaces and dependency inversion](interfaces-and-dependency-inversion.md) for typing a dependency, [representation exposure and collections](representation-exposure-and-collections.md) for the type a method returns from a collection it owns, and [type-driven design](type-driven-design.md) for making types carry meaning.
