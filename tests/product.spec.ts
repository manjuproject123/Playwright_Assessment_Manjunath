import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { db } from '../utils/db';
import { takeScreenshot } from '../utils/screenshot';
import { Logger } from '../utils/logger';

test.describe('Question 3 - Product Search', () => {
  let productPage: ProductPage;

  test.afterEach(async ({ page }, testInfo) => {
    const durationMs = testInfo.duration;
    const status = testInfo.status || 'failed';
    const testName = testInfo.title;
    const browserName = testInfo.project.name;

    try {
      await db.insertExecutionHistory(testName, status, durationMs, browserName);
      Logger.success(`Successfully logged test execution history for: ${testName} (${browserName})`);
    } catch (error) {
      Logger.error(`Failed to log execution history for: ${testName}`, error);
    }
  });

  test('User can search, open details, and add a product to the cart', async ({ page }) => {
    Logger.info('Starting Question 3 - Product Search');
    productPage = new ProductPage(page);

    // Retrieve search term from PostgreSQL products table
    Logger.info('Fetching product keyword from PostgreSQL...');
    const dbProduct = (await db.query('SELECT name FROM products ORDER BY id ASC LIMIT 1')).rows[0];
    const searchKeyword = dbProduct ? dbProduct.name : 'T-Shirt';
    Logger.info(`Product search keyword: "${searchKeyword}"`);

    // 1. Open the website, Navigate URL
    Logger.info('Navigating to Automation Exercise home page...');
    await productPage.navigate();

    // 2. Go to Products page and search "T-Shirt"
    Logger.info('Navigating to Products page...');
    await productPage.goToProducts();
    
    Logger.info(`Searching for product: ${searchKeyword}...`);
    await productPage.searchProduct(searchKeyword);

    // 3. Verify search results are displayed
    Logger.info('Verifying search results are visible...');
    await productPage.verifySearchResultsVisible();

    // 4. Open product detail
    Logger.info('Opening the first product detail page...');
    const productListingName = await productPage.openFirstProduct();
    Logger.info(`Opened product details for: "${productListingName}"`);

    // 5. Verify product details: Product Name, Price, Availability
    Logger.info('Verifying product details (Name, Price, Availability)...');
    const details = await productPage.verifyProductDetails(productListingName);
    Logger.info(`Verified details - Name: ${details.name}, Price: ${details.price}, Status: ${details.availability}`);

    // 6. Add to Cart
    Logger.info('Adding product to cart...');
    await productPage.addToCart();

    // 7. Go to Cart
    Logger.info('Navigating to cart page...');
    await productPage.goToCart();

    // 8. Verify product exists in cart
    Logger.info(`Verifying product "${details.name}" is present in cart...`);
    await productPage.verifyProductInCart(details.name);

    // 9. Capture screenshot
    Logger.info('Capturing cart verification screenshot...');
    const screenshotPath = await takeScreenshot(page, 'automation_exercise_cart_success');
    Logger.info(`Screenshot saved to: ${screenshotPath}`);
  });
});
