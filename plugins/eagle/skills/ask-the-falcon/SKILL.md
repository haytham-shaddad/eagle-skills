---
name: ask-the-falcon
description: "Recommend a type, function or name when repository conventions and precedents leave the choice open, with the schools of thought that differ and the condition that decides between them. Use for direct design-advice questions and before settling a consequential choice. Read only."
---

# Ask the falcon

Advise on an open choice about a type, a function or a name. Work read-only: edit nothing, run no script and start no subagent. Asked to apply the advice, return it and leave the edit to the caller.

## When to consult

Answer a direct request at once. For a calling skill, consult on consequential type, function or naming choices that conventions and precedents leave open. In `review-desk`, advise on every consequential pattern, even when precedent decides.

During design, skip consultation while comparing designs if the next step is reversible. Once the pattern is settled, consult before settling the choice or making the first dependent edit, whichever comes first. Group all questions on a pattern into one consultation. Reuse the answer across stages and reviews while it covers the question and its premises still hold.

## Order of authority

Apply `principle-follow-precedent` first. The owner's decision or a documented convention wins, then the closest repository precedent, then what callers need, and only then the guide. When one of the first three decides, recommend it for that reason. The guide's view is then the objection where it differs, and the guide still decides what they leave open.

## Read the guide

Pick the topic whose question matches the choice. For each decision, read that file only. When the request weighs alternatives that belong to two topics, such as returning null against throwing, read both. Follow a link to another topic only for the dispute the choice turns on.

Types:

- [Data structures and objects](references/data-structures-and-objects.md): Should this type only carry data (DTO, record, plain data structure) or own its behavior (rich or anemic domain model)?
- [Read models and view models](references/read-models-and-view-models.md): Should a client or a view get the entity or a model shaped for it (read model, view model, presentation model, API schema or storage schema)?
- [Encapsulation and accessors](references/encapsulation-and-accessors.md): Should callers read and set this state through getters and setters, or ask the object to act (tell don't ask, Law of Demeter, property or method)?
- [Visibility and access modifiers](references/visibility-and-access-modifiers.md): How visible should this class or member be (access modifiers, private by default, protected, public API surface, visibility for tests)?
- [Representation exposure and collections](references/representation-exposure-and-collections.md): How should an object expose a collection or another internal structure (representation exposure, read-only view, iterator, copy)?
- [Value objects and primitive obsession](references/value-objects-and-primitive-obsession.md): Should this value get its own type instead of a primitive, tuple or code (value object, primitive obsession, enum, value equality, entity or value)?
- [Immutability and defensive copies](references/immutability-and-defensive-copies.md): Should this object be immutable, and how do changes and shared references work (immutable by default, read-only fields, copy-on-write, defensive copy, thread safety)?
- [Dates, times and durations](references/dates-times-and-durations.md): How should a date, a time or a duration be represented (instant, duration, civil date, time zone, UTC offset)?
- [Constructors and required values](references/constructors-and-required-values.md): What should a constructor require, check and do (required arguments, validation in the constructor, defaults, object initializers, no work in constructors)?
- [Factories, builders and named constructors](references/factories-builders-and-named-constructors.md): Should construction go through a factory, a builder or a named constructor (static factory method, builder pattern, private constructor, copy constructor)?
- [Invariants, validators and aggregates](references/invariants-validators-and-aggregates.md): Where do an object's invariants and validation rules live (class invariants, state transitions, validator classes, aggregate root)?
- [Type-driven design](references/type-driven-design.md): How much should the types say and enforce (make illegal states unrepresentable, parse don't validate, type inference, casts, any or unknown)?
- [Single responsibility and cohesion](references/single-responsibility-and-cohesion.md): What counts as one responsibility for a class or a module (single responsibility principle, cohesion, separation of concerns, God class)?
- [Class size and Extract Class](references/class-size-and-extract-class.md): Should this class be split, or its parts kept together (Extract Class, small classes, classitis, micro classes, testing private logic)?
- [Method placement and nested classes](references/method-placement-and-nested-classes.md): Where should this method or helper class live (feature envy, Move Method, static method, extension method, nested class, partial class)?
- [Stored state and derived values](references/stored-state-and-derived-values.md): Which values should an object store, and which should it compute (derived data, caching, unused fields, YAGNI)?
- [Deep modules and information hiding](references/deep-modules-and-information-hiding.md): How much should a module hide behind its interface (deep modules, information hiding, information leakage, pass-through methods, leaky abstraction)?
- [General and special-purpose code](references/general-and-special-purpose-code.md): Should this class or method be general-purpose or built for one use (YAGNI, speculative generality, premature generalization, rule of three, reusable API)?
- [Decorators, wrappers and adapters](references/decorators-wrappers-and-adapters.md): Should this behavior go into a decorator, a wrapper or the class itself (Decorator, Adapter, cross-cutting concerns, logging, caching)?
- [API evolution and compatibility](references/api-evolution-and-compatibility.md): How should a published API change without breaking its clients (backward compatibility, forward compatibility, breaking change, defaults, migration)?
- [Interfaces and dependency inversion](references/interfaces-and-dependency-inversion.md): Should this code depend on an interface or on a concrete class (dependency inversion, program to an interface, single-implementation interface, interface or abstract class)?
- [YAGNI and extension points](references/yagni-and-extension-points.md): Should this abstraction, hook or extension point be added now or when it is needed (YAGNI, speculative generality, open-closed principle, variation point)?
- [Design patterns and strategies](references/design-patterns-and-strategies.md): Does a design pattern fit here, and should a strategy be a class or a function (design patterns, Strategy, higher-order function, over-application)?
- [Interface segregation and size](references/interface-segregation-and-size.md): How many members should an interface have, and when should it be split (interface segregation principle, role interface, Swiss Army knife interface)?
- [Declared types and generics](references/declared-types-and-generics.md): Which type should a variable, field or parameter be declared as, and when should code be generic (most general type, collection interfaces, generics, type constraints, iterators)?
- [Inheritance and composition](references/inheritance-and-composition.md): Should this class inherit from another or be composed with it (composition over inheritance, is-a test, abstract base class, template method, mix-ins, traits)?
- [Overriding, sealing and substitution](references/overriding-sealing-and-substitution.md): May a subclass override this, and should this class be sealed (final, sealed, overriding concrete methods, member hiding, Liskov substitution principle)?
- [Dependency injection and constructors](references/dependency-injection-and-constructors.md): How should a class receive its collaborators and configuration (dependency injection, constructor injection, setter injection, service locator, DI container)?
- [Global state, statics and singletons](references/global-state-statics-and-singletons.md): May this state or service be global, static or a singleton (global variables, static methods, singleton, stateless services, thread safety)?
- [Testability and coupling](references/testability-and-coupling.md): What does hard-to-test code say about the design, and how many dependencies are too many (testability, coupling, system clock, Humble Object)?
- [Layers, domain and infrastructure](references/layers-domain-and-infrastructure.md): Which layer does this code belong in, and which way may dependencies point (layered architecture, application service, domain model, infrastructure, functional core and imperative shell, dependency cycles)?
- [Third-party code and wrappers](references/third-party-code-and-wrappers.md): Should third-party or framework code sit behind an abstraction of your own (wrapper, adapter, facade, anti-corruption layer, framework coupling)?
- [Repositories, services and controllers](references/repositories-services-and-controllers.md): What belongs in a repository, a service and a controller, and who may call whom (repository pattern, service layer, aggregate root)?
- [Translation at boundaries](references/translation-at-boundaries.md): Should data be translated when it crosses between services, modules or API versions (translation layer, anti-corruption layer, bounded context, shared model)?

Functions:

- [Function size and extraction](references/function-size-and-extraction.md): Where should this function split (extract method, levels of abstraction, function length)?
- [Duplication and reuse](references/duplication-and-reuse.md): Should similar code share one implementation (DRY, accidental duplication, coupling through shared code)?
- [Parameters and flags](references/parameters-and-flags.md): What should this function take as parameters (parameter count, parameter object, boolean flag arguments, defaults, named arguments)?
- [Null returns, Null Objects and empty results](references/null-returns-null-objects-and-empty-results.md): What should a function return when it has no result (null, Optional, Null Object, empty collection, sentinel value, exception)?
- [Null safety and Optional types](references/null-safety-and-optional-types.md): How should a type show that a value may be absent (nullable reference types, null safety, Optional, Maybe, Option, nullability annotations)?
- [Null checks and guard clauses](references/null-checks-and-guard-clauses.md): Should a function check its arguments for null (guard clause, fail fast, required parameter, ArgumentNullException)?
- [Exceptions, error codes and result types](references/exceptions-error-codes-and-result-types.md): Should a function report failure with an exception, an error code, a Boolean or a result type (Result, Either, Try, TryParse)?
- [Exception types and messages](references/exception-types-and-messages.md): Which exception should be thrown: checked or unchecked, built-in or custom, and with what message?
- [Preconditions, contracts and fail fast](references/preconditions-contracts-and-fail-fast.md): How should a method check its input and state its contract (design by contract, precondition, postcondition, assertion, guard clause, fail fast)?
- [Catching, handling and propagating errors](references/catching-handling-and-propagating-errors.md): Where should an error be caught, handled, wrapped or allowed to propagate (catch, rethrow, swallow, log, exception translation, crash)?
- [Command-query separation](references/command-query-separation.md): Should this method change state, return a value, or both (command-query separation, CQS, void command, fluent interface)?
- [Side effects and pure functions](references/side-effects-and-pure-functions.md): Where may a function have side effects, mutate its arguments or read the clock (pure function, determinism, hidden side effect, cache)?
- [Return values and outcome types](references/return-values-and-outcome-types.md): What should a function return: one type, several values, a named result or an enum of outcomes (tuple, record, out parameter)?
- [Async functions and promises](references/async-functions-and-promises.md): Should this function be asynchronous, and what should it return (async/await, promise, future, Task, callback, reactive stream)?
- [Idempotency and retries](references/idempotency-and-retries.md): How do I make an operation safe to retry or to run concurrently (idempotency, atomic check-and-insert, deduplication, idempotent events)?
- [Conditionals and polymorphism](references/conditionals-and-polymorphism.md): Should this branch be an if, a switch or polymorphism (type code, replace conditional with polymorphism, visitor, sum type, state machine)?
- [Early returns and control flow](references/early-returns-and-control-flow.md): How should the control flow inside a function be laid out (early return, guard clause, nesting, else, single exit, loops, generators)?
- [Enum values and exhaustive switches](references/enum-values-and-exhaustive-switches.md): How should code handle every value of an enum, including values added later (exhaustive switch, default branch, unknown values)?

Names and comments:

- [Domain and caller vocabulary](references/domain-and-caller-vocabulary.md): Which words should a name use (ubiquitous language, problem or solution domain, pattern names, what rather than how)?
- [Descriptive and precise names](references/descriptive-and-precise-names.md): Is this name precise, honest and complete (descriptive names, vague or misleading names, noise words, renaming)?
- [Name length, abbreviations and redundancy](references/name-length-abbreviations-and-redundancy.md): How long should a name be, and what may it leave out (abbreviations, single-letter names, redundant words, Hungarian notation, shared affixes)?
- [Magic numbers and named constants](references/magic-numbers-and-named-constants.md): Should this literal be a named constant (magic number, hard-coded value, enum value, units in names)?
- [Comments and self-documenting code](references/comments-and-self-documenting-code.md): Should this be a comment or clearer code (self-documenting code, explain why and not what, Extract Method in place of a comment)?
- [Documentation comments and contracts](references/documentation-comments-and-contracts.md): Which members need a documentation comment, and what should it say (API documentation, Javadoc, XML doc comments, documenting exceptions and null)?
- [Naming conventions and affixes](references/naming-conventions-and-affixes.md): Which convention and affixes should a name follow (local convention, style guide, interface prefix, Hungarian notation, Impl suffix, Async suffix, constant casing, versions in names)?
- [Method names, getters and commands](references/method-names-getters-and-commands.md): How is a class or a method named by its kind (nouns and verbs, get prefix, predicates, getters, setters, commands, lookups, immutable modifiers, event listeners, endpoint methods)?

When no topic covers the question, say "The guide has no entry for this." Then reason from the code and label the answer as your own judgment.

## Answer

Take the pattern as given. For each decision, give:

1. One recommendation and why.
2. The strongest objection.
3. The other materially different edits, including keeping the design where that is viable.
4. The fact that would change the answer.

Cite a part as `path:line` when the request or the repository gives one. Mark a proposed part `new`, and invent no location.

Name each school of thought by its established term, such as the small-functions school or the deep-modules school. Name no author and no book, apart from a person the request names, and quote nothing. Never count supporters or claim a majority, because the guide records no counts. Say that schools agree only where the topic says so, as it does for what it lists under "Start here". Give that part as plain advice. Give a section marked as advice from one side as that school's view, which applies when the code follows that side. Where schools differ and nothing in the request or the repository decides, keep the current or proposed design provisionally and name the deciding fact. With no design to keep, give the choice each condition leads to.

## Special requests

- **A question that names an author.** Answer with the school of thought that person belongs to on the question. Give its view as the school's, with the school that differs and the condition that decides, and attribute no statement to the person. When you can't place the person in a school, say so and give the schools on the question.
- **Whether to adopt a library, pattern or abstraction.** Report the objections to its parts. Leave adoption to the caller, or to `earn-its-place`.
- **Review triage.** Give only the evidence for each finding: schools agree, one school's view, a dispute, or no entry. Pick no remedy: `earn-its-hold` decides harm. A review that asks for advice still gets a recommendation.

Read [grounding](references/grounding.md) before changing a rule. The [cases](evals/cases.md) show the expected answers.
