# Name length, abbreviations and redundancy

## The decision

- How long should this name be?
- A long name, or a shorter name with a comment?
- Is an abbreviation or a single letter acceptable?
- Which words in the name add nothing?

## Start here

The guide records no dispute about these two rules. The first bullet names the affixes that are disputed.

- **Leave out words that carry nothing.** A generic noun added to a name is dropped, and so is type information, Hungarian notation included. A member does not say its class's name again: a field name holds what distinguishes the value, a monthly salary on an employee, and is neither a bare letter nor the class name once more. Where every instance of a class is valid from the moment it is constructed, a class standing for a validated value has no "valid" in its name. [Naming conventions and affixes](naming-conventions-and-affixes.md) has the affixes that are disputed: an interface prefix that a convention calls for, and the `Async` suffix.
- **Lose the affix once the members have a class.** Members that shared an affix and now live in a class of their own drop it, so a player's x coordinate is simply x. This is not always possible. Simplify only where what remains still says what is meant. If the shortened name collides with an existing one, the existing one is renamed or a namespace is used.

## Where schools of thought differ

### A long name, or a shorter name and a comment

- **Long names over comments**, from the small-functions school, gives no reason. The smaller a function's scope, the longer its name: long for a private method, short for a global one, and the same rule holds for classes. With variables and properties it runs the other way, and length rises with scope. A function's name is a verb, alone or in a phrase, which [method names, getters and commands](method-names-getters-and-commands.md) disputes, and its name hides the implementation. This view would sooner have a long name than a comment.
- **Shorter names with comments**, from the deep-modules school, protects against cryptic names. A precise name is better than a very short one: a word for a count is clearer than the letter n. But a long method name doing a comment's work is cryptic all the same, and tells the reader less than a comment written well. This view finds long names awkward and would pair a shorter name with a comment that describes. A short, clear predicate name is fine.

What decides: a related form of the first view makes frequency of use the criterion. The most frequently used names are the shortest ones, since familiar operations need less explaining, and a method that is seldom called can have a long name. Another view wants a name no longer than clarity needs, justifies a longer one where it avoids ambiguity, and does not list each step of the implementation in a function's name. On a public function called all over the codebase the two views agree, and its name is short, though the view under [descriptive and precise names](descriptive-and-precise-names.md) that has a name say more the farther away its uses lie would give it more words. They differ on a private method, seldom called, whose purpose takes several words: the first view, in both forms, gives it a long name, the second view a short name and a comment, and nothing here separates them. [Comments and self-documenting code](comments-and-self-documenting-code.md) argues when a comment is due.

### Single-letter names

- **Wherever custom makes the intent clear** gives no reason beyond the reader's needing nothing more descriptive. A single letter is fine where custom and context make the intent clear: array indices, a horizontal coordinate, the two parameters of a simple comparator and a type parameter are its examples. The comparator, unlike its parameters, has a longer name, and letters picked arbitrarily hide the purpose of a field or a calculation.
- **Loop variables and coordinates only** gives no reason. A variable gets a single-letter name only as a loop variable or an obvious coordinate, and other variables get descriptive names.

What decides: both views allow the loop index and the coordinate. A type parameter is no variable, and a single letter for one is not disputed here. Other advice stands beside the first view: one view finds a very short name fine while all of its uses are in view, under [descriptive and precise names](descriptive-and-precise-names.md), and the long-names view above lets a variable's name grow with its scope. For a comparator's parameters, and for any other customary letter outside loops and coordinates, the views give different answers, and nothing here separates them.

### Abbreviations

- **Consistency first** protects against mistakes, which are less likely when names are used consistently. This view dislikes abbreviated class and method names, and grants that abbreviations can be acceptable if their use is consistent.
- **Only the well known** gives no reason. Words in names are not abbreviated or shortened. Well-known initialisms and abbreviations are acceptable, and so are conventional short forms whose role is clear, while nonstandard abbreviations are not used.

What decides: for an abbreviation that is a project's own and is used consistently, the views give different answers, and nothing here separates them.

### What the types already say: advice from one side

This advice applies in statically typed languages. The order of communication is distinct types first, method names second and comments third. Whatever a type can say is left out of the name, since names go stale while the compiler checks types. A method's name does not restate its types, and is spent on what a reader could not work out from them. To test this, hide the method name and read the types along with the enclosing type's name. A name that encodes return behavior, the kind that ends in "or null", breaks when the behavior changes. A `void` method without parameters depends entirely on its name.

Other views put more into a name: [method names, getters and commands](method-names-getters-and-commands.md) has the lookup whose name signals whether a result is promised, [naming conventions and affixes](naming-conventions-and-affixes.md) the `Async` suffix, and [descriptive and precise names](descriptive-and-precise-names.md) the name that shows an assumption or a side effect. Nothing here separates them.

### A shared affix becomes a namespace: advice from one side

Classes with a common prefix or suffix are grouped in a namespace or a package and lose the affix they shared. Which mechanism depends on the language and the team: Java has packages, C# namespaces, TypeScript namespaces or modules. Grouping is done before the affix is removed, so that a short name does not collide with another, a built-in class for instance, and where no namespace is practical, a suffix that distinguishes the classes can settle the conflict. Where the dropped affix names a role in a design pattern, this goes against the view under [domain and caller vocabulary](domain-and-caller-vocabulary.md) that keeps the pattern's word.

See also [magic numbers and named constants](magic-numbers-and-named-constants.md) for a unit in a name.
