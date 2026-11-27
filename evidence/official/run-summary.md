# Official Planner and Generator baseline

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

The [first Healer run](healer-one-unit.md) investigated the one-unit subtotal failure. The simulated stale locator comparison is pending.
