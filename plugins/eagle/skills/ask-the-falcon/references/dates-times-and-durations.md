# Dates, times and durations

## The decision

- Which type should hold this date, time or length of time?
- Is this an instant on the timeline or a civil (local) date and time?
- Time zone or UTC offset?
- Store what the user entered, or convert it to UTC?
- How much of the calendar's complexity does the application need?

## Start here

These hold whichever school you follow.

- **Give each concept its own type.** An instant, a date, a time of day, a duration and a calendar period are different things, and a signature that uses a different type for each says which one it means. An integer named `deadline` stays ambiguous even when a comment gives its unit. Use the platform's time library or a third-party one, chosen by the calendars and time zones the application needs, platform support, and the conversions other dependencies force. Where it has no matching type, make up the difference with names, comments and documentation.
- **Keep the unit inside the type.** A duration is one value, not a number with a unit passed beside it or spelled in a parameter name. Callers then build and read it safely in whatever unit suits them. A separate number and unit still has occasional uses. Where an API you call wants a bare number, keep the duration type on your side and convert at the call.
- **Elapsed time or calendar time.** Measure elapsed time with instants and durations. Express a requirement stated in calendar terms with dates and periods. A duration is a fixed amount of elapsed time and may be negative. A day fits a duration only when it stands for exactly 24 hours. A month, or a day whose length varies, needs a period. Calendar arithmetic is in general neither reversible nor associative, so where the order of operations is arbitrary, add the whole period to the fixed start date.
- **A civil date or local date-time with no instant stays a civil value.** A birthday is a date. Stored as an instant, a time-zone conversion could show it on the wrong day.
- **Record an event as an instant.** As a first rule, the fact that something happened is an instant, and the stored instant is the source of truth for whatever is derived from it. Store a location or zone with it when later operations need one, decide whose clock counts when two clocks disagree, and give each item its own timestamp when the items happen separately.
- **A time zone is not an offset.** An offset is simpler and is sometimes enough, but it says nothing about the offset at any other instant, because a zone's offset changes over time. Model the two separately.
- **One concept in every layer.** A date the user picks is a date in memory, on the wire and in storage. Where the database has no matching type, the options are a timestamp obtained by conversion, a text form, or a number with a defined meaning. Each is defensible, and they differ in clarity, space and ease of querying.
- **Model only the complexity you need.** Most business software can assume the Gregorian calendar and ignore leap seconds, relativity and historical calendar changes. Assuming a single time zone also simplifies the code, but it is hard to undo, so allow for requirements that are plainly coming without planning for every possibility.
- **Date and time values are almost always best immutable.**
- **Share formatters, not format strings.** An immutable, thread-safe formatter object is type-safe where a bare pattern string is not. One shared string is still better than the same pattern repeated in several places.

## Where schools of thought differ

### A date and time the user entered

- **Keeping what the user gave** protects the user's intent when a zone's rules change. The value stays the local date and time together with its location, not a UTC conversion. This matters most for a future event that should keep its local time. Values derived from it, a UTC instant or a zone id looked up from the location, are stored beside the original and recomputed when the rules change, which can mean storing the version of the zone data used. A derived UTC value still helps to order events from different zones.
- **An offset-carrying type** protects the zone information that a plain date-time loses. Prefer the date-time type that carries its offset, and convert to UTC where storage cannot hold it.

What decides: the first view applies to values a user entered, and converts to UTC only data that is an instant by nature. For an application that mostly stores past events, it accepts that the work may cost more than the accuracy is worth, as a conscious, documented decision that follows the product's intended behavior. The second view asks whether the value has a zone at all, which a birth date does not, and whether storage can hold the offset. For a future appointment that a user entered, the two give different code, and nothing here separates them.

## Exceptions and language notes

- **C#.** The offset-carrying type is `DateTimeOffset` and the plain one is `DateTime`, which that view uses for a birth date. Represent durations as `TimeSpan`, and pass a property such as `TotalMinutes` to an API that takes a number.
- **Concepts the library lacks.** A concept particular to one company, a financial quarter for example, can become its own type, built in the library's idiom with its conversions, text form and storage form, where neither the library nor the database represents it cleanly. Designing it from the first example risks fitting it to that example, so look for other uses first. See [value objects and primitive obsession](value-objects-and-primitive-obsession.md) for when wrapping pays.
- **Zone mapping changes.** A location that moves to another zone is a rare event and harder to notice than a rule change, and most applications can reasonably leave it out of scope.

See also [value objects and primitive obsession](value-objects-and-primitive-obsession.md) for putting units in types in general, and [parameters and flags](parameters-and-flags.md) for a default that would come from the system time zone.
