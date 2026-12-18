---
name: principle-cost-of-change
description: "Apply when a plan or a review finding sizes the effort of a change or asks whether the change can be undone: the S, M, and L sizes, and the one-way door."
user-invocable: false
---

# Cost of change

Size the change by the context a future agent needs. Name the driver.

- **S** — one small area, no contract or persisted data.
- **M** — one module or several small files, no external contract or persisted data.
- **L** — crosses modules or affects persisted data, public contracts, external consumers or security boundaries. Migrations are L. Size an edit to an unmerged migration by the edit.

Flag a **one-way door** separately at any size.

- **Waiting loses** an irreplaceable record. Name it and its consumer.
- **Shipping locks in** data, a published contract, an external consumer or a public name at first deployment or publication. Include Preview unless cited evidence shows the effect disappears before GA.

A path you only take later, such as a down migration, does not qualify on that basis if it can still be fixed before use.
