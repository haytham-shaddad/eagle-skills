# Comments and self-documenting code

## The decision

- Does this need a comment, or clearer code?
- May a comment say what the code does, or only why?
- Should a commented block become a method named after its comment?
- When is a comment deleted?

This topic is about comments inside the implementation. Comments that state a contract for callers are under [documentation comments and contracts](documentation-comments-and-contracts.md).

## Start here

The guide records no dispute about these rules. Where other advice limits a rule, the bullet says so.

- **Make the code clear before explaining it.** A comment on the implementation is for the moment when the code is already as clear as it can get.
- **The reasons go in a comment.** Comments explain why the code exists, why a decision was taken, with its business reasons and the choices made, and why the code is the way it is, above all where a corner case defeats the simpler approach. Readable code explains the implementation and does poorly at explaining reasons, so the comment is for reasoning that refactoring alone cannot convey and for whatever no name can say. The comment may link to fuller documentation. Requirements and tests can record the behavior expected, but they do not explain why the implementation was chosen. Whether a comment may also say what the code does is argued below, along with the cases in which such a comment is kept: low-level tricks, summaries and invariants.
- **No implementation comment repeats the code.** An implementation comment that says again what self-explanatory code says is not written, and one that exists is deleted. Redundant descriptions are avoided. A documentation comment on a public member is another matter, argued under [documentation comments and contracts](documentation-comments-and-contracts.md).
- **A comment is kept current or removed.** Comments need maintenance and fall out of date. A useful one is kept up to date, a useless or neglected one is removed, and newcomers are considered before one is deleted. Since a comment may be overlooked, code does not depend heavily on comments to prevent misuse.
- **A name goes stale as a comment does.** A name that took a comment's place has to be kept up to date just as the comment would. A stale name does as much harm as a stale comment, so swapping implementation comments for names does not take the risk away unless coding discipline and processes back it.

## Where schools of thought differ

### A comment on a block, or a method named for it

- **Self-documenting code**, the small-functions school's answer, protects the reader, who gets the explanation and is spared the detail: an extraction explains the code and hides it at once. The code and the names of its methods explain the logic. A comment that narrates steps, describes a block or explains what a block is for gives way to a method with a good name, called in its place. The block is extracted, the method takes its name from the comment, and every method name then does a comment's work. Line-by-line comments on what the code does are replaced by descriptive names and by helper functions that are well named. Classes, functions and variables get descriptive names, for which comments are no substitute, and a comment is written only when someone will need the explanation.
- **Comments as part of the design** is the deep-modules school's answer, stated in other topics. It keeps entangled code in one method with a comment between the parts, as [function size and extraction](function-size-and-extraction.md) sets out. It holds that a long method name doing a comment's work says less than the comment would, under [name length, abbreviations and redundancy](name-length-abbreviations-and-redundancy.md), and that good names reduce comments but cannot replace them, under [documentation comments and contracts](documentation-comments-and-contracts.md).

What decides: the first view comes in several forms, each with its own conditions.

- One applies the extraction to an accurate comment that describes a block inside a method. It leaves out documentation consumed by tools, and keeps a comment guarding an invariant that is not local, if no code and no automated test can express that invariant. A long method name troubles it only on a method called often.
- One finds extraction fitting where the block makes one coherent operation, where its contract is clear, or where it would need a comment to explain it. It notes that a helper valid at one point of a sequence only may get called in the wrong context, and keeps the helper separate all the same when optimizing for clarity.
- One finds helper functions fit particularly where the operations give raw data its meaning or hide a low-level mechanism. It grants that for gnarly bitwise logic that cannot be avoided, or for a clever optimization, it may help to have a comment say what low-level code is doing, and that it can still help to document what a parameter or a return value represents. It warns against relying on a distant comment to decipher a cryptic name.
- One says that not all comments are bad.
- One documents code only when necessary, and wants the broad outlines of the logic to be clear even to a reader unfamiliar with it.
- One writes a needed comment as clearly and at as much length as it takes, several paragraphs or diagrams included.

A block that stands on its own, with few values passing in and out, is a candidate for extraction on either view, as [function size and extraction](function-size-and-extraction.md) sets out. For a commented block that shares locals with its neighbors, the views give different answers, and nothing here separates them.

## Exceptions and language notes

- **High-level summaries.** One form of the first view also uses comments for high-level summaries: of what a class or another large piece of code does, of what a parameter is, of what a return value stands for. They are for information that helps a reader assess the code or use it. Which members get such a comment is disputed under [documentation comments and contracts](documentation-comments-and-contracts.md).
- **Public APIs.** Forms of the first view except public APIs and the documentation comments on public methods, which stay. See [documentation comments and contracts](documentation-comments-and-contracts.md).
- **Types in place of comments.** Where primitive types under generic names keep the reader guessing, the types in a signature can say what a comment would. See [type-driven design](type-driven-design.md).

See also [descriptive and precise names](descriptive-and-precise-names.md) and [magic numbers and named constants](magic-numbers-and-named-constants.md).
