# Domain and caller vocabulary

## The decision

- Whose words does this name use: the domain's, the database's, the framework's or the caller's?
- Is a method named for what it does or for why it is called?
- Does a class that plays a part in a design pattern keep the pattern's word?
- What does a hard-to-find name say about the design?

## Start here

The guide records no dispute between these rules, and a bullet says where other advice limits it.

- **Let the name test the design.** A cluster of data and methods that might become a class should first show a responsibility that is distinct and good, and trying to name it is the test. When a good name for the class comes readily, and the package is obvious, that is evidence the behavior merits a class to itself. Name the class with an eye to the methods that will eventually sit on it. The dependencies within the class can count for as much as its responsibility. Once behavior has moved onto a class, the name is checked again: a configuration class that ends up building the data may really be the list itself. Renaming a class is called the most powerful refactoring. One view goes further: its criterion is a class name that says what the class does with the least possible vagueness, and it puts that criterion in place of the single-responsibility principle, as [single responsibility and cohesion](single-responsibility-and-cohesion.md) discusses. That topic also has the advice to keep units small while responsibilities are still unclear.
- **Code and conversation share their concepts.** What the team says when it talks about the design and what the code contains should be largely the same concepts, and where they are not, the reason is worth asking for. If the team keeps speaking of a locking policy, there is a class of that name. The view below that keeps the database's names is one place where the two can part.
- **Structure and names show the use cases.** A reader learns from them what the application does and not which frameworks it uses. A shopping cart application looks like one, and whatever holds a use case has a name that plainly describes its function. One convention puts the HTTP action first in an endpoint method's name, against this rule, under [method names, getters and commands](method-names-getters-and-commands.md).

## Where schools of thought differ

### The domain's words, or the database's

- **Ubiquitous language** protects understanding between developers and the people of the domain, since software copes badly with ambiguity. Names are taken from the language developers share with users, which rests on the domain model, and the code uses precisely the business's own words. People working in the domain can then read the code, and teammates and customers can discuss it more easily. A class of the domain model takes a term that domain experts already speak and whose responsibilities match what the class does. When the domain's terms change, the method or service is renamed.
- **The database's names** gives no reason. A model's fields carry the names of the database columns, and where the two differ the database name wins, even when both names already mean nearly the same.
- **Problem domain and solution domain** gives no reason. Where code deals with concepts of the problem domain its names come from there, solution-domain names are for the rest, and it is unwise to take all names from the problem domain.

What decides: one form of the first view applies the rule to whichever domain the function operates in, another states it for teams wanting to adopt a ubiquitous language, and a third finds it especially important in information systems. The second view lets a view rename a field when another word gives the user a better representation of the data and is better understood by the view's readers, a general word like "code" for an industry abbreviation. That freedom belongs to views only, and models keep the database names. The third view limits the first and says nothing of database names. For a model field whose column name differs from the domain's word, for a view field that replaces the domain's own term, and for code outside the problem domain, the views give different answers, and nothing here separates them.

### Named for what it does, or for why it is called

- **Intention-revealing names, from the class's own point of view** protects both sides of a call from each other's details. A method's name says what its code does as its own class sees it, and the mechanism stays hidden behind the name: no display component is mentioned, and where a method reads a database, the information obtained supplies the name. A function's name stays close to what the function actually does, capitalizing and not normalizing a name. A parameter is named for the function's own concern and not for the caller's, so a flag says that every word is affected and not that the text is a city.
- **Named for the calling context** protects the reason for a call. Where several methods replace a getter, each may be named for the context that calls it, and not for the data or for the effect it has on the receiver. Such a name can say why the call happens even when the effect is simply to drive.

What decides: the first view sets conditions in several forms. The function name need not hold a full description that will not fit, and it names the whole task even when the task involves several operations. The parameter rule applies where the function has no interest in what the caller uses it for. A convention under [method names, getters and commands](method-names-getters-and-commands.md) suggests giving a service method the name of the main repository method that it calls, which goes against this view. The second view is offered as an option. It is meant for methods replacing a getter that several contexts use, and holds that a number of call contexts may justify a number of similar operations. For those methods the views give different answers, and nothing here separates them.

### A pattern's word in the name

- **Keep the canonical form** gives no reason. Where a class or a member plays a part in a design pattern, it keeps the pattern's name for that part. A Singleton's accessor always has a name ending in the word for instance, and a comment may accompany such a name, with no more descriptive name required.
- **Drop it for brevity** protects short names. A view adapter over a model is named as the model's view, without the word adapter. This is given as a usual practice and no rule.

What decides: nothing here separates them.

## Advice from the ubiquitous-language view

- **Named constructors.** When domain experts have a verb for bringing an object into being, that verb becomes the named constructor, placing a sales order for example. Another view prefers, for overloaded constructors, factory names that describe the arguments, under [method names, getters and commands](method-names-getters-and-commands.md). See [factories, builders and named constructors](factories-builders-and-named-constructors.md).
- **Domain events.** Events use the domain experts' terminology, and an event's name describes what happened. If one event already implies another, the implied one may be unnecessary: adding a first product implies that a cart was created.

## Exceptions and language notes

- **Abstractions and infrastructure interfaces.** An abstraction is named for the capability its clients need, a provider of exchange rates say, when the provider, the protocol or the storage behind it might vary. Where a service stands for access to a known collection, a collection name works. The methods of an infrastructure contract, interface or concrete class alike, name the business outcome expected and give no hint of the implementation.
- **Services.** One view names each service for the action that it performs, so that developers and domain experts both see its intent. It grants that naming practice for services varies, and accepts another form that shows the intent better.
- **Exceptions.** Views differ on the form of the name. One takes a custom exception's name from the failure as it looks to whoever called the operation: a customer lookup can throw a customer-not-found exception even for an invalid name, though an argument exception is an acceptable alternative. Another names a runtime exception for the task it could not complete, by finishing a sentence that begins with an apology for the failure. A third wants a name from which the caller can tell why and where the exception was thrown, finds that a low-level name, an I/O exception for instance, says too little, and weighs the diagnostic benefit against the upkeep of a custom exception, above all for private components. Nothing here separates them. [Exception types and messages](exception-types-and-messages.md) argues when a custom type is due, and [naming conventions and affixes](naming-conventions-and-affixes.md) has the advice on the `Exception` suffix.

See also [method placement and nested classes](method-placement-and-nested-classes.md) and [read models and view models](read-models-and-view-models.md).
