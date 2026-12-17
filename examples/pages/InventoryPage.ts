import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly addButtons: Locator;
  readonly removeButtons: Locator;

  constructor(private readonly page: Page) {
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.addButtons = page.getByRole('button', { name: 'Add to cart' });
    this.removeButtons = page.getByRole('button', { name: 'Remove' });
  }

  /** Adds products from the list until `count` items are in the cart. */
  async addItems(count: number) {
    for (let i = 0; i < count; i++) {
      await this.addButtons.first().click();
    }
  }

  async removeOneItem() {
    await this.removeButtons.first().click();
  }
}
