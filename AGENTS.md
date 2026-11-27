# Playwright Agent Lab

- Use the public Toolshop practice deployments defined in `playwright.config.ts`. Keep browser actions scoped to the product and cart flow.
- Use `tests/seed.spec.ts` to bootstrap exploration and `requirements/cart.md` for the expected behavior.
- Phase 1 uses the official Playwright Test Agents in `.codex/agents/`. Regenerate them with `npm run agents:init`, which reapplies the project's GPT‑6.2 Sol settings after Playwright writes the definitions.
- Save the official plan under `specs/official/` and its generated tests under `tests/official/`.
- Save the custom Planner output under `specs/custom/` and the custom Generator output under `tests/custom/`.
- Apply the evaluation rubric after the agent run using `evals/cart-subtotal.md`.
