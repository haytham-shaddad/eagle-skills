# APOSD 2e full read: working notes (2026-12-15)

Source: owner's PDF `C:\Users\hshaddad\Downloads\John K Ousterhout - A philosophy of software design (2021, JYaknyam Press).pdf`, 21,251,702 bytes. A scan with an OCR text layer; ISBN on its copyright page (OCR) 978-1-7321022-1-7, Second Edition v2.0, July 2021. Some pages' OCR is unreadable; listed under "Unreadable" with what was done.

Positions are paraphrased with page numbers (book page numbers, from the OCR). Check quotes against page images before they enter the skill.

## Ch 1 Introduction (pp. 1-4)
- p.3: incremental design; design is never done; spend some time on design improvements. Context, not a Type/Functions/Names position.
- p.4: ideas apply to functions in non-OO languages and to modules other than classes (subsystems, services). Scope note for the skill.
- Unreadable OCR: half of p.2 and part of p.4. Context only.

## Ch 2 The Nature of Complexity (pp. 5-11)
- p.5: complexity = anything in the structure that makes the system hard to understand and modify.
- p.6: complexity weighted by how often developers touch a part; complexity is more apparent to readers than writers.
- p.7-8: symptoms: change amplification, cognitive load, unknown unknowns (worst). Fewer lines is not simpler when cognitive load rises (p.7-8).
- p.9-10: causes: dependencies and obscurity. A method signature is a dependency (p.9).
- **Names, p.10:** a variable name so generic it carries little information (example `time`) is obscurity; so is documentation that omits units. Same name for two purposes is inconsistency.
- p.10: need for extensive documentation is often a red flag that the design is not right.

## Ch 3 Working Code Isn't Enough (pp. 13-18)
- Process chapter: strategic vs tactical, invest 10-20%. p.15: for each new class try a couple of alternative designs and pick the cleanest. No Type/Functions/Names position.
- Unreadable OCR: last paragraph of p.18.

## Ch 4 Modules Should Be Deep (pp. 19-28)
- p.20: a module is any unit with an interface and an implementation: classes, and also methods and functions, subsystems, services. (Scope: O1 applies to methods too.)
- p.20-21: interface = formal (signature: parameter names and types, return type, exceptions; public methods and variables) + informal (behavior, call-order constraints). Anything a caller must know is interface; informal part usually larger.
- p.22: abstraction omits unimportant details. Two errors: including unimportant details (more cognitive load), omitting important ones = **false abstraction** (obscurity).
- p.23: deep module: powerful functionality, simple interface. Interface is the cost, functionality the benefit. "more, or larger, interfaces are not necessarily better".
- **Functions, p.25:** shallow method example `addNullValueForAttribute(String attribute) { data.put(attribute, null); }`: no abstraction, all functionality visible in the interface; makes things worse. Red Flag: Shallow Module; "Small modules tend to be shallow."
- **Type/Functions, p.26:** classitis; advice "Any method longer than N lines should be divided" (N as low as 10) produces many shallow classes and methods. Small classes add boilerplate and verbose style.
- **Type/Functions, p.27:** interfaces should make the common case as simple as possible; provide the common behavior by default (Java buffering example), and keep any way to disable it cleanly separate (a different constructor, or a method) so most developers need not know it. Effective complexity of an interface = complexity of its commonly used features.
- Unreadable OCR: one paragraph on p.24 (garbage collector example). Context only.

## Ch 5 Information Hiding (and Leakage) (pp. 29-38)
- p.29-30: each module encapsulates a few pieces of knowledge (design decisions) in its implementation, not its interface. Hide more -> simpler interface -> deeper.
- **Type, p.30:** private is not information hiding: getters and setters expose the nature and use of the variables as much as public fields would. Partial hiding has value: information needed by few users behind separate methods.
- p.30-31: information leakage = one design decision reflected in several modules; back-door leakage (two classes know a file format) is worse than leakage through an interface. Fix: merge closely tied small classes, or pull the knowledge into a new class only if it gets a simple interface. Red Flag: Information Leakage.
- **Type, p.31-32:** temporal decomposition: structure follows execution order (read, modify, write classes) -> leakage. "focus on the knowledge that's needed to perform each task, not the order in which tasks occur." Red Flag: Temporal Decomposition.
- **Type, p.33-34:** too many shallow classes (one reads the HTTP request, one parses it) -> leakage, duplication, callers invoke two methods in order. "Information hiding can often be improved by making a class slightly larger." Raise the level of the interface: one method for the whole computation instead of one per step. Limit: not one class for the whole application.
- **Functions/Type, p.35:** `Map<String,String> getParams()` returning the internal map is shallow and exposes representation; callers must not modify it. Better: `getParameter(String name)` and `getIntParameter(String name)`, which hide representation and conversion. Avoid exposing internal data structures.
- **Functions, p.36:** defaults: the library supplies the HTTP version and Date header; a caller-supplied value would leak information. Interfaces make the common case simple; classes should "do the right thing" without being asked. Red Flag: Overexposure: an API for a commonly used feature forces users to learn about rarely used features.
- **Type, p.37:** within a class, design private methods to each hide some information; minimize the number of places each instance variable is used.
- p.37: taking it too far: expose information needed outside the module (e.g. tuning parameters that differ per use); better still, adjust automatically.
- p.38: design modules around pieces of knowledge, not runtime order.
- Unreadable OCR: a few lines on p.34 (URL encoding) and the overexposure red-flag box on p.36 (gist recoverable).

## Ch 6 General-Purpose Modules are Deeper (pp. 39-49)
- Same text as the 2nd-edition extract, read earlier from page images (spot-checked: 6.1 heading, `changePosition` signature, the two red-flag sentences of 6.5). Positions A1 to A7 in the record stand.

## Ch 7 Different Layer, Different Abstraction (pp. 51-60)
- p.51: adjacent layers with similar abstractions are a red flag.
- **Functions, p.52-53:** pass-through method = does little except call another method with a similar or identical signature (TextDocument example: 13 of 15 public methods). Makes classes shallower and creates dependencies. Red Flag: Pass-Through Method. "the interface to a piece of functionality should be in the same class that implements the functionality." Fixes: expose the lower class directly, redistribute functionality, or merge.
- **Functions, p.53-54:** same signature is fine when each method adds significant functionality: dispatchers; several implementations of one interface (drivers) reduce cognitive load.
- **Type, p.55-56:** decorators tend to be shallow (boilerplate, pass-through methods); easy to overuse. Before a decorator: add the feature to the underlying class (if general-purpose, related, or used by most), merge with the use case, merge into an existing decorator, or make a stand-alone class. Wrappers make sense when an external class must fit another interface; rare.
- **Type, p.56:** a class's interface should differ from its implementation; line-oriented API over line storage made the text class shallow; character-oriented insert/delete over line storage made it deeper.
- **Functions, p.57-59:** pass-through variable = passed down a chain of methods that do not use it (cert example). Options: shared object, global variable (problems: two instances, tests), context object (Ousterhout's usual choice), stored as an instance variable in major objects and passed only to constructors. Contexts have global-variable drawbacks; keep their variables immutable.
- p.59-60: every design element (interface, argument, function, class, definition) adds complexity and must remove more than it adds.
- Unreadable OCR: the Figure 7.1 caption (p.54) and two lines of the conclusion (p.59). Context only.

## Ch 8 Pull Complexity Downwards (pp. 61-64)
- **Type, p.61:** "it is more important for a module to have a simple interface than a simple implementation." Most modules have more users than developers. Throwing an exception or exporting a configuration parameter for an unsure case pushes complexity up to every caller.
- p.62: line-oriented text API pushed complexity up; character-oriented API pulls it down.
- **Functions/Type, p.62-63:** avoid configuration parameters; compute values (retry interval from measured response time). Before exporting one, ask whether users can determine a better value than the module can; give reasonable defaults. Each module should solve a problem completely.
- p.63: taking it too far: pull down only when the complexity is closely related to the class's functionality, simplifies the rest of the application, and simplifies the class's interface. Putting UI knowledge (backspace) in the text class is leakage, not pulling down (p.63-64).
- Unreadable OCR: a paragraph on p.62 (arguments for configuration parameters). Context only.

## Ch 9 Better Together Or Better Apart? (pp. 65-76)
- p.65: applies to functions, methods, classes, services. Subdividing adds: more components and interfaces, management code, separation (bad when the parts depend on each other), duplication.
- **Type/Functions, p.66:** code is related when it shares information, is used together (only if bidirectional; block cache vs hash table), overlaps conceptually under a simple category, or cannot be understood without the other.
- p.66-67: bring together if information is shared (read+parse HTTP request); if it simplifies the interface (fewer methods, defaults like buffering).
- **Functions, p.67-68:** eliminate duplication by extracting a method when the snippet is long and the method has a simple signature; a one- or two-line snippet may not be worth it; a snippet tied to many locals gives a complex signature and less value. Or restructure so it runs in one place (goto for shared cleanup, Fig 9.2). Red Flag: Repetition.
- **Type, p.68:** a module that holds a general mechanism should provide only that mechanism; special-purpose code for a use goes in the module for that use. Red Flag: Special-General Mixture (p.71).
- **Type, p.70-72:** cursor and selection: one combined object (two positions plus booleans) was awkward; separate is simpler. A general `Position` class (line + character) represented both; "lower-level but more general-purpose interface".
- **Functions, p.72-73:** a separate `NetworkErrorLogger` class with one-line methods like `logRpcOpenError(req, dest, e)` added complexity: shallow, heavily documented, invoked once each, reader flips between call and method. Put the logging statements where the errors are detected.
- **Functions, p.73:** "length by itself is rarely a good reason for splitting up a method." Developers tend to break up methods too much. Rigid rules like "split any method longer than 20 lines" are criticized. A method of five independent 20-line blocks can be read block by block; blocks with complex interactions should stay together. "Methods containing hundreds of lines of code are fine if they have a simple signature and are easy to read."
- **Functions, p.74:** "Each method should do one thing and do it completely." Simple interface; deep. Then length probably does not matter. (Note: "one thing" agrees in words with Martin; Ousterhout adds "completely" and depth.)
- **Functions, p.74:** best split = factor out a subtask into a child method, parent keeps its interface; makes sense when the child can be read without the parent and the parent without the child's implementation; the child is then usually general-purpose. Flipping back and forth = Red Flag: Conjoined Methods (p.75).
- **Functions, p.74-75:** splitting into two methods both visible to callers rarely makes sense; good sign if the new methods are more general-purpose; bad if callers must invoke several and pass state between them. Judge by whether it simplifies callers.
- **Functions, p.75:** join methods when it replaces two shallow methods with one deep one, removes duplication, dependencies or intermediate data structures, improves encapsulation, or simplifies the interface.
- p.76: 9.8 and 9.9 as in the extract (A8, A9).
- Unreadable OCR: p.66 opening of 9.1 (example recoverable), part of p.75 (the two-method split paragraph, partly) and the Conjoined Methods box (gist recoverable).

## Ch 10 Define Errors Out Of Existence (pp. 77-90)
- p.77: exception = any uncommon condition that alters normal control flow, including a special return value. Exception handling is one of the worst sources of complexity.
- p.78-80: handling code is harder to write and rarely runs; untested handlers fail. (Study cited: >90% of catastrophic failures in distributed data-intensive systems from incorrect error handling.)
- **Functions, p.80:** too many exceptions: over-defensive style; Tcl `unset` throwing on a missing variable was a design mistake. Throwing an exception when unsure what to do punts the problem to the caller. Exceptions are part of a class's interface; classes with many exceptions have complex interfaces and are shallower.
- p.81: four techniques to reduce the number of places exceptions are handled.
- **Functions, p.81:** define errors out of existence: redefine the operation's semantics (unset "ensures a variable no longer exists").
- p.81-82: Unix vs Windows file deletion.
- **Functions, p.82-83:** Java `substring` should clamp out-of-range indexes instead of throwing; Python slices do. "Error-ful" APIs add caller code and bugs. "the best way to reduce bugs is to make software simpler."
- p.83-84: mask exceptions at a low level (TCP retransmit; NFS hangs and retries). Pulls complexity down.
- **Functions, p.84-87:** exception aggregation: let `NoSuchParameter` propagate from each URL handler to one handler in the dispatcher; the exception carries a human-readable message built where it is thrown (getParameter). Top-level handler knows nothing about specific errors. Request-abort exception caught in the request loop. Aggregation works best high in the stack; masking low.
- p.87-88: RAMCloud promotes a corrupted object into a server crash to reuse crash recovery; not for frequent errors.
- **Functions, p.88-89:** just crash for errors that are rare and hard to handle: out of memory (`ckalloc` wrapper that aborts), I/O errors in most apps, internal inconsistencies. Depends on the application (replicated storage must recover).
- p.89-90: taking it too far: a network module that hid all errors made robust apps impossible; expose what callers need. Decide what matters (ch 21).
- p.90: special cases of any form make code harder to understand.
- Unreadable OCR: parts of p.78 (try/catch example layout), p.79, p.80 (a paragraph on exceptions in interfaces, gist recovered), p.84 (aggregation intro), p.87 (ending of one paragraph), p.88 (malloc paragraph). Gist recoverable from surrounding text.

## Ch 11 Design it Twice (pp. 91-93)
- **Type, p.91-92:** for each major decision consider several radically different designs (line-, character-, range-oriented text APIs); list pros and cons. Most important for an interface: ease of use for higher-level software. Also: simpler interface, more general-purpose, efficient implementation. Combine or invent a new design from the problems found.
- p.92: applies at many levels: interface first, then implementation, then larger units.
- p.93: smart people who take their first idea underperform; no one gets large designs right first time.
- Unreadable OCR: most of p.92 second half and the top of p.93. The chapter's argument is recoverable.

## Ch 12 Why Write Comments? The Four Excuses (pp. 95-100)
- p.95: without comments you cannot hide complexity; writing comments improves design.
- **Names/Functions, p.96-97:** "good code is self-documenting" rejected: good names reduce the need for comments but cannot carry informal interface, rationale, or when to call. If readers must read implementations, writers keep methods short and split them, giving many shallow methods. A declaration alone (e.g. substring start/end) cannot say whether `end` is inclusive or what happens if start > end.
- p.97-98: no time (comments cost about 10% of typing time, which is itself under 10% of work); out of date (keep comments near code, no duplication; code review); worthless comments (fixable).
- p.98-99: comments reduce cognitive load and unknown unknowns; clarify dependencies and remove obscurity.
- p.99-100: 12.6 as in the extract (A10): disagrees with Martin's "comments are failures"; extracting a block into a method named as the comment gives long cryptic names like `isLeastRelevantMultipleOfNextLargerPrimeFactor` and callers retype the documentation at each call.
- Unreadable OCR: end of p.95, a paragraph on p.96, parts of p.97 and p.98, and the Martin quote on p.99. The extract images covered p.99-100.

## Ch 14 Choosing Names (pp. 121-129)
- p.121: names are documentation; name choice is incremental complexity.
- **Names, p.121-122:** Sprite bug: `block` used for both physical disk block and logical file block. Better `fileBlock` and `diskBlock`; "Even better would be to define distinct types for the two different kinds of blocks". Do not settle for names that are only "reasonably close"; aim for precise, unambiguous, intuitive.
- **Names, p.122-123:** a name should create an image of the thing; ask whether someone seeing the name in isolation would guess what it refers to. Names are abstractions: focus on what matters, omit less important details. Find a few words for the most important aspects.
- **Names, p.123:** two properties: precision and consistency. Most common problem: too generic or vague. `IndexletManager::getCount()` -> `numActiveIndexlets`. Red Flag: Vague Name.
- **Names, p.123-124:** `x`,`y` for character position -> `charIndex`, `lineIndex`. `blinkStatus` -> `cursorVisible`; "names of boolean variables should always be predicates". `VOTED_FOR_SENTINEL_VALUE` -> `NOT_YET_VOTED`. `result` in a method that returns nothing is misleading; `result` is fine for the actual return value.
- **Names, p.125:** Linux `struct socket` / `struct sock` too similar; prefer names that distinguish and show the relation (`sock_base`, `inet_sock`).
- **Names, p.125:** short generic names (`i`, `j`) are fine when the whole range of use is visible. A name can be too specific: `delete(Range selection)` -> `range`.
- **Names, p.125-126:** Red Flag: Hard to Pick Name: if a simple name that creates a clear image is hard to find, the thing may not have a clean design; consider splitting a variable that represents several things. Naming finds design weaknesses.
- **Names, p.126:** consistency: always use the common name for the purpose, never for another purpose, keep the purpose narrow enough that all variables with the name behave the same. Distinguish with prefixes (`srcFileBlock`, `dstFileBlock`). `i` outer, `j` nested.
- **Names, p.127:** avoid extra words: generic nouns (`fileObject`), type information (`filePtr`, Hungarian notation; no longer recommended, IDEs show types), repeating the class name in an instance variable (`fileBlock` in class `File` -> `block`).
- **Names, p.127-129:** Go style guide disagreement: short names (Gerrand). Ousterhout finds `count` clearer than `n`; ambiguous short names reused for many things cause confusion. "readability must be determined by readers, not writers." Agrees: the greater the distance between declaration and use, the longer the name.
- p.129: with good names, a first guess at a variable's behavior is correct.
- Unreadable OCR: a few lines of p.122 (the "image" questions); gist recoverable.

## Ch 13 Comments Should Describe Things that Aren't Obvious from the Code (pp. 101-120)
- p.101-102: developers should understand a module's abstraction from its externally visible declarations plus comments, without reading code.
- p.102-103: comment kinds: interface, data structure member, implementation, cross-module. Every class, class variable, and method gets an interface comment; obvious getters/setters are a rare exception; commenting everything is easier than deciding.
- **Names, p.103-105:** don't repeat the code; a comment that reuses the words of the name adds nothing. Red Flag: Comment Repeats Code. Use different words that add meaning (units, both sides).
- p.105-107: lower-level comments add precision (units, inclusive bounds, null meaning, who frees, invariants). Comment variables with nouns, not verbs (what it represents, not how it is changed).
- **Names, p.106-107:** example rename with a longer, more informative name (`numLinesWithLength`, "length" rather than "width" to suggest characters).
- p.107-109: higher-level comments give intuition (intent, "how we get here").
- **Type/Functions, p.109-110:** interface comments separate from implementation comments; "If interface comments must also describe the implementation, then the class or method is shallow." Writing comments is a design test.
- **Functions, p.110-111:** method interface comment: higher-level behavior, each argument and return value precisely with constraints, side effects, exceptions, preconditions ("minimize preconditions").
- p.112-115: IndexLookup: remove implementation details from class comment. Red Flag: Implementation Documentation Contaminates Interface.
- p.116: implementation comments: what and why, not how; most short methods need none; comment major blocks of long methods.
- p.117: local variables with good names usually need no comment when all uses are within a few lines.
- p.117-119: cross-module decisions: comment at the natural central place (Status enum checklist) or a designNotes file referenced by short comments.
- p.119-120: "obvious" is judged from a reader's perspective; code review finds non-obvious code.
- Unreadable OCR: many lines on pp.102, 103, 106, 107, 108, 111, 112, 115, 116-117, 119-120. Section gists recoverable; quote nothing from these pages without the image.

## Ch 15 Write The Comments First (pp. 131-135)
- **Type/Functions, p.132:** order for a new class: class interface comment; interface comments and signatures of the main public methods with empty bodies; iterate; comments and declarations for main instance variables; then bodies. For each new method, interface comment before the body.
- **Type/Functions, p.133-134:** comments as a design tool: a long comment for a method or variable is a red flag for a poor abstraction; judge interface complexity by its comment; if the interface comment must describe the implementation's main features, the method is shallow; a long variable comment suggests the wrong variable decomposition. Red Flag: Hard to Describe.
- p.134: look for the design that can be described completely and clearly in the fewest words.
- p.134-135: comments are about 5% of development time; early comments stabilize abstractions.

## Ch 16 Modifying Existing Code (pp. 137-142)
- **Type, p.138:** after each change the system should have the structure it would have had if designed from the start with that change in mind; refactor rather than patch. Every change should improve the design a little; "If you're not making the design better, you are probably making it worse." Compromise only under real constraints, then seek a near-equivalent cheap option.
- p.139-140: keep comments near code (interface comment beside the method body, not in a header far away); push implementation comments to the narrowest scope; farther comments are more abstract.
- p.140: information needed by future developers goes in the code, not only in the commit message.
- p.140-141: avoid duplicated documentation; document each decision once; refer to it from other places; do not re-document a called method at the call site; reference external docs.
- p.142: check the diff before commit; higher-level comments are easier to maintain.
- Unreadable OCR: two lines on p.139 and the first lines of p.141. Context only.

## Ch 17 Consistency (pp. 143-146)
- p.143-144: consistency gives cognitive leverage and fewer mistakes; levels: names, coding style, interfaces with several implementations, design patterns, invariants.
- p.144-145: document conventions; enforce with automated checkers (pre-commit script); code review.
- **Names/Type, p.145-146:** "When in Rome": follow conventions you see in the file and copy an existing example of a similar decision. Don't change existing conventions for a "better idea"; change only with significant new information and enough gain to update every old use, leaving no trace of the old.
- **Names/Type, p.146:** taking it too far: dissimilar things must be done differently; reusing one variable name for really different things, or forcing a pattern that doesn't fit, adds complexity.

## Ch 18 Code Should be Obvious (pp. 147-152)
- p.147: obvious = a quick reader's first guesses are correct; judged by readers (code review), not writers.
- p.147-149: good names, consistency, white space, comments for what remains non-obvious.
- **Functions, p.150:** event-driven code obscures control flow; each handler's interface comment says when it is invoked. Red Flag: Nonobvious Code.
- **Type, p.151:** avoid generic containers (`Pair<Integer, Boolean>`; `getKey()`, `getValue()` say nothing); define a specific class or struct with meaningful field names. "software should be designed for ease of reading, not ease of writing."
- **Type, p.151:** declare variables with the same type as the allocation (`List` declared, `ArrayList` allocated, misleads readers about performance and thread safety).
- **Functions, p.151-152:** code that violates reader expectations (a constructor that starts threads so `main` does not exit) needs documentation at the constructor and at the call.
- p.152: three ways to give readers the information: reduce what they need (abstraction, no special cases), use what they already know (conventions), present it (names, comments).

## Ch 19 Software Trends (pp. 153-159)
- p.153: private methods and variables help information hiding.
- **Type, p.153-154:** interface inheritance gives leverage: the more implementations an interface has, the deeper it becomes; it must capture the essential features of all of them.
- **Type, p.154-155:** implementation inheritance reduces change amplification but creates parent-child dependencies and leakage through shared instance variables; heavy use gives high complexity. Prefer composition (small helper classes). If inheritance is unavoidable, let the parent manage its own state; subclasses use it read-only or through parent methods.
- p.155: OO mechanisms do not guarantee good design (shallow classes, complex interfaces, exposed state).
- p.155-156: agile: increments should be abstractions, not features; when an abstraction is needed, design it cleanly and make it somewhat general-purpose (not minimal special-purpose first).
- p.156-157: unit tests enable refactoring.
- p.157: not a fan of TDD: focuses on features, not design; design an abstraction all at once. Tests first for bug fixes.
- **Type, p.158:** design patterns are good when they fit; risk is over-application; don't force a problem into a pattern.
- **Type/Functions, p.158-159:** getters and setters: if you must expose instance variables, getters/setters are better than public fields, but exposure violates information hiding and enlarges the interface; they are shallow one-line methods. Avoid getters, setters, and any exposure of implementation data as much as possible. Overused in Java because the pattern was assumed good.
- p.159: challenge new paradigms by whether they reduce complexity.
- Unreadable OCR: two lines on p.158 (start of the getters/setters counter-argument). Gist recovered from p.159; check the image before quoting.

## Ch 20 Designing for Performance (pp. 161-170)
- p.161-162: know which operations are expensive (network, storage I/O, allocation, cache misses); micro-benchmarks; choose the naturally efficient option when equally simple (hash table over ordered map; structs stored in the array).
- p.162-163: add complexity for speed only if small and hidden from interfaces, or with clear evidence.
- **Type/Functions, p.163:** simpler code tends to run faster; deep classes are more efficient than shallow ones (fewer layer crossings).
- p.163-164: measure before and after; back out changes without measurable gain unless they simplify.
- **Functions, p.164-165:** design around the critical path: imagine the minimum code for the common case in one method, then find a clean design close to it; remove special cases with one test up front, handle special cases off the critical path.
- **Functions, p.167-169:** RAMCloud Buffer: three shallow methods with identical signatures on the critical path (red flag, near pass-through) merged into one method with one test (`availableAppendBytes` folds three special cases); class 20% smaller, about 2x faster.
- p.170: clean design and high performance are compatible.
- Unreadable OCR: end of p.165 (Buffer chunk description) and end of p.167. Context only.

## Ch 21 Decide What Matters (pp. 171-174)
- Same as the extract (A11, A12), now read in full text. p.172: to name a variable, list related words and pick the few that convey the most. p.172: minimize constructor parameters, defaults for common use. p.173: emphasize what matters by prominence (interface docs, names, parameters of heavily used methods), repetition, centrality. p.173: mistakes: too many things treated as important (arguments irrelevant to most callers; shallow classes often result); failing to see something important (hidden information, missing functionality developers recreate).

## Ch 22 Conclusion (pp. 175-176) and summaries (pp. 181-184)
- Summary of 16 design principles (p.181) and 15 red flags (pp.183-184), each with page numbers. Red flags relevant to Type/Functions/Names: Shallow Module, Information Leakage, Temporal Decomposition, Overexposure, Pass-Through Method, Repetition, Special-General Mixture, Conjoined Methods, Comment Repeats Code, Implementation Documentation Contaminates Interface, Vague Name, Hard to Pick Name, Hard to Describe, Nonobvious Code.

## Coverage
- All 22 chapters, the preface, the index, and both summaries read from the OCR text layer. Chapter 6, §9.8-9.9, §12.5-12.6, and Ch 21 also read from page images of the official extract.
