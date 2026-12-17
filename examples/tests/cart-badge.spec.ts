import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

// Boundary values from lesson 2 (FL-4.2.2): 0, 1 and 6 items.
test.describe('Cart badge boundaries', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).loginAsStandardUser();
  });

  test('0 items: no badge', async ({ page }) => {
    await expect(new InventoryPage(page).cartBadge).toHaveCount(0);
  });

  test('1 item: badge shows 1', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItems(1);
    await expect(inventory.cartBadge).toHaveText('1');
  });

  test('6 items: badge shows 6 and nothing is left to add', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItems(6);
    await expect(inventory.cartBadge).toHaveText('6');
    await expect(inventory.addButtons).toHaveCount(0);
  });

  test('removing the last item hides the badge', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addItems(1);
    await inventory.removeOneItem();
    await expect(inventory.cartBadge).toHaveCount(0);
  });
});
