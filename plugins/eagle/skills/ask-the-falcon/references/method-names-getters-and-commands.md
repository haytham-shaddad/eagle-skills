# Method names, getters and commands

## The decision

- Are classes always nouns and methods always verbs?
- Does a getter get a `get`?
- How are commands, setters, immutable modifiers, lookups and listeners named?
- Does a service or endpoint method take its name from what it calls?

## Start here

The guide records no dispute about this rule. The one convention that departs from it is named in the bullet.

- **A command gets an imperative name.** A method that performs a task is named with an imperative verb, which tells the caller which task it is ordering. The event-listener convention below names such a method for what triggers it instead. Whether a command also returns `void` is argued under [command-query separation](command-query-separation.md).

For code that already has a convention for these names, see [naming conventions and affixes](naming-conventions-and-affixes.md).

## Where schools of thought differ

### Nouns for classes, verbs for methods

- **Parts of speech** gives no reason. Class names are nouns or noun phrases, and method names are verbs. [Descriptive and precise names](descriptive-and-precise-names.md) has more on class names.
- **A form for each kind of member** gives a reason in one case only. A getter takes the name of the information it returns, and the traditional `get` prefix is left out: an item count, a discount percentage. An immutable object's modifier gets a declarative name that describes the resulting value, with `with`, a past participle, or some other way of expressing the result wanted, because an imperative name would suggest that the receiver changes. As a suggested convention, an event listener's name is the action it performs and each method's name is what triggers that action: a class that notifies group members, with a method for when a meetup is rescheduled. A runtime exception class is named for the task that failed, as [domain and caller vocabulary](domain-and-caller-vocabulary.md) sets out.

What decides: the first view states no condition. A related form names accessors, mutators and predicates by the convention in use: it does not prefer a noun as the name of a function that returns that value, and follows the style when working with a team that uses it.

The second view speaks of simple access to information for its getters. It lets a lookup keep `get` as a promise that there is a result, relies on query and command signatures to settle a word that can be a noun or a verb, and prefers higher-level domain terms for a modifier when there are any.

Another view, on converting a mutable class so that a setter turns into a method returning a new object, says only that a rename showing the changed behavior is worth considering, and leaves it optional.

For a getter, an immutable object's modifier, a listener and a runtime exception class, the views give different names, and nothing here separates them.

## Conventions for particular members

Each bullet is advice from one side. It applies only where the code follows that side and has no convention of its own for that name, since [naming conventions and affixes](naming-conventions-and-affixes.md) puts an existing convention first. Where a bullet goes against advice elsewhere in the guide, it says so.

- **Setters.** A setter assigns a value and does nothing else. A method that performs business checks is named for the operation it is, and is no setter. Checking for null inside a setter is acceptable, and a complex check belongs in a service.
- **Lookups.** The name signals how certain the lookup is: `getById` for a result that is promised, which may throw, and `findById` where the search may come back with nothing. The distinction is worth making when callers learn from it how absence is handled, as under [null returns, Null Objects and empty results](null-returns-null-objects-and-empty-results.md). The advice on types under [name length, abbreviations and redundancy](name-length-abbreviations-and-redundancy.md) goes the other way for statically typed languages: a name that encodes return behavior breaks when the behavior changes, and the return type says it. Nothing here separates the two.
- **Overloaded constructors.** Static factory methods whose names describe the arguments are preferred. Where domain experts have a verb for bringing the object into being, a view under [domain and caller vocabulary](domain-and-caller-vocabulary.md) takes that verb as the name. For such an object the two differ, and nothing here separates them.
- **Service and endpoint methods.** Consider giving a service method the same name as the main repository method that it calls, which lets readers predict the call. If it calls several, the name follows whichever best reflects the service method's intention. An endpoint method can be named with the HTTP action first and then the entity, in the plural where necessary. Both go against advice under [domain and caller vocabulary](domain-and-caller-vocabulary.md): that a method's name hides its mechanism, and that names show the use cases and not the framework. For a service method that passes one call on to a repository, and for an endpoint method, the advice can give different names, and nothing here separates them.
