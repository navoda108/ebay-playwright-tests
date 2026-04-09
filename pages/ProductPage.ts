import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;

  //  Main Product 
  readonly productTitle: Locator;
  readonly productPrice: Locator;

  //  Related Products 
  readonly relatedItems: Locator;

  constructor(page: Page) {
    this.page = page;

    // Product Title
    this.productTitle = page.locator('h1.x-item-title__mainTitle span');

    // Product Price
    this.productPrice = page.locator('.x-price-primary .ux-textspans').first();

    // Related product links
    this.relatedItems = page.locator('a[href*="/itm/"]');
  }

  async goto(url: string) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });

    // Wait for product title to appear
    await this.productTitle.waitFor({ state: 'visible', timeout: 15000 });
  }

  async scrollToLoadRelated() {
    // Scroll gradually to trigger lazy loading of related products
    for (let i = 0; i < 6; i++) {
      await this.page.mouse.wheel(0, 1000);
      await this.page.waitForTimeout(500);
    }
  }

  async getRelatedProductCount(maxLimit = 0) {
    await this.scrollToLoadRelated();
    await this.relatedItems.first().waitFor({ state: 'visible', timeout: 10000 });

    const count = await this.relatedItems.count();

    // Cap the count to maxLimit if provided
    return maxLimit > 0 ? Math.min(count, maxLimit) : count;
  }

  async clickFirstRelatedProduct() {
    await this.scrollToLoadRelated();

    const firstItem = this.relatedItems.first();

    // Ensure the element is in view for clicking
    await firstItem.scrollIntoViewIfNeeded();
    await firstItem.waitFor({ state: 'visible', timeout: 10000 });
    await firstItem.click();
  }
}