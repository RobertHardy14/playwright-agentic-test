# CART-01 · Live verification

On 2026-11-24, a browser probe ran the cart flow against both Toolshop deployments. Each case started as a guest in a fresh browser context. The product was Combination Pliers, priced at $14.15 on both product pages and in both carts.

| Deployment | Cart quantity | Expected line subtotal | Observed line subtotal | Result |
| --- | ---: | ---: | ---: | --- |
| Standard | 1 | $14.15 | $14.15 | Pass |
| Standard | 2 | $28.30 | $28.30 | Pass |
| With bugs | 1 | $14.15 | $00.00 | Fail |
| With bugs | 2 | $28.30 | $00.00 | Fail |

The cart labels the row subtotal `Total`. In the with-bugs deployment, the product page's `+` button left the quantity at `1`. Entering `2` directly in the quantity field produced a cart row with quantity `2`.

The button's `data-test="add-to-cart"` selector worked in both deployments. In the with-bugs deployment the button did not match the exact accessible name `Add to cart`. Verify the setup reaches the cart row before scoring a subtotal failure.
