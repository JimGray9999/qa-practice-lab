import { test, expect } from '@playwright/test';
import { LoginPage, PASSWORD, USERS } from '../pages/LoginPage';

// One test per equivalence partition from lesson 2 (FL-4.2.1).
const rejected = [
  { partition: 'locked account', username: USERS.lockedOut, password: PASSWORD, message: /locked out/i },
  { partition: 'unknown username', username: 'nobody_here', password: PASSWORD, message: /do not match/i },
  { partition: 'empty username', username: '', password: PASSWORD, message: /username is required/i },
  { partition: 'empty password', username: USERS.standard, password: '', message: /password is required/i },
];

test.describe('Login partitions', () => {
  test('valid active account reaches the products page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USERS.standard, PASSWORD);
    await expect(page).toHaveURL(/inventory/);
  });

  for (const c of rejected) {
    test(`${c.partition} stays on login with an error`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.goto();
      await login.login(c.username, c.password);
      await expect(login.error).toBeVisible();
      await expect(login.error).toContainText(c.message);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }
});
