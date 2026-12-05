import { $$, browser } from '@wdio/globals';
import type { ChainablePromiseArray } from 'webdriverio';

import BasePage from './base.page.js';

/**
 * Brand home page (www.hollandamerica.com / www.seabourn.com).
 */
export default class HomePage extends BasePage {
  /**
   * Page headings. HAL renders one <h1>; Seabourn renders a visually hidden "Find Your Cruise
   * Vacation" <h1> plus a second one lower on the page, so this is a list, not a single element.
   */
  public get headings(): ChainablePromiseArray {
    return $$('h1');
  }

  /**
   * "Search" call-to-action of the cruise search widget. The widget is rendered more than once
   * (desktop/mobile and a second copy lower on HAL), so the first visible one is returned.
   */
  public async getSearchButton(): Promise<WebdriverIO.Element> {
    const button = await $$(this.brand.searchButtonSelector).find((el) => el.isDisplayed());
    if (!button) {
      throw new Error(`No visible search button matches "${this.brand.searchButtonSelector}"`);
    }
    return button;
  }

  /** Opens the brand home page and gets it ready for interaction. */
  public async open(): Promise<void> {
    await browser.url(this.brand.baseUrl);
    await this.waitForPageLoad();
    await this.dismissCookieBanner();
  }

  /** True when the browser is on the brand home page (root or a locale root such as /en, /es). */
  public async isOnHomePage(): Promise<boolean> {
    const url = await this.currentUrl();
    const isBrandHost = url.hostname.endsWith(this.brand.domain);
    const isLocaleRoot = /^\/([a-z]{2}(-[a-z]{2})?\/?)?([a-z]{2}\/?)?$/i.test(url.pathname);
    return isBrandHost && isLocaleRoot;
  }

  /** Clicks the cruise search "Search" button (no filters = all cruises). */
  public async clickSearch(): Promise<void> {
    const button = await this.getSearchButton();
    await button.scrollIntoView({ block: 'center' });
    await button.waitForClickable({ timeout: 15_000 });
    await button.click();
  }
}
