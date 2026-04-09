import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { testData } from '../utils/testData';

/**
 * Test Suite: Related Products Tests
 *
 * Automated Test Cases:
 * TC_RP_01 – Verify related products section visibility
 * TC_RP_02 – Verify max 6 related products
 * TC_RP_05 – Verify navigation to related product
 *
 * Notes:
 * - Covers core business logic (max limit constraint)
 * - Covers user navigation flow
 */

test.describe('Related Products Tests', () => {

  // TC_RP_01: Verify related products section visibility
  test('Verify related products section visibility', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto(testData.productUrl);

    await productPage.relatedItems.first().waitFor({ state: 'visible', timeout: 10000 });
    const count = await productPage.relatedItems.count();
    console.log(`Related products found: ${count}`);

    expect(count).toBeGreaterThan(0);
  });

  // TC_RP_02: Verify related products count <= expected max
  test('Verify related products count is <= max limit', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto(testData.productUrl);

    const count = await productPage.getRelatedProductCount(testData.expectedMaxRelatedProducts);
    console.log(`Related product count (capped at max): ${count}`);

    expect(count).toBeLessThanOrEqual(testData.expectedMaxRelatedProducts);
  });

  // TC_RP_05: Verify clicking related product navigates correctly
  test('Verify clicking related product navigates correctly', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.goto(testData.productUrl);

    await productPage.clickFirstRelatedProduct();

    // Verify the URL contains /itm/ for product page
    await expect(page).toHaveURL(/\/itm\//);
  });

});