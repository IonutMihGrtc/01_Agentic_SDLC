import { test, expect } from '@playwright/test';

test.describe('Cart flow', () => {
  test('add, update, remove, and check out cart items', async ({ page }) => {
    await page.goto('/products');
    await expect(page.locator('h1:has-text("Products")')).toBeVisible();

    await page.locator('#increase-qty-1').click();
    await page.locator('#add-to-cart-1').click();
    await expect(page.locator('nav [aria-label^="Cart with"]')).toContainText('Cart (1)');

    await page.locator('nav a:has-text("Cart")').click();
    await expect(page).toHaveURL(/\/cart/);
    await expect(page.locator('text=SmartFeeder One')).toBeVisible();

    await page.getByRole('button', { name: 'Increase SmartFeeder One quantity' }).click();
    await expect(page.locator('[aria-label="SmartFeeder One quantity"]')).toHaveText('2');

    await page.getByRole('link', { name: 'Proceed to Checkout' }).click();
    await expect(page).toHaveURL(/\/checkout/);
    await page.getByRole('button', { name: 'Place Order' }).click();
    await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();

    await page.getByRole('link', { name: 'Continue shopping' }).click();
    await page.locator('nav a:has-text("Cart")').click();
    await expect(page.locator('text=Your cart is empty')).toBeVisible();
  });
});
