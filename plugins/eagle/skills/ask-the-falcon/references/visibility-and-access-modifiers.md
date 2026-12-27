# Visibility and access modifiers

## The decision

- Public, internal, protected or private?
- How much should a module or a library expose?
- Should this helper method be visible?
- Should visibility widen so that a test can reach the code?

## Start here

The guide records no dispute about these rules. Where other advice limits a rule, the bullet says so.

- **Start from the strictest modifier that works.** As far as you can, classes, methods, fields and properties each get the most restrictive access they can function with. Anything outside the published interface is private, and clients use public methods that were put there deliberately. A helper that the project calls and tests only indirectly can be internal. Reading a property and writing it may have different access levels. Whether a test justifies wider access is the dispute below.
- **Private fields keep the representation free and the invariants local.** With its fields private, and not handed out again through accessors, a class may swap its internal representation and no client of the public interface notices. Since changes to private data come only from the owning class, checking an invariant means reading one class. A member belongs behind `private` whenever making it public would open a way around the checks guarding it. Privacy is per class, not per object: code in a class can see into other instances of that class.
- **Expose what callers need.** Withholding something that code outside the module requires is the opposite error to exposing too much. At any scale, function, class, module or service, a component reveals the necessary minimum and keeps its implementation to itself, and two parts of the code that are only loosely related share correspondingly little. Better a module that tunes itself than one that publishes the knob. In a web application, the service layer gives the controller what the user requested and no more, picks or merges model fields through a view when that is called for, and holds back anything the client is not meant to see.
- **Keep a library's public surface small.** A class becomes public only when the library's users need it, since each public declaration is a promise of future compatibility. It is a tradeoff: with nothing public the library is unusable, and practical constraints sometimes push more into the open than you wanted. Internals may change as long as the published contract holds.
- **Support methods are private by default.** Public members are much the more expensive kind to maintain, since each one calls for a documented contract, checks on its preconditions, and tests. An exception can be made for a simple read-only method that does no harm and has trivial preconditions or hardly any, provided clients could not get the information otherwise or the method has other uses. Whether a test justifies making one public is the dispute below.
- **Hide methods that depend on order or setup.** Make a method private when it is sensitive to invariants, relies on setup, or works only as one step of a fixed call sequence and could otherwise leave the object inconsistent. A helper that no legitimate outside caller needs is private as well. Look again at any of these when relocating behavior produces a legitimate outside caller. It is an open question whether an order-dependent step deserves its own method: the name explains the step, yet the method can now be invoked out of context. Extracting it is the choice that favors clarity.
- **Avoid protected variables.** Related concepts belong together in a single file, whereas a protected variable splits its declaration from its use across two classes. A final class has no use for protected members. One abstract class under [inheritance and composition](inheritance-and-composition.md) makes a field protected all the same, for efficiency, and that topic sets out the dispute.
- **Narrow a method to its intended callers.** If a method is meant for a few classes, restrict it to them as far as the language permits.
- **Treat widely visible mutable fields as a hazard.** A mutable field with package-level visibility can be altered by any object in the package. Ask whether it could be private, final, or both. First find out whether other code does modify it, and whether that is intended. Code that depends on the mutation will have to change, so do this as a refactoring of its own, separate from the task at hand.
- **A service container exposes entry points only.** The container's public methods hand out entry points and nothing else, while the wiring of their dependencies is private. The conditions: the entry points are controllers, the service graph is immutable, and none of the services uses the container as a locator. One dependency can be shared by several branches of the graph.

## Where schools of thought differ

### Widening visibility for a test

- **Test through the public interface** protects the API from callers it was never meant to have. Raising a private function's access just for a test is to be avoided, and so is a getter that exists only so a test can inspect how an object was built or modified. Drive the behavior from the public operations already there. Marking a public function "for tests only" in a comment stops nobody from calling it.
- **Package-private for testing** protects the same API while giving complex private logic a test of its own. Raise the method's visibility one step, to package level, and stop short of public, because clients can call anything public, whatever its annotation says, and maintenance gets dearer. Tests must then sit in the method's package. On this view either approach is correct, and the public API is often a sufficient route for the test.
- **Coverage first** protects test coverage, which it ranks above encapsulation. Encapsulation serves understanding and is not a goal by itself, and an oversized class tends to conceal more than it should. If tests and encapsulation conflict, the tests win, and better encapsulation frequently follows afterwards.

What decides: the first view asks whether the public operations already present can drive the behavior. It stays pragmatic: side effects and similar important behavior may sit outside what engineers regard as the public API and must be tested regardless, which can mean working with dependencies. It also grants a getter as soon as some other client needs the data. The second asks whether the private logic has grown complex enough to deserve a test of its own. The third names no condition other than a conflict between the two aims. For private logic that public operations reach only with difficulty, the views give different answers, and nothing here separates them.

## Exceptions and language notes

- **DTOs** may make their data public.
- **Nested classes.** A nested class is already confined by the class around it. Inside a private class, a private nested one for instance, modifiers on fields and constructor serve no purpose.
- **Reflection.** ASP.NET locates endpoints by reflection, and they must be public for that.
- **Java.** A method can be limited to selected classes by moving them into their own package and declaring the method package-visible. This hides it only partly, since Java has no way to open a member to exactly one other top-level class.

See also [encapsulation and accessors](encapsulation-and-accessors.md) for getters and setters, and [representation exposure and collections](representation-exposure-and-collections.md) for what a public method may return.
