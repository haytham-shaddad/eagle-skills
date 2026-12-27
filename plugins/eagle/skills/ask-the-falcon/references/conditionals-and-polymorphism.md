# Conditionals and polymorphism

## The decision

- Should this branch stay an `if` or a `switch`, or become polymorphism?
- May code inspect a runtime type, or cast?
- Classes, an enum, a sum type or a visitor for a set of variants?
- How is a state machine or a feature toggle modeled?

## Start here

This holds whichever school you follow.

- **A lone `if` is a check.** An `if` with no `else` checks something and decides nothing, validation at the top of a method for example. The strictest view below allows it too. Where such an `if` sits in its function is covered under [function size and extraction](function-size-and-extraction.md), and an `if` that returns early under [early returns and control flow](early-returns-and-control-flow.md).

## Where schools of thought differ

### A conditional, or polymorphism

- **Replace conditional with polymorphism, by rule** protects late binding and the compiler's questions. An `if` with an `else` is a decision hardcoded and bound early, and objects behind one interface decide late. So `if` is not used with `else`, the ternary operator included, and `switch` is not used, because a default case keeps the compiler from asking about a new value and fall-through hides a missing break. Behavior is selected by interface dispatch and not by inspecting a runtime type, which covers `typeof`, `instanceof`, reflection and casts. A type code turns into classes: the enum is replaced by an interface and every value by a class, and what the code does for a value then lives with that value.
- **By the kind of change**, the expression problem, protects the code that a change should leave alone. Where the change to come adds types, polymorphism is preferred. Where it adds functions and the set of types is fixed, plain data with a `switch` over it is the better choice, and the object-oriented form is not forced on them. Types that hold domain data, document items or UI widgets say, store that data and nothing else. Serialization, rendering and accessibility go into visitors of their own, and a new operation then touches no element class.
- **When the conditionals multiply** protects against abstraction with no reason and against simplicity kept too long. A couple of `if` blocks are no problem. Once a set of them grows, one per variation, they give way to an interface with one implementation per variation, and simplicity is no ground for refusing an abstraction that is needed.

What decides: the first view chooses between control flow and types by how large and how predictable the coming changes are. Large adjustments are easier in control flow. Type safety, locality, and small changes that line up with existing variation points are what a structure of types is good for. Code that is new or very uncertain, heavily tested new functionality for one, begins as enums and loops, which change quickly, and becomes classes later, and the choice is looked at again as the design settles. The first view offers its rules as tools, not laws, which are sometimes wrong to follow and are not meant to bind production code in every circumstance. It allows an `if` chain that checks a data type the developer does not control, and places such chains at the edges, next to I/O. Type inspection is confined to the application's edge for classes that are not yours; your own get a common interface, and the operations move into them. A `switch` is allowed when it has no default and every case returns, and switches stay at the application's edges. A language that insists on a default rules `switch` out. In TypeScript the default holds an exhaustiveness assertion, a `never`-typed function that supplies no fallback behavior, and the rule also requires that the handling of every value is checked by the compiler. A value that is stored as an index, in a file or a database, gets mapped a single time, by the one switch allowed. Replacing a type code pays when switches or chains of conditionals have the behavior scattered among them and adding a variant ought to be easy, and it is preferred to an enumeration built from a class with a private constructor. Code that never changes is left as it is. The second view tolerates a `switch` or an `if` chain on a type when it appears a single time, lives in a concrete module, the main one for example, creates polymorphic objects and stays hidden behind an interface. Its visitors each handle every kind of element, and one form of this view adds that alternatives of this kind are no replacement for object-oriented programming and win only in some cases. The third view warns that duplication can cost less than a wrong abstraction, and avoids abstracting without a clear reason. It counts repeated conditionals and growing classes as evidence against keeping the code as it is. For a `switch` over an enum in the middle of the application, the views give different answers, and nothing here separates them.

### Casts and type inspection

- **Interface dispatch** is the first view above: no cast and no type inspection on classes that are yours.
- **A cast with care** protects flexibility where values of different types have to be handled the same way. Type information is hidden only there and restored afterwards, and a cast, used with care, is useful when the programmer knows more than the compiler. [Type-driven design](type-driven-design.md) states this view in full.

What decides: for a downcast on your own classes inside the application, the views give different answers, and nothing here separates them.

### Mixed types handled together: advice from one side

This advice comes from one form of the second view. Its shared interface agrees with the first view. Its sum type, its downcast and its switch on a tag do not: the first view keeps casts and switches at the edge. Its shared base class is opposed under [inheritance and composition](inheritance-and-composition.md), by the view that inherits from interfaces only.

- **A sum type for unrelated types.** Values of unrelated types that are passed around or collected together go into a sum type, and no common base class or interface is forced on them. All the types have to be known up front. Using an item takes a cast or a visit function: the actual type is recovered by tracking it and casting, or a tagged variant has one handler for each case. A wrapper does not give the subtyping that a native union has. It is most useful when different combinations recur.
- **A shared base when the common behavior is enough.** Mixed items in one collection can share a base class or an interface when the clients need nothing beyond the behavior the items have in common. Every item has to meet that contract. Getting the exact type back takes a downcast, so the flexibility is weighed against the number of times the original type will be wanted.
- **Visiting a variant.** For a variant whose alternatives are known, a visitor supplies one function for each alternative, and the switch over the tag of the variant is written once, inside a reusable visit function, and not repeated at every use. No accept methods are needed, and no interfaces shared by visitors and elements.

## Exceptions and language notes

- **Feature toggles, on the first view.** A temporary `if` with an `else` is acceptable for a toggle whose flag is read in one place. A toggle read in several places returns an object that implements the selected version's behavior, not a Boolean, and the branches move into version classes before delivery. Removal is scheduled no later than six weeks after the task is closed: the version selected in production is kept and the temporary abstraction goes.
- **Identity predicates.** A type does not keep a separate predicate for each of its possible values. Such predicates are useful for a time while an enum is being replaced. A predicate that means something by itself to the behavior of other objects stays. Where the set of instances is fixed and none is created on demand, comparing identity can be enough.
- **State machines.** A simple state machine needs neither an enum nor a switch: a function stands for each state, and a property of function type holds the current one and is reassigned on a transition, so a new state needs no updates in several places. This fits when all handlers have one signature and no state needs data of its own or explicit transitions. With many states, or data per state, each state becomes a class, the machine is a sum type over the state classes, and the return type of each state's processing method spells out which transitions are possible. That costs more code.

See also [enum values and exhaustive switches](enum-values-and-exhaustive-switches.md), [parameters and flags](parameters-and-flags.md) for a Boolean used as a type code, [class size and Extract Class](class-size-and-extract-class.md) for Chain of Responsibility, and [YAGNI and extension points](yagni-and-extension-points.md).
