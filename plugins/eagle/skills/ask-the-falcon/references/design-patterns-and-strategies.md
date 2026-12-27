# Design patterns and strategies

## The decision

- Does a design pattern fit this problem?
- Should this varying behavior become a Strategy?
- A one-method class, or a function?
- Should classes that differ only in constants be merged?

## Start here

These hold whichever school you follow.

- **A Strategy carries variation, or keeps shared behavior in step.** Moving code into a strategy of its own introduces variation that the code needs now, or unifies behavior that has to stay in sync across several classes. Once finished, a strategy seldom gains methods, so new behavior means a new strategy. That sets strategies apart from classes made out of type codes, which represent data and do gain many methods. Three disputes touch this rule. Whether a strategy of one method is a class or a function is the second dispute below. Whether variation that is only expected justifies a strategy is argued under [YAGNI and extension points](yagni-and-extension-points.md). Whether a strategy gets an interface before a second implementation exists is argued under [interfaces and dependency inversion](interfaces-and-dependency-inversion.md).

## Where schools of thought differ

### How readily to reach for a pattern

- **Where it fits** protects against over-application, which it names as the risk patterns carry. Use a pattern with care and only where it suits the problem, and where a custom approach would be cleaner, do not bend the problem to fit a pattern. This view still recommends knowing the patterns, since used well they make code easier to maintain.
- **Whenever possible** protects the reader. It takes for granted that most developers know the standard patterns, so a pattern tells the reader what kind of code they are looking at.

What decides: the first view judges fit by context, because a proven pattern can be unsuitable in a different setting, as a singleton can be in multithreaded code, for which [global state, statics and singletons](global-state-statics-and-singletons.md) has the conditions. It weighs the pattern's flexibility, the complexity of implementing it, its maintenance and its performance. The second view was given as general advice on readability and leaves the architectural caveats aside. For a problem that a pattern could solve and a custom approach would solve more cleanly, the two give different answers, and nothing here separates them.

### A one-method class, or a function

- **Plain functions** protect brevity. When a strategy, a factory, a decorator or an expression comes down to one function, a function type with ordinary functions does the job, in place of an interface with classes that implement one method each. The shorter form is enough in most cases.
- **Whichever reads better** protects the team's ease of reading. For refactoring, a higher-order function and an object that has one method are the same thing, with the same coupling, and an object that has fields corresponds to a closure. The team picks the form it reads more easily.

What decides: the first view needs first-class functions whose signatures are compatible. It keeps the interface and classes for an algorithm that needs several functions or holds state, though simple state can live in a closure, and it presents functions as better in some cases and not as a replacement for object-oriented design. The second applies wherever the language offers both forms. For a stateless strategy of one function, the first names the function and the second leaves it to the team, and nothing here separates them.

### Advice from the fewer-classes side

The dispute between many small classes and parts kept together is set out under [class size and Extract Class](class-size-and-extract-class.md). The advice below comes from the side that keeps parts together, on the argument that having fewer classes usually reveals more structure. The other side, which finds more and smaller classes beneficial, does not give it.

- **Merge classes that differ only in constants.** Classes whose only differences are methods returning constants become a single class whose constructor sets a field. The set of constant methods that tells them apart is the basis. Keep it as small as you can, with the number of classes minus one as the upper limit, and make the remaining methods equivalent first. The underlying behavior should be converging and similarly stable. Merging often brings a hidden type code to light, so check for one, and replace it with classes.

See also [YAGNI and extension points](yagni-and-extension-points.md) for patterns added for future extension, [decorators, wrappers and adapters](decorators-wrappers-and-adapters.md) for those two patterns, and [class size and Extract Class](class-size-and-extract-class.md) for Chain of Responsibility.
