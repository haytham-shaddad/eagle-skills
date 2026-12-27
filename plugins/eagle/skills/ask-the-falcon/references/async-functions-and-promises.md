# Async functions and promises

## The decision

- Should this function be asynchronous?
- What does an asynchronous function return?
- How does asynchronous code call something that blocks?
- May a component return a reactive stream?

## Start here

These hold whichever school you follow.

- **Keep long work from blocking the program.** An operation that runs for a long time is executed asynchronously, above all for I/O and in interactive applications. Which execution model applies is the runtime's decision. An event loop is still blocked by CPU-intensive work when that work cannot be split up. Threads suit such work, and data they share needs synchronization.
- **Async only where there is something to await.** A function is made async when it calls async operations, and in practice that means I/O. Put on CPU-bound work, async adds scaffolding and brings no scalability, and to run in parallel the work still needs threads of its own. The async constructs can make it simpler to wait for long work on another thread, without the scaling benefit that asynchronous I/O gives.
- **Return a promise, not a callback parameter.** A long-running function hands back a promise of its result, and the caller chains further work on it or collects the result itself. This counts most where callbacks would nest or where independent results have to be joined. Dependent steps are chained, results that are all needed are joined, and a race serves when the first result is enough. A short synchronous continuation may return a plain value, and rejections travel to one shared catch. A synchronous caller can block for the value, and a reasonable timeout on that wait is preferable. An API that is natively asynchronous spares the extra layer of translation.
- **Wrap a blocking dependency that cannot be avoided.** In a nonblocking flow it sits behind asynchronous methods that return promises and run on a separate, managed executor. The executor's size and its queue need attention, and the wrapper may only postpone a scalability problem. A native asynchronous implementation is preferred where one exists, and where performance is critical, writing the asynchronous functionality that is missing can be worth the work.
- **Don't impose a reactive model for a small gain.** A reactive stream type, `Flux` for example, is not what a component returns merely because a small part of its work is parallelized, since the type forces the reactive API, threading model included, on all callers. With a `CompletableFuture` a blocking caller gets the value easily. A reactive stream can emit without end, so a caller that converts one into a blocking result may wait forever. If the whole application is moving to reactive processing, it is reworked end to end, a change that may be too invasive for a small part of one workflow.
- **Notify asynchronously when nobody needs to wait.** A notification that need not finish before processing goes on is delivered to asynchronous listeners. The listeners need execution resources of their own, or the main flow is blocked. For consumers that fall behind, back pressure and buffered batches are worth considering, and each adds complexity. Asynchronous workers also need protecting from silent failure, as [catching, handling and propagating errors](catching-handling-and-propagating-errors.md) says of client-supplied hooks.

The guide records no dispute between the rules above. One dispute reaches in: whether an operation that changes state hands back a result at all is argued under [command-query separation](command-query-separation.md).

## Exceptions and language notes

- **C#.** An async function that has nothing to return is declared with `Task` and not with `void`. A `void` return changes how exceptions are handled and gives up composability. The compiler wraps a returned value automatically.

See also [exceptions, error codes and result types](exceptions-error-codes-and-result-types.md) for how an asynchronous method reports a failure.
