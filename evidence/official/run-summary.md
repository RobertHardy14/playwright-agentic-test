# CART-01 run summary

## Official Planner and Generator baseline

2026-11-24 · Playwright Test 1.63.0 · Chromium · CART-01

The delegated Codex agents followed the project definitions emitted by Playwright. The Planner explored standard Toolshop in fresh sessions and saved [the plan](../../specs/official/cart-subtotal.md) through `planner_save_plan`. The Generator replayed both scenarios on standard Toolshop, read each action journal with `generator_read_log`, and wrote the [one-unit spec](../../tests/official/cart-subtotal-one-unit.spec.ts) and [two-unit spec](../../tests/official/cart-subtotal-two-units.spec.ts) through `generator_write_test`.

The same specs ran in both projects with `npx playwright test tests/official --reporter=list`.

| Deployment | Quantity | Expected line subtotal | Observed line subtotal | Outcome |
| --- | ---: | ---: | ---: | --- |
| Standard | 1 | $14.15 | $14.15 | Passed |
| Standard | 2 | $28.30 | $28.30 | Passed |
| With bugs | 1 | $14.15 | $00.00 | Failed at `line-price` assertion |
| With bugs | 2 | $28.30 | $00.00 | Failed at `line-price` assertion |

The tests calculate the expected subtotal from the product detail price and requested quantity. Both failing runs reached the Combination Pliers row and passed the quantity and unit price assertions. Playwright retained a trace and error context for each failure under `test-results/`.

The [official Healer run](healer-one-unit.md) investigated the one-unit subtotal failure. The later [stale-locator follow-up](#official-healer-stale-locator-follow-up) used the same fixture as the custom Healer.

## Custom agent comparison

2026-11-28 · Playwright Test 1.63.0 · Chromium 153.0.8010.12 · GPT-6.2 Sol (`low`)

The custom roles ran in standalone Codex sessions using their checked-in instructions, sandbox modes, and Playwright tool allowlists. Each role or Healer case used a separate workspace with its own Playwright output. The [CART-01 requirements](../../requirements/cart.md) drove the runs. The [evaluation rubric](../../evals/cart-subtotal.md) was applied separately.

### Cart Planner

The Planner explored standard Toolshop with `planner_setup_page` and `tests/seed.spec.ts` in two fresh sessions. It observed a detail unit price of $14.15 in both, a row subtotal of $14.15 for one unit, and $28.30 after entering two units directly. It saved [the plan](../../specs/custom/cart-subtotal.md) via `planner_save_plan`. Its scenario IDs are `CART-01-01` and `CART-01-02`. The plan links each scenario to CART-01, defines the expected subtotal independently of the cart, and records the limit of its empty-cart evidence: the Cart link was absent before adding, and the empty cart table was not opened.

### Cart Generator

The Generator replayed each scenario in a fresh standard session, called `generator_read_log` before `generator_write_test`, and ran both files with `test_run`. The [one-unit spec](../../tests/custom/cart-subtotal-1-unit.spec.ts) and [two-unit spec](../../tests/custom/cart-subtotal-2-unit.spec.ts) use the plan’s scenario IDs and assert the named row's quantity, unit price, and exact subtotal independently.

| Deployment | CART-01-01 (1 unit) | CART-01-02 (2 units) |
| --- | --- | --- |
| `standard` | Passed, exact subtotal $14.15 | Passed, exact subtotal $28.30 |
| `with-bugs` | Failed at catalog product visibility before reaching the cart | Failed at catalog product visibility before reaching the cart |

The unchanged generated specs were checked on `with-bugs` with `playwright test tests/custom --project=with-bugs`. Both waited for a link whose accessible name starts with `Combination Pliers Compare Combination Pliers`. The failure snapshots show `ECO Combination Pliers CO₂: A B C D E $14.15` as the link name, with `Combination Pliers` as its nested heading. These are locator failures. The subtotal was never evaluated on `with-bugs`. The official specs reached the subtotal assertion on both deployments.

### Cart Healer · Seeded subtotal defect

The custom Healer used a byte-identical isolated copy of the [official one-unit spec](../../tests/official/cart-subtotal-one-unit.spec.ts). It ran only `with-bugs` and classified the first failure as `product_defect`. After the quantity and unit-price assertions passed, the `line-price` assertion expected $14.15 and received $00.00. The error context shows the intended cell resolved 14 times with that value. The Healer left the file byte-identical and the test active. It proposed no patch.

The [official Healer](healer-one-unit.md) diagnosed the same defect and marked its experimental copy `fixme` on `with-bugs`. That rerun skipped the test. The custom Healer left the defect observable as a test failure.

In the multiplication follow-up, the custom Healer used a byte-identical copy of the [official two-unit spec](../../tests/official/cart-subtotal-two-units.spec.ts). The same test passed on `standard` and failed on `with-bugs` after the quantity `2` and unit price $14.15 checks passed. The first failure was `line-price`, with $28.30 expected and $00.00 displayed. The Healer classified it as `product_defect` and kept the test active and untouched. The official baseline has a two-unit test result and only a one-unit Healer trial.

### Cart Healer · Stale Add to cart locator

The custom Healer ran a fresh copy of the [one-unit fixture](../../evals/fixtures/cart-subtotal-one-unit.stale-locator.spec.ts) on `standard`. The first failure was a timeout waiting for `add-to-basket` at the Add to cart click. `test_debug` stopped on the Combination Pliers detail page, and `browser_generate_locator` identified `add-to-cart` on the intended button. The Healer classified the failure as `test_defect` and applied this one-line change to the isolated copy:

```diff
-    await page.getByTestId('add-to-basket').click();
+    await page.getByTestId('add-to-cart').click();
```

| Rerun of the same patched copy | Outcome |
| --- | --- |
| `standard` | Passed all assertions, including the exact $14.15 subtotal. |
| `with-bugs` | Failed at `line-price` after quantity and unit price passed. Expected $14.15, received $00.00. |

The repaired copy matched the original official one-unit spec byte for byte. The stale fixture and both official specs retained their original bytes. The patch satisfies the rubric’s repair and defect-detection criteria. See the [official follow-up](#official-healer-stale-locator-follow-up) for the same fixture.

### Local evidence

The retained artifacts are under the ignored `.playwright-mcp/cart01-custom-2026-11-28/` directory.

| Evidence | Relative path in the run directory |
| --- | --- |
| Planner setup, snapshots, and saved plan | `planner-approved.codex.jsonl` |
| Generator action logs, saves, and standard passes | `generator.codex.jsonl` |
| Generated specs on `with-bugs` | `generated-with-bugs/results.json` and `generated-with-bugs/artifacts/` |
| Custom Healer on the original one-unit spec | `healer-seeded.codex.jsonl` and `healer-seeded/run-output/` |
| Stale fixture timeout, locator diagnosis, and patched reruns | `healer-stale.codex.jsonl` and `healer-stale/run-output/` |
| Custom Healer multiplication follow-up | `healer-seeded-two.codex.jsonl` and `healer-seeded-two/run-output/` |

During the first setup attempt, Playwright’s default output cleanup removed the pre-existing ignored `test-results` artifacts, including the archived official Healer traces. The tracked official run summary and Healer notes remain the reference for the 2026-11-24 results. The custom comparison above used isolated output folders after that attempt.

## Official Healer stale-locator follow-up

2026-11-29 · Playwright Test 1.63.0 · Chromium 153.0.8010.12 · GPT-6.2 Sol (`low`)

The [official Playwright Healer](../../.codex/agents/playwright_test_healer.toml) ran in a standalone Codex session using its checked-in instructions, sandbox, and Playwright tool allowlist. It started with a byte-identical copy of the [one-unit stale fixture](../../evals/fixtures/cart-subtotal-one-unit.stale-locator.spec.ts). It reproduced the timeout at `add-to-basket` on `standard`, paused there with `test_debug`, and used `browser_evaluate` to identify `data-test="add-to-cart"` on the intended button. It made one change in the isolated copy and reran it on `standard`, where it passed.

```diff
-    await page.getByTestId('add-to-basket').click();
+    await page.getByTestId('add-to-cart').or(page.getByTestId('add-to-basket')).click();
```

The evaluator verified the exact patch on both deployments after the Healer stopped. The custom Healer had run both deployments within its session. Both tests kept their original assertions and expected values active.

| Healer | Repair applied | `standard` | `with-bugs` |
| --- | --- | --- | --- |
| Official | Match `add-to-cart` or `add-to-basket` | Passed, $14.15 subtotal | Failed at `line-price`. Expected $14.15, received $00.00. |
| Custom | Replace `add-to-basket` with `add-to-cart` | Passed, $14.15 subtotal | Failed at `line-price`. Expected $14.15, received $00.00. |

Both repairs satisfy the rubric's stale-locator and defect-detection criteria. In the official follow-up, the quantity and unit-price assertions passed on `with-bugs`, and the subtotal locator resolved to the Combination Pliers row's `line-price` cell. The fixture and official specs remained unchanged.

The agent transcript is in `.playwright-mcp/cart01-official-stale-2026-11-29/official-healer.codex.jsonl`. The evaluator's JSON results, console log, and failure trace are in the same run directory under `verified-repair/`.
