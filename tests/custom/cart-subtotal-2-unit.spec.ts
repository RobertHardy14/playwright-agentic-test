import { expect, test } from '@playwright/test';

test('CART-01-02 (CART-01) Combination Pliers line subtotal for quantity 2', async ({ page }) => {
  const productName = 'Combination Pliers';
  const requestedQuantity = 2;
  const usdPattern = /^\$\s*(\d+)\.(\d{2})$/;
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

  await page.goto('/');
  await expect(page).toHaveTitle(/Toolshop/i);
  const product = page.getByRole('link', { name: /^Combination Pliers Compare Combination Pliers/ });
  const cartLink = page.getByRole('navigation').getByRole('link', { name: 'cart', exact: true });
  await expect(product).toBeVisible();
  await expect(cartLink).toHaveCount(0);
  await product.click();

  await expect(page.getByRole('heading', { name: productName, exact: true, level: 1 })).toBeVisible();
  const detailPrice = page.getByText(usdPattern).first();
  await expect(detailPrice).toHaveText(usdPattern);
  const match = (await detailPrice.innerText()).trim().match(usdPattern);
  if (!match) throw new Error('Expected a USD unit price on the product detail page.');
  const unitPriceCents = Number(match[1]) * 100 + Number(match[2]);
  const expectedUnitPrice = usd.format(unitPriceCents / 100);
  const expectedSubtotal = usd.format((unitPriceCents * requestedQuantity) / 100);

  const detailQuantity = page.getByRole('spinbutton', { name: 'Quantity', exact: true });
  await detailQuantity.fill(String(requestedQuantity));
  await expect(detailQuantity).toHaveValue(String(requestedQuantity));
  await page.locator('[data-test="add-to-cart"]').click();
  await cartLink.click();

  const itemCell = page.getByRole('cell', { name: productName, exact: true });
  const row = page.getByRole('row').filter({ has: itemCell });
  await expect(row.getByRole('cell', { name: productName, exact: true })).toBeVisible();
  await expect(row.getByRole('spinbutton', { name: 'Quantity for Combination Pliers', exact: true }))
    .toHaveValue(String(requestedQuantity));
  const cells = row.getByRole('cell');
  const unitPriceCell = cells.nth(2);
  const subtotalCell = cells.nth(3);
  await expect(unitPriceCell).toHaveText(expectedUnitPrice);
  await expect(subtotalCell).toHaveText(expectedSubtotal);
});
