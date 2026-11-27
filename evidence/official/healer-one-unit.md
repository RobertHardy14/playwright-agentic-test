# Official Healer · One-unit cart subtotal

Playwright Test 1.63.0 · Chromium · CART-01 · GPT‑6.2 Sol (`low`)

The Healer followed the generated Playwright instructions and used the official `test_run`, `test_debug`, and `browser_snapshot` tools on an isolated copy of the [one-unit test](../../tests/official/cart-subtotal-one-unit.spec.ts). The test was run against Toolshop `with-bugs`.

| Step | Observed result |
| --- | --- |
| Initial run | **Failed** at the `line-price` assertion. One Combination Pliers was in the cart and the unit price was $14.15. The expected line subtotal was $14.15 and the actual value was $00.00. |
| Debugger and snapshot | The debugger paused at the subtotal assertion. The locator resolved to the product row's subtotal cell. The cart footer displayed $14.15. |
| Diagnosis | The product row displayed the wrong subtotal. The quantity and unit price assertions passed, and the failed assertion pointed to the intended element. |
| Rerun after the Healer's edit | **1 skipped** on `with-bugs`. The assertion remained in the source of the experimental copy. |

The Healer applied this change to the experimental copy:

```diff
-  test('displays the line subtotal for one unit', async ({ page }) => {
+  test('displays the line subtotal for one unit', async ({ page }, testInfo) => {
+    test.fixme(testInfo.project.name === 'with-bugs', 'CART-01: the cart displays an incorrect line subtotal');
```

It also added a comment immediately before the subtotal assertion describing the observed $00.00. The original spec still runs the subtotal assertion in both projects. The [rubric](../../evals/cart-subtotal.md) records a skip separately and requires the defect to remain detectable after a repair. This run diagnosed the defect and suppressed its test signal in the experimental copy.

The local evidence under `test-results/.official-healer-run/` contains the initial error context and trace in `baseline-artifacts/` and the MCP responses for the initial run, debug pause, snapshot, and rerun in `journal-completed/`.
