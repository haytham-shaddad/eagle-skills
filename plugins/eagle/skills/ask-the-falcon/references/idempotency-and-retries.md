# Idempotency and retries

## The decision

- Can a caller retry this operation safely?
- How do I keep a duplicate request from being processed twice?
- Should an event carry one change or the whole state?

## Start here

These hold whichever school you follow.

- **Make an operation safe to retry.** However many times it is called, its side effects come out the same. This matters most for an operation that modifies external state or that can be interrupted. Requests arriving at the same moment have to be allowed for. An HTTP verb does not settle by itself whether an operation is idempotent. Transactions can help, though they are neither always needed nor always available. [Catching, handling and propagating errors](catching-handling-and-propagating-errors.md) covers the state an interrupted operation leaves behind.
- **Make a retrieval safe to retry.** An operation that only retrieves data should be idempotent and should change no state, so that a caller can retry it safely, on the assumption that the data underneath did not change between the attempts. What counts as a change of state, and whether one operation may return data and change state as well, is argued under [command-query separation](command-query-separation.md). Some operations that do change state can be idempotent too. Deleting a record that has already been removed is one.
- **Check and insert in one atomic step.** Where retries or concurrent callers can interleave, which happens even on a single node, the check for a duplicate and the insertion that follows when there is none form a single atomic database operation. The database has to provide the atomicity, and between the check and the insertion no custom action is able to run. Synchronizing the whole component is the alternative, and it restricts concurrency to one request at a time.
- **Make a resent event harmless.** An event is designed so that sending it again is idempotent: it carries the full current state, the whole cart for instance, and not each change as an increment. This suits consumers that would otherwise rebuild state by applying the changes. Bigger events cost more in network traffic and serialization, a cost that idempotency often justifies. Retries can reorder events, so their order is preserved, usually per entity or per user, with retries included. Events that record each change that matters to an entity, so that its clients need not see all of its state, are under [encapsulation and accessors](encapsulation-and-accessors.md).

The guide records no dispute between the rules above. Two disputes reach in from [command-query separation](command-query-separation.md): what counts as a change of state for a retrieval, and whether the atomic insert may return a Boolean telling the caller what happened.

See also [side effects and pure functions](side-effects-and-pure-functions.md).
