Scope: Shop !412 · iteration 3 · main · base 457faa2 · head 15430f5

Everyone who can open this document sees its votes and comments.

## Understand

### The core 20%

Order 7 used to wait for a carrier. Now the shop records a job and returns a receipt. That receipt cannot promise delivery.

Related: Follow order 7 (Shop containers)

1. Start at Checkout.Submit in src/Checkout.cs:12 to see when the customer gets a receipt.
2. Follow Dispatch.Run at src/Dispatch.cs:34 for the retry. The label layout can wait.

### Shop containers

The worker now owns delivery.

Related: Back to the example (The core 20%)

```mermaid
flowchart TB
  n1["(1) API [changed]<br/>Accepts orders"]
  n2["(2) Worker [new]<br/>Contacts the carrier"]
  n1 -->|"Order 7 via queue"| n2
```

Legend: (n) is the part's number in the table; \[state\] after a name marks its state.

| \# | Part | Job | State | Group | Source | Detail |
|---|---|---|---|---|---|---|
| 1 | API | Accepts orders | changed |  | src/Checkout.cs:12 |  |
| 2 | Worker | Contacts the carrier | new |  | src/Dispatch.cs:34 |  |

| From | To | What passes | Source |
|---|---|---|---|
| (1) | (2) | Order 7 via queue | src/Checkout.cs:12 |

### Order seven

Dispatch starts after submission.

```mermaid
sequenceDiagram
  participant a1 as API
  participant a2 as Queue
  participant a3 as Worker
  a1->>a2: (1) Enqueue order 7
  a2->>a3: (2) Deliver job
```

Legend: (n) is the step number in the list.

1. API to Queue: Enqueue order 7 (src/Checkout.cs:12)
2. Queue to Worker: Deliver job (src/Dispatch.cs:34)

### Dispatch types

The worker receives a job with an order ID.

Related: Review the job name (Type and name choices)

```mermaid
classDiagram
  class n1["Dispatch"] {
    +Run(Job) Task
  }
  class n2["Job"] {
    +int OrderId
  }
  n1 ..> n2 : reads
```

Legend: UML class diagram. See the table for roles, changes and sources.

| \# | Part | Job | State | Group | Source | Detail |
|---|---|---|---|---|---|---|
| 1 | Dispatch | Worker class · +Run(Job) Task | new |  | src/Dispatch.cs:34 |  |
| 2 | Job | Message record · +int OrderId | new |  | src/Job.cs:2 |  |

| From | To | What passes | Source |
|---|---|---|---|
| (1) | (2) | ..> reads | src/Dispatch.cs:34 |

### Carrier outcomes

A timeout queues the same job again.

Related: Duplicate delivery (Hidden decisions)

```mermaid
flowchart TB
  s1["(1) Send<br/>start"]
  s2(["(2) Delivered<br/>end"])
  s1 -->|"Retry [timeout]"| s1
  s1 -->|"Accepted"| s2
```

Legend: (n) is the state number in the list; "start" marks where it begins, a rounded box with "end" a final state.

| \# | State | What | Source |
|---|---|---|---|
| 1 | Send (start) | Contact carrier |  |
| 2 | Delivered (end) | Complete the job |  |

| From | Event | Guard | To | Source |
|---|---|---|---|---|
| (1) | Retry | timeout | (1) | src/Dispatch.cs:39 |
| (1) | Accepted |  | (2) | src/Dispatch.cs:41 |

## Challenge

### AI slop

No redundant layers found in this example.

- The queue separates the receipt from slow delivery. Removing it would restore the old wait.

### Type and name choices

The message name travels outside the worker.

Related: Inspect the signature (Dispatch types)

**names/1.** Job at src/Job.cs:2 lacks the dispatch vocabulary used by its caller. Keep it if the name is already on the wire.

- **Keep Job**. Preserves existing bindings.
- **DispatchOrder** (recommended). Makes the action clear outside this namespace.

**Evidence**

- Source: `src/Job.cs:2`
- Searched: Callers of Job in src/ and the queue message contract. Checkout.Submit and Dispatch.Run call it a dispatch order. No contract names the message type.
- To settle: Check whether any consumer outside this repository binds to the type name Job. None means the rename is free.

My answer: {{dropdown:*Undecided|Keep Job|DispatchOrder:blue|Other|Defer:gray}}

For Other, comment on this choice with your alternative.

### Hidden decisions

Retries assume the carrier deduplicates order IDs.

Related: See the retry (Carrier outcomes)

**risk/1.** Unverified assumption at src/Dispatch.cs:39. The PR omits the carrier contract. Replay a timeout after acceptance and count shipments. The choice to retry avoids a lost delivery but can send two parcels if the carrier accepted the first attempt.

- **Accept**. Keep automatic retries and rely on the carrier to ignore duplicate order IDs.
- **Challenge**. Pause retries until the worker has a way to distinguish late acceptance from failure.
- **Request justification**. Ask for the carrier guarantee or the result of replaying order 7.

**Evidence**

- Source: `src/Dispatch.cs:39`
- Searched: The PR description, linked work item and docs/ for a carrier contract or duplicate handling. None found.
- To settle: Replay a carrier timeout after the carrier accepted order 7 and count shipments. One means Verified, two means a defect.

My answer: {{dropdown:*Undecided|Accept|Challenge|Request justification|Other|Defer:gray}}

For Other, comment on this choice with your alternative.
