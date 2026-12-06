import { browser } from '@wdio/globals';
import BasePage from './base.page.js';

/**
 * Brand home page (www.hollandamerica.com / www.seabourn.com).
 */
export default class HomePage extends BasePage {

  /**
   * Returns the cruise search button, which is the main call to action on the home page.
   */
  private get searchButton(): ChainablePromiseElement {
    const selector = process.env.BRAND === 'holland' ? 'find-cruise-desktop' : 'en-Search';
    return $(`button[data-automation-id$="${selector}"]`);
  }

  /** 
   * Opens the brand home page and gets it ready for interaction. 
   */
  public async open(): Promise<void> {
    await browser.url(this.brand.baseUrl);
  }

  /** 
   * Clicks the cruise search "Search" button (no filters = all cruises). 
   */
  public async clickSearch(): Promise<void> {
    await this.searchButton.scrollIntoView({ block: 'center' });
    await this.searchButton.waitForClickable({ timeout: 15000 });
    await this.searchButton.click();
  }

  /** 
   * True when the browser is on the brand home page 
   */
  public async isOnHomePage(): Promise<boolean> {
    const url = await this.currentUrl();
    return url.href.startsWith(this.brand.baseUrl);
  }

  /**
   * True when the cruise search button is displayed on the home page
   */
  public async isSearchButtonDisplayed(): Promise<boolean> {
    return this.searchButton.isDisplayed();
  }

  /**
   * True when the cruise search button is clickable on the home page
   */
  public async isSearchButtonClickable(): Promise<boolean> {
    return this.searchButton.isClickable();
  }
}
