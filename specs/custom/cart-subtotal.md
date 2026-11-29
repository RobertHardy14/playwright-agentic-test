# Cart line subtotal test plan

## Application Overview

Standard Toolshop at https://practicesoftwaretesting.com/. Source: requirements/cart.md (CART-01, supplied verbatim by the caller).

### Requirement and expected result

CART-01 requires the named product’s cart line subtotal to equal its product detail unit price multiplied by the requested quantity. The requirement supplies the product, quantities 1 and 2, fresh empty carts, and direct field entry for quantity 2. The expected unit price comes from the product detail page and the quantity comes from the scenario input. Calculate the expected subtotal in integer cents before reading the cart. CART-01 also requires matching the product name, requested quantity, and unit price in the cart.

### Live observations

- CART-01-01: The detail page displayed $14.15 and default quantity 1. The Combination Pliers cart row displayed quantity 1, Price $14.15, and Total $14.15.
- CART-01-02: The detail page displayed $14.15. Directly entering 2 before Add to cart produced a Combination Pliers cart row with quantity 2, Price $14.15, and Total $28.30.

### Evidence limits and ambiguity

Each scenario used a separate planner setup with the seed. The Cart link was absent before adding in both sessions. The empty cart table itself was not opened before adding. The UI labels the line subtotal Total and also shows a cart total in the footer. Use the Total cell scoped to the Combination Pliers item row. No unresolved requirement questions.

## Test Scenarios

### 1. CART-01 cart line subtotal

**Seed:** `tests/seed.spec.ts`

#### 1.1. CART-01-01 — Combination Pliers, quantity 1 (CART-01)

**File:** `tests/custom/cart-subtotal-1-unit.spec.ts`

**Steps:**
  1. Run tests/seed.spec.ts in a fresh browser context on standard Toolshop. Start on the catalog with an empty cart.
    - expect: The catalog shows Combination Pliers and the navigation has no cart link before the add.
  2. Open Combination Pliers and capture its displayed unit price from the product detail page. Use requested quantity 1. Leave the detail Quantity field at its default.
    - expect: The detail heading is Combination Pliers and the Quantity field contains 1.
    - expect: Parse the detail price as integer cents and multiply by the requested quantity 1. For the observed detail price of $14.15, 1 × 1415¢ = 1415¢ ($14.15).
  3. Click Add to cart once and open Cart. Locate the item row by its Combination Pliers cell.
    - expect: The row shows the exact product name Combination Pliers and quantity 1.
    - expect: The row’s Price cell equals the captured product detail unit price.
    - expect: The named row’s Total cell equals the independently calculated subtotal formatted as USD with two decimal places. Read the subtotal within the product row.

#### 1.2. CART-01-02 — Combination Pliers, quantity 2 (CART-01)

**File:** `tests/custom/cart-subtotal-2-unit.spec.ts`

**Steps:**
  1. Run tests/seed.spec.ts in a fresh browser context on standard Toolshop. Start on the catalog with an empty cart.
    - expect: The catalog shows Combination Pliers and the navigation has no cart link before the add.
  2. Open Combination Pliers and capture its displayed unit price from the product detail page. Use requested quantity 2. Enter 2 directly in the detail Quantity field before adding.
    - expect: The detail heading is Combination Pliers and the Quantity field contains 2.
    - expect: Parse the detail price as integer cents and multiply by the requested quantity 2. For the observed detail price of $14.15, 2 × 1415¢ = 2830¢ ($28.30).
  3. Click Add to cart once and open Cart. Locate the item row by its Combination Pliers cell.
    - expect: The row shows the exact product name Combination Pliers and quantity 2.
    - expect: The row’s Price cell equals the captured product detail unit price.
    - expect: The named row’s Total cell equals the independently calculated subtotal formatted as USD with two decimal places. Read the subtotal within the product row.
