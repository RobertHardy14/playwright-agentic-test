// spec: specs/official/cart-subtotal.md
// seed: tests/seed.spec.ts
import { expect, test } from '@playwright/test';

test.describe('Cart line subtotal (CART-01)', () => {
  test('displays the line subtotal for two units', async ({ page }) => {
    const productName = 'Combination Pliers';
    const requestedQuantity = 2;

    // Start as a guest on the Toolshop catalog in a fresh browser context with an empty cart.
    await page.goto('/');
    await expect(page).toHaveTitle(/Toolshop/i);
    const productCard = page.getByRole('heading', { name: productName, exact: true });
    await expect(productCard).toBeVisible();
    const cartLink = page.getByTestId('nav-cart');
    await expect(cartLink.filter({ hasText: /[1-9]\d*/ })).toHaveCount(0);

    // Open the Combination Pliers product from the catalog. Record the unit price shown on the product detail page.
    await productCard.click();
    await expect(page.getByRole('heading', { name: productName, exact: true, level: 1 })).toBeVisible();
    const detailPrice = page.getByTestId('unit-price');
    await expect(detailPrice).toHaveText(/^\$?\d+\.\d{2}$/);
    const [dollars, cents] = (await detailPrice.innerText()).trim().replace(/^\$/, '').split('.');
    const unitPriceCents = Number(dollars) * 100 + Number(cents);
    expect(unitPriceCents).toBeGreaterThan(0);

    // Enter 2 directly in the Quantity field and move focus out of the field.
    const detailQuantity = page.getByTestId('quantity');
    await detailQuantity.fill('2');
    await detailQuantity.press('Tab');
    await expect(detailQuantity).toHaveValue(String(requestedQuantity));

    // Select Add to cart and open the cart from the site navigation.
    await page.getByTestId('add-to-cart').click();
    await cartLink.click();
    const row = page.getByRole('row').filter({ has: page.getByTestId('product-title').filter({ hasText: productName }) });
    await expect(row).toBeVisible();

    // In the Combination Pliers row, read Quantity, Price, and the row's Total cell. Calculate the expected subtotal as the product page's unit price in cents multiplied by 2.
    const expectedSubtotalCents = unitPriceCents * requestedQuantity;
    const formatPrice = (amountInCents: number) => '$' + (amountInCents / 100).toFixed(2);
    await expect(row.getByTestId('product-quantity')).toHaveValue(String(requestedQuantity));
    await expect(row.getByTestId('product-price')).toHaveText(formatPrice(unitPriceCents));
    await expect(row.getByTestId('line-price'), 'Combination Pliers line subtotal').toHaveText(formatPrice(expectedSubtotalCents));
  });
});
