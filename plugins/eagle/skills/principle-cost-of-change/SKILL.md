---
name: principle-cost-of-change
description: "Apply when a plan or a review finding sizes the effort of a change or asks whether the change can be undone: the S, M, and L sizes, and the one-way door."
user-invocable: false
---

# Cost of change

- **Size by context.** Size a cost by the context that a future agent must load to make the change. Name what drives the size.
- **S.** One small area, such as a function or a short file. No contract or persisted data.
- **M.** The context of one module, or several small files. No external contract or persisted data.
- **L.** Context across modules, or a change to persisted data, a public contract, an external consumer, or a security boundary.
- **Migrations.** A migration changes persisted data, so it is L. The exception is an edit to a migration that has not merged: size it by the edit.
- **One-way door.** Size measures effort. Flag what cannot be undone separately. A decision or a defect with either flag below is a one-way door.
- **Waiting loses.** Waiting loses a record that later work cannot recreate. Name the record and the consumer that needs it.
- **Shipping locks in.** After the change ships, it cannot be fully undone. Examples are data written in a format or by a migration, a published contract, an external consumer, and a name that leaves the codebase. Shipping means the first deploy or publication of any release type.
- **On a Preview,** "shipping locks in" stands unless a cited source shows that the data, contract, or name is discarded before GA.
- **A defect on a path that runs only later,** such as a down migration, is not a one-way door, because a later fix can reach it first.
