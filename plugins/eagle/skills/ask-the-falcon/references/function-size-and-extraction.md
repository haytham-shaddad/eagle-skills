# Function size and extraction

## The decision

- Is this function too long?
- Where should it split, and what makes a piece worth extracting?
- Should the top-level function only coordinate?
- When should an extraction be undone?
- Should this lambda become a named function?

## Start here

These hold whichever school you follow.

- **Name a piece for what it does, not how.** The name tells the reader at the call site what happens, so that opening the body is optional. A unit conversion, for example, becomes a named function, and its coefficient stays inside. An "and" or an "or" in a name is a reason to look again at the function or at the name. It proves nothing alone.
- **Pick candidates with a clear purpose.** A good candidate does one small cohesive thing, passes few values in and out, and depends on little of its class.
- **Don't game the length.** Never pack statements together to meet a limit. One dense line can be worse than ten clear ones, though a line count that keeps rising can warn of overcomplication or missed reuse.
- **Read the signals.** Blank lines between groups of statements, a comment that introduces a block, nested branches that don't end in a return, work unrelated to the function's main job, and work that could be deferred to a background job each mark a candidate. For nested branches, separate the computation from the action that follows, and the nesting often disappears. When every branch already returns, restructure to return early.
- **Cut along the control structure.** Extract a condition apart from its body when the control flow itself is tangled, and together with it when the steps read better as a sequence.
- **A smaller step can be enough.** A hard expression, or one that repeats a computation, becomes named local variables, which is the extract variable refactoring. So do the parts of a hard decision. A hard condition can also become a Boolean function, or move to the object whose state it checks. Turn a local variable into a query method only for an expression that is complex or appears more than once, and keep the local when a mutation in between would change the result.
- **Keep together what must happen together.** When calling one part alone would break an invariant, as in a bank transfer, expose one operation.

## Where schools of thought differ

### How small a function should be

- The **small-functions school** protects the reader's ability to take in each function at a glance. Where a fragment takes effort to understand, it extracts the fragment, and it goes on until no meaningful extraction remains. Its functions run to a few lines, do one thing each, and keep to a single level of abstraction, with each callee placed after its caller in call order. Its test is that a function body reads like one short sentence. In one form, a public function does no work of its own: it calls private steps and reads like a narrative, even when there is only one step. Elsewhere in the school, a function that composes others may keep a loop or a condition, and one task may take several operations. When unsure, it extracts, on the view that one function too many costs less than one too few and that function boundaries reveal the classes hiding in the code.
  - Its strictest form allows about five statements, makes an `if` the first and only thing in its function, and lets a function use an object or hand it on, never both.
  - Others set a budget tied to what one reader can hold at once: one screen, a box of 80 by 24 characters, about seven things going on at each level of zoom, or a cyclomatic complexity of seven. Some of these numbers are openly arbitrary. The value lies in a consistent limit, kept by refactoring before crossing it. One automated gate simply rejects a function longer than 20 to 30 lines.
  - The school grants that extraction can be overdone, that a function which only delegates or whose name repeats its body should be inlined unless it hides low-level operations, and that a team at ease with functions of 20 lines can keep them.
- The **deep-modules school** protects the reader from assembling one operation out of fragments. It wants a function to do one thing in full. It treats length as a signal and not the defect: some long functions are fine, and a long function with a simple signature is one of them. A piece must stand alone: the caller treats it as one operation, and its body reads without the caller's context. A helper whose details the reader still has to follow adds nothing, whatever a complexity metric reports. Flipping back and forth between two functions, known as conjoined methods, is its warning sign. It still extracts a tiny piece that joins several details into one concept.

"One thing" is open to interpretation, so it settles little by itself. A data-access function can follow it strictly, and a service that coordinates several operations more loosely.

What decides: how much the piece shares with the rest of the function.

- A block that shares no local variable with the rest, takes few values in and hands few back reads alone. Extracting it meets no objection here.
- Blocks that read and change the same locals do not come apart at their borders. The deep-modules school keeps them whole, separated by a comment. The small-functions school calls it a judgment call and grants that a severely entangled extraction may not be worth doing. A third option turns the shared locals into fields of a new class, a method object, on the view that a large function often hides such a class.
- Between those two, nothing here decides. The small-functions school extracts and accepts a little entanglement, and the deep-modules school keeps the function whole.
- Few pieces, a piece unlikely to be replaced, and little value in testing a piece alone each favor keeping the code together.
- For a simple feature, a top-level function may mix steps with detail, though infrastructure code stays separate even then. The coordinate-only form pays once business rules grow.
- Small functions work only where names can be trusted. With trusted names, a reader follows the caller without opening the callees.

### Lambdas

- One view protects a single implementation of each piece of logic. It uses an anonymous function only where one is required or where the logic appears nowhere else, and writes a named function as soon as two places need it.
- The other protects brevity. It accepts an anonymous function for short, one-off, self-explanatory logic, where a name would add little. It names logic that is obscure or likely to be reused, and considers a name once a lambda passes two or three lines.

What decides: reuse. A short, clear lambda whose logic appears once can stay. Logic that two places need gets a name. Moving a large lambda into one large named function solves nothing.

## Exceptions and language notes

- **Code without tests.** Extract chunks of two to five lines with an obvious name, and favor the extraction with the fewest values passing in and out. A method object lets a test sense what used to be local variables.
- **Language.** Size is relative to the language. A length that is ordinary in C# is far too long in Haskell or F#. Where a language requires declaration before use, the callee comes first.
- **Exhaustive switches.** A switch that relies on the compiler's exhaustiveness check can exceed a strict line limit. An `if` with its `else if` chain is one unit, extracted whole.
- **Error handling.** Failure handling may fill most of a function whose happy path is short.
- **Resources.** Extracting every database operation into its own function can cost one connection per function. One form of the small-functions school accepts that price and grants that others may not.
- **Helpers with a hidden contract.** A helper that is valid only at one point in a sequence can be called in the wrong context. Extract it when clarity matters more than that risk.
- **Awkward extractions.** Assignments to several variables, or a return on some paths but not others, make an extraction awkward. An early validation can stay where it is.

See also [parameters and flags](parameters-and-flags.md).
