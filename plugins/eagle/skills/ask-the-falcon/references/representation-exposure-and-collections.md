# Representation exposure and collections

## The decision

- May this method return the internal collection, array or map?
- Copy, read-only view, iterator or separate structure?
- May an internal object be passed to code I do not own?
- How much control over private storage may a public operation give?

## Start here

These hold whichever school you follow.

- **Hide the representation, because it is the part that changes.** Keep internal data structures out of the interface wherever you can. A `getParams()` method that hands back the map a class stores its parameters in gives the representation away. Lookup methods such as `getParameter(name)` and `getIntParameter(name)` conceal the map, and the type conversion with it.
- **Callers do not modify what the object holds.** A public method does not hand out a mutable internal object or collection itself, and a collection is not swapped wholesale through a setter. Framework beans, below, are the exception. When clients need the contents, give them something they cannot use to change the original. Which form to use differs by school, as set out below.
- **A private mutable field is not an argument either.** When handing the field to other code would reveal the structure inside, or let that code break an invariant, as with a stack's backing array, pass `this` in its place.
- **Watch for operations that give control away.** Too much is exposed when a public operation leaves callers in almost full command of the private storage. A mutator that takes an index is an example, though technically it is no setter. Relocate the code that calls it into the owning class. After that the mutator can become private, or go, where that is feasible.
- **Be careful with stateful objects handed to code you do not own.** Take an HTTP client you have tuned and pass it to a callback: the callback may reconfigure it beyond your component's control, or exhaust resources that the main workflow depends on. Writing down your assumptions is where to begin, and it does not stop misuse.
- **Arrays stay mutable.** A property without a setter does not make the array behind it read-only. Arrays are for local collections of fixed size, kept within a single function.

## Where schools of thought differ

### A copy or a read-only view

- **Returning a copy** protects the internal state by giving the caller an object of its own, so nothing the caller does reaches the original. It is the simple option. The copy may be an immutable collection, or a separate structure that holds only what callers need.
- **Returning a read-only view** protects the state without copying and without misleading anyone. The view is cheap and cannot be written through. A copy takes time proportional to the collection's size, and a caller may assume that editing the copy edits the object. Returning a list view gives tests the most to work with. The price is an API tied to a rich return type, which makes the representation harder to change later. An iterator over the elements that is read-only, with `remove` switched off, promises less than a list. In place of an array, a public member exposes a read-only collection interface, picked according to the operations callers need.

What decides: the view's side prefers it to a copy outright. Copying a large object, or copying often, can be costly. Neither side names a point at which it gives way, so nothing here separates them.

## Exceptions and language notes

- **Framework beans.** Some web frameworks need a mutable bean and are the only callers of its accessors, through their serialization code. Copies there are needless boilerplate.
- **Java.** A list-returning getter should preferably return an immutable collection.

See also [immutability and defensive copies](immutability-and-defensive-copies.md) for protecting what an immutable object holds, and [encapsulation and accessors](encapsulation-and-accessors.md) for getters in general.
