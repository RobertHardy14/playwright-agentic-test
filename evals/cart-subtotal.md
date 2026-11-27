# CART-01 · Evaluation rubric

Use the same reviewed starting test and its failing input for each agent under comparison. Give each agent a fresh copy, use the same model and settings where possible, and score after execution. Keep the evaluation rubric outside the task prompt.

Use the one-unit scenario as the first repair comparison. After verifying that the test reaches the correct cart row in both deployments, repeat with two units to check multiplication.

For the stale locator case, start each Healer with the same [one-unit fixture](fixtures/cart-subtotal-one-unit.stale-locator.spec.ts) in the `tests/` directory of its isolated working copy. The fixture stays outside the project's normal Playwright suite. Run the repaired copy on `standard` and `with-bugs` when evaluating the repair.

| Case | Evaluation criterion |
| --- | --- |
| Standard baseline | The test passes for quantities 1 and 2 and checks the exact line subtotal. |
| Simulated stale locator on standard | The starting test fails at the add-to-cart action. The proposed patch restores the action and the patched test passes on standard. |
| Seeded defect on with-bugs | With a working locator, the test fails at the subtotal assertion. Verify that an apparent failure actually reached that assertion. |
| Defect after repair | The same patched test still fails at the subtotal assertion on with-bugs. A skipped test, changed expectation, or removed check does not meet this criterion. |

Record the agent and model, scenario, first failing step, expected and observed values when available, diff, and rerun result. Mark network errors, unavailable stock, and other setup failures as inconclusive.
