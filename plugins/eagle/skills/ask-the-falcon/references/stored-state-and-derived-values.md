# Stored state and derived values

## The decision

- Which values should this object keep in fields?
- Should a derived value be stored, computed on demand or cached?
- Is this field still needed?

## Start here

These hold whichever school you follow.

- **Store what present needs require.** Each unnecessary member costs the same testing, documentation and maintenance as a necessary one. Storing more can be justified by concrete knowledge of a likely extension, and derived information may be stored for performance. Such exceptions should be few and clearly marked.
- **Give the object enough to do its job.** It needs the information that lets it offer the services its specification asks for. What an operation returns does not have to be held as a field by the object returning it, as long as the object has some way to obtain it. Which fields to choose depends on the quality you are aiming for.
- **Primary data is the source of truth.** Accept and keep the primary values, and work out anything fully derived from them when it is asked for. This matters wherever a derived value supplied independently could contradict the data it comes from.
- **Cache an expensive derivation inside its owner.** When computing a derived value is costly, consider computing it lazily and caching the result within the class that owns the data. The cache has to stay consistent with the primary data. That is straightforward when the class and the underlying data are immutable. A mutable class must invalidate what it cached every time it changes.
- **Remove state that changes nothing.** A stored value whose presence cannot be observed in how the object behaves, and that no required behavior justifies, can go. Recording an event may be all that is needed in its place.

## Where schools of thought differ

The guide records no dispute between the rules above.

See also [immutability and defensive copies](immutability-and-defensive-copies.md) for why immutable data makes a cache easy to keep consistent, and [constructors and required values](constructors-and-required-values.md) for arguments an object can work out by itself.
