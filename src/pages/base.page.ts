import { $, $$, browser } from '@wdio/globals';
import type { ChainablePromiseArray, ChainablePromiseElement } from 'webdriverio';
import type { Brand } from '../config/brands.js';

/**
 * Behavior shared by every page of both brands: the global header, the cookie banner
 * and generic waits.
 */
export default abstract class BasePage {
  constructor(protected readonly brand: Brand) {}

  /** 
   * Global header logo; its aria-label is not translated, so it is a stable brand check. 
   **/
  protected get logo(): ChainablePromiseElement {
    return $(`a.cmp-global-header__logo-link[aria-label="${this.brand.logoLabel}"]`);
  }

  /** 
   * Top-level items of the global header main navigation (Book a cruise, Destinations, ...). 
   */
  protected get mainNavItems(): ChainablePromiseArray {
    return $$('a.cmp-global-header__navlink[data-id]');
  }

  /** 
   * Returns the number of main navigation items. 
   */
  public async getMainNavItemsCount(): Promise<number> {
    return this.mainNavItems.length;
  }

  /** 
   * Current URL parsed, for assertions that should not depend on locale path segments. 
   */
  public async currentUrl(): Promise<URL> {
    return new URL(await browser.getUrl());
  }

  /** 
   * Clicks the header logo, which always returns to the brand home page. 
   */
  public async clickLogo(): Promise<void> {
    await this.logo.click();
  }

   /** 
    * Returns true if the brand logo is displayed. 
    */
  public async isLogoDisplayed(): Promise<boolean> {
    return this.logo.isDisplayed();
  }
}
