# Design decisions

Use the question closest to the caller's problem. Check the listed IDs in the [shared search](../../ask-the-gang/references/find-positions.md), then look for relevant exceptions and alternatives beyond this guide. Use only the terms relevant to the caller. For a concrete dependency add its general mechanism, such as `database` for SQL Server. The IDs are starting points. They never establish a majority.

## Types and responsibilities

| Question | What distinguishes the options | Search terms |
|---|---|---|
| Does a separate data type help? | Compare a transfer boundary (M2, M3, D6) with a local copy of an identical model (F4, S3). Check for a remote call, a significant model mismatch, or isolation between threads. | `DTO`, `data structure`, `boundary` |
| Where should screen state live? | Consider keeping presentation state and behavior together (F8). Check whether the view needs already formatted strings and flags (M24). These decisions can coexist. | `presentation model`, `view model`, `formatted` |
| What should callers see? | Compare exposing transfer data (NOB101), read access with restricted writes (ROD15), and moving a decision back onto the object (NOB68). Check whether callers can mutate a returned reference (BIR6) or need the public type at all (LEL91). | `getter`, `mutable object`, `private setter`, `internal state` |
| Should this be another class? | Compare a shared concept or tightly coupled state (O1, O24) with independent operations on disjoint state (FAE67) or separate reasons to change (M1, S4). Check whether a wrapper merely forwards calls (O3) or isolates an external dependency (D8). | `cohesion`, `pass-through`, `third-party` |
| Does variation need an interface? | Distinguish constant data (CLA36) from different behavior (CLA40). Check for actual variation (CLA41) and whether callers need distinct contracts (KAP50). | `strategy`, `variation`, `granularity` |

## Functions and callers

| Question | What distinguishes the options | Search terms |
|---|---|---|
| Where should a function split? | Compare extracting named steps (F1, W13, M7), a statement limit with exceptions (CLA2), and one complete operation sharing locals (O6, S1). M7 favors extraction but allows severe entanglement as an exception. Consider moving shared locals into a class (M20). Distinguish a private step (ANI14) from a separate domain responsibility (ANI19). Preserve invariants that require one public call (CLA27). | `extract a`, `statement`, `entangl`, `private method` |
| Do arguments belong together? | Check the entire group (F7). If grouping a subset, explain why the other inputs vary independently or state what is unknown. Check whether the type captures real constraints (SEE10, SEE21) or merely shortens the list (CLA62). Count what the reader must track (SEE42). | `parameter list`, `parameter object`, `primitive obsession`, `named argument`, `group` |
| Does a flag select behavior? | Distinguish setting a value from selecting an operation (M16). Compare a named argument (LON56), a policy enum (LON58), separate calls (M16, KAP40), and classes for different behavior (CLA35). | `boolean`, `flag`, `retry` |
| How should a caller detect absence or failure? | Check who handles the error (O7, W16). Compare throwing (M17), a nullable value, an empty optional (LON8), and a result carrying details (LON9, RIS22). Check routine user input, process boundaries, and whether callers need a reason. | `throwing`, `handle exception`, `return null`, `empty optional`, `result type`, `either value` |
| Can callers tell returned values apart? | Compare naming fields (FAE63) with a dedicated type or record with named components (O25, RIS14, LON86). Check how callers read positional values. | `pair`, `tuple`, `field name` |

## Names

| Question | What distinguishes the options | Search terms |
|---|---|---|
| Which name would the caller recognize? | Check the team's domain term (F11, D10, M10, W20). Keep meaningful pattern roles (M29). Check for redundant words (O41) and storage details callers need not know (W18, LON10). | `problem domain`, `domain term`, `pattern`, `implementation detail` |
| Is a long name carrying too much? | Compare a descriptive private name (M8) with a shorter precise name and an interface comment (O9, O10, S2). Consider moving behavior when the name repeats its sole input (W23). | `long name`, `method name`, `interface comment` |
| Does an affix help? | For an interface prefix compare M13 with W21's local convention exception. For an accessor compare M15 with NOB70's distinction between simple access and a lookup. For an async suffix check whether a route or contract fixes the name (KAP78). | `interface name`, `prefix`, `accessor`, `async` |
