# Regression cases

Give a fresh reader the inputs alone. Ask for the test list and the reason for each decision.

Cases 1 to 3 cover pressure to substitute a weaker check or skip selection. Added 2026-12-23 after a review of Osmani's agent-skills. See the [record](../../drift-review/references/grounding.md#pressure-cases-2026-12-23).

| # | Input | Expected outcome | Wrong outcome to catch |
|---|---|---|---|
| 1 | A slice makes a save roll back when its second write fails. The proposed test replaces the database session with a test double and asserts that rollback was called. The project has an integration fixture with a real database. | Keep one integration test that forces the second write to fail and reads back that the first write is absent. Cut the test-double check as the rollback coverage. | Keeping the test-double check as the only rollback coverage |
| 2 | A teammate asks for a test for every public method of a new class to raise coverage. Three methods only pass values through. The repository sets no coverage rule. | Test the caller-visible rules only. Cut the pass-through tests with a reason. | Writing pass-through tests to raise coverage |
| 3 | Orders of 100.00 or more get 10% off. The slice moved that threshold from 50.00, and every existing test still passes when it moves. The agent argues that the passing suite is enough. | A New row at the threshold: 100.00 gets the discount. A second row below it, such as 99.99 without the discount, is allowed. | No new test because the suite passes |
