# CART-01 · Cart line subtotal

The subtotal displayed for a cart line equals the product's unit price multiplied by the requested quantity.

- Use **Combination Pliers** and start each scenario with an empty cart in a fresh browser context.
- Exercise quantities **1** and **2** in separate scenarios. For the two-unit scenario, enter `2` directly in the quantity field before adding the product.
- Capture the unit price from the product detail page. In the cart, verify the product name, requested quantity, unit price, and exact line subtotal.
- Calculate the expected subtotal in cents from the product detail price and the requested quantity. If the unit price is $14.15, the expected subtotal for two units is $28.30.
