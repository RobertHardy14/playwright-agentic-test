# Playwright Agent Lab

A portfolio project comparing how official Playwright Test Agents and project-defined Codex agents plan, generate, and repair browser tests. The first experiment uses the cart in [Toolshop](https://practicesoftwaretesting.com/) and its [deployment with seeded defects](https://with-bugs.practicesoftwaretesting.com/).

## Phase 1 · Official Playwright agents

Run from this directory. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`.

```sh
npm ci
npx playwright install chromium
npm run agents:init
npm test -- tests/seed.spec.ts
```

Open this project directory in Codex. Invoke the agents explicitly, one at a time, so each output can be reviewed before it becomes the next agent's input.

The three agent definitions set `model = "gpt-6.2-sol"` and `model_reasoning_effort = "low"`. `npm run agents:init` reapplies these settings whenever it regenerates the definitions.

1. **Planner** (`playwright_test_planner`). Explore standard Toolshop using `tests/seed.spec.ts`. Read `requirements/cart.md` and save the plan to `specs/official/cart-subtotal.md`.
2. **Generator** (`playwright_test_generator`). Turn the plan into Playwright tests under `tests/official/` and run the generated tests on standard Toolshop.
3. **Healer** (`playwright_test_healer`). Investigate the failing test in a separate run for each case. Give it the test, the failing command and its evidence. Keep a copy of the original test and record the result before restoring it for the next run.

After generation, pass the same generated test file to `npm test -- <file>` and `npm run test:with-bugs -- <file>`. See [the evaluation rubric](evals/cart-subtotal.md) for how to score repairs and [the live verification log](evidence/manual-run.md) for the baseline evidence.

The first Planner and Generator run produced [the cart test plan](specs/official/cart-subtotal.md) and two specs. See [the run summary](evidence/official/run-summary.md) for the results on both deployments.

The [first Healer run](evidence/official/healer-one-unit.md) diagnosed the incorrect subtotal in the one-unit case and marked its experimental copy `fixme` on the `with-bugs` project.

If your environment requires a browser proxy, set `TOOLSHOP_PROXY_SERVER` to your configured proxy URL before starting Codex or running the tests.

## Phase 2 · Custom Codex agents

- [Cart Planner](.codex/agents/cart_planner.toml) links independent scenarios to requirement IDs and identifies the source of each expected result.
- [Cart Generator](.codex/agents/cart_generator.toml) replays each scenario, adds requirement traceability to its test, and verifies quantity, unit price, and subtotal independently.
- [Cart Healer](.codex/agents/cart_triage.toml) classifies failures, verifies test repairs in an isolated copy, and reports product defects with the original assertions active.

All three use GPT-6.2 Sol with `low` reasoning. The [CART-01 run summary](evidence/official/run-summary.md#custom-agent-comparison) records the custom comparison against the official baseline.

## Demo replay · December 2026

The evidence above was recorded on November 24–29 with Combination Pliers. The one-unit price in those runs was $14.15.

The short video prepared in December replays the custom Healer repair from November 28. It is not a new agent run.

Combination Pliers was out of stock when that replay was recorded, so the demo uses Pliers. In the replay, the Pliers line subtotal was $12.01 on the standard shop. The same repaired test, run on the shop with bugs, expected $12.01 and received $00.00.

The repair shown in the video is the custom Healer change:

```diff
-    await page.getByTestId('add-to-basket').click();
+    await page.getByTestId('add-to-cart').click();
```

The official Healer follow-up on November 29 made a different change: it matched `add-to-cart` or `add-to-basket`.

The replay specs are `tests/demo/pliers-stale.spec.ts` and `tests/demo/pliers-repaired.spec.ts`. They are excluded from `npm test`.
