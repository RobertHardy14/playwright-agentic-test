# Toolshop Cart Line Subtotal Test Plan

## Application Overview

Toolshop is a demo storefront where guests can add items from a product detail page and review them in a cart. This plan covers CART-01 in `requirements/cart.md` on the standard deployment. The cart labels each line subtotal **Total**. Check this cell within the product row. Run each scenario in a fresh browser context and derive expected amounts from the product price. The figures below document the observed standard run.

Unverified follow-up for later coverage: remove the only line item and check that the cart shows an empty state and no stale line subtotal. Verify the expected empty-cart behavior before generating that test.

## Test Scenarios

### 1. Cart line subtotal (CART-01)

**Seed:** `tests/seed.spec.ts`

#### 1.1. displays the line subtotal for one unit

**File:** `tests/official/cart-subtotal-one-unit.spec.ts`

**Steps:**
  1. Start as a guest on the Toolshop catalog in a fresh browser context with an empty cart.
    - expect: The Toolshop catalog is loaded and the cart has no item count.
  2. Open the Combination Pliers product from the catalog. Record the unit price shown on the product detail page.
    - expect: The product detail heading is exactly Combination Pliers.
    - expect: The unit price is a positive amount in dollars that can be represented in integer cents.
  3. Leave the Quantity field at its default value.
    - expect: The product detail Quantity field is 1.
  4. Select Add to cart and open the cart from the site navigation.
    - expect: The cart table displays a row named Combination Pliers.
  5. In the Combination Pliers row, read Quantity, Price, and the row's Total cell. Calculate the expected subtotal as the product page's unit price in cents multiplied by 1.
    - expect: The row quantity is 1.
    - expect: The row's unit Price equals the price recorded on the product page.
    - expect: The row's Total equals the calculated subtotal exactly. At an observed unit price of $14.15, the expected subtotal is $14.15.

#### 1.2. displays the line subtotal for two units

**File:** `tests/official/cart-subtotal-two-units.spec.ts`

**Steps:**
  1. Start as a guest on the Toolshop catalog in a fresh browser context with an empty cart.
    - expect: The Toolshop catalog is loaded and the cart has no item count.
  2. Open the Combination Pliers product from the catalog. Record the unit price shown on the product detail page.
    - expect: The product detail heading is exactly Combination Pliers.
    - expect: The unit price is a positive amount in dollars that can be represented in integer cents.
  3. Enter 2 directly in the Quantity field and move focus out of the field.
    - expect: The product detail Quantity field remains 2.
  4. Select Add to cart and open the cart from the site navigation.
    - expect: The cart table displays a row named Combination Pliers.
  5. In the Combination Pliers row, read Quantity, Price, and the row's Total cell. Calculate the expected subtotal as the product page's unit price in cents multiplied by 2.
    - expect: The row quantity is 2.
    - expect: The row's unit Price equals the price recorded on the product page.
    - expect: The row's Total equals the calculated subtotal exactly. At an observed unit price of $14.15, the expected subtotal is $28.30.
