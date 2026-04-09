import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { testData } from '../utils/testData';

/**
 * Test Suite: Main Product Tests
 *
 * Automated Test Cases:
 * TC_MP_01 – Verify product details display
 * TC_MP_03 – Verify price display (partial validation via visibility)
 *
 * Notes:
 * - Validates critical UI elements (title & price)
 * - Ensures main product page loads correctly
 */

test.describe('Main Product Tests', () => {

    test('Verify product details are displayed', async ({ page }) => {
        const productPage = new ProductPage(page);

        await productPage.goto(testData.productUrl);

        // Validate product title is visible
        await expect(productPage.productTitle).toBeVisible();

        // Validate product price is visible (updated locator to avoid strict mode violation)
        await expect(productPage.productPrice).toBeVisible();
    });

});