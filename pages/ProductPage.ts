import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URLS } from '../utils/constants';

export class ProductPage extends BasePage {
  readonly productsMenuLink: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsTitle: Locator;
  readonly viewProductLink: Locator;

  // Product detail page elements
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly productAvailability: Locator;
  readonly addToCartButton: Locator;

  // Cart modal and cart elements
  readonly viewCartModalLink: Locator;
  readonly cartItemsTable: Locator;

  constructor(page: Page) {
    super(page);
    this.productsMenuLink = page.locator('a[href="/products"]');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsTitle = page.locator('h2.title:has-text("Searched Products")');
    // First product "View Product" link
    this.viewProductLink = page.locator('.features_items .col-sm-4').first().locator('a[href^="/product_details/"]');

    this.productName = page.locator('.product-information h2');
    // Use .last() to select the inner <span> with just the price text, avoiding strict mode
    // violation when the outer span also contains "Rs." alongside quantity text.
    this.productPrice = page.locator('.product-information span:has-text("Rs.")').last();
    this.productAvailability = page.locator('.product-information p:has-text("Availability:")');
    this.addToCartButton = page.locator('button.cart');

    // Modal popup link to view cart
    this.viewCartModalLink = page.locator('.modal-content a[href="/view_cart"]');
    this.cartItemsTable = page.locator('#cart_info_table');
  }

  /**
   * Navigate to the home page.
   */
  async navigate(): Promise<void> {
    await this.page.goto(BASE_URLS.PRODUCTS, { waitUntil: 'domcontentloaded' });
    // Wait for the Products menu link to be visible (ad-heavy site, needs extra patience)
    await expect(this.productsMenuLink).toBeVisible({ timeout: 20000 });
  }

  /**
   * Go to the Products page.
   */
  async goToProducts(): Promise<void> {
    await this.productsMenuLink.click();
    // automationexercise.com is ad-heavy; wait for DOM to settle before asserting search input
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.searchInput).toBeVisible({ timeout: 20000 });
  }

  /**
   * Search for a product.
   */
  async searchProduct(name: string): Promise<void> {
    await this.searchInput.fill(name);
    await this.searchButton.click();
    await expect(this.searchedProductsTitle).toBeVisible();
  }

  /**
   * Verify search results are displayed.
   */
  async verifySearchResultsVisible(): Promise<void> {
    await expect(this.viewProductLink).toBeVisible();
  }

  /**
   * Open the first product details.
   */
  async openFirstProduct(): Promise<string> {
    // Return the product name from the listing to verify it on details page
    const listingName = await this.page.locator('.features_items .col-sm-4').first().locator('.productinfo p').textContent();
    await this.viewProductLink.click();
    await expect(this.productName).toBeVisible();
    return listingName?.trim() || '';
  }

  /**
   * Verify details of the product on the detail page.
   */
  async verifyProductDetails(expectedName: string): Promise<{ name: string; price: string; availability: string }> {
    const name = (await this.productName.textContent())?.trim() || '';
    const price = (await this.productPrice.textContent())?.trim() || '';
    const availabilityText = (await this.productAvailability.textContent())?.trim() || '';
    const availability = availabilityText.replace('Availability:', '').trim();

    expect(name.toLowerCase()).toContain(expectedName.toLowerCase());
    expect(price).not.toBe('');
    expect(availabilityText).toContain('In Stock');

    return { name, price, availability };
  }

  /**
   * Add the product to the cart.
   */
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
    await expect(this.viewCartModalLink).toBeVisible();
  }

  /**
   * Open the cart page.
   */
  async goToCart(): Promise<void> {
    await this.viewCartModalLink.click();
    await expect(this.cartItemsTable).toBeVisible();
  }

  /**
   * Verify product exists in the cart.
   */
  async verifyProductInCart(name: string): Promise<void> {
    const cartProductLink = this.cartItemsTable.locator('.cart_description a');
    await expect(cartProductLink).toBeVisible();
    const cartProductName = await cartProductLink.textContent();
    expect(cartProductName?.trim().toLowerCase()).toContain(name.toLowerCase());
  }
}
