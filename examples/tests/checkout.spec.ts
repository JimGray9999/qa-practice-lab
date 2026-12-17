import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

// Happy path through every state in the lesson 2 state model (FL-4.2.4).
test('a standard user can buy one product', async ({ page }) => {
  await new LoginPage(page).loginAsStandardUser();

  const inventory = new InventoryPage(page);
  await inventory.addItems(1);
  await inventory.cartLink.click();
  await expect(page).toHaveURL(/cart/);

  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('Ada');
  await page.getByTestId('lastName').fill('Lovelace');
  await page.getByTestId('postalCode').fill('33880');
  await page.getByTestId('continue').click();
  await expect(page).toHaveURL(/checkout-step-two/);

  await page.getByTestId('finish').click();
  await expect(page).toHaveURL(/checkout-complete/);
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});

// Decision table rule 8 from lesson 2 (FL-4.2.3): nothing filled in.
test('checkout with an empty form shows an error', async ({ page }) => {
  await new LoginPage(page).loginAsStandardUser();
  await new InventoryPage(page).addItems(1);
  await page.goto('/checkout-step-one.html');
  await page.getByTestId('continue').click();
  await expect(page.getByTestId('error')).toContainText(/first name is required/i);
});
