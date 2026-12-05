import { $, $$, browser } from '@wdio/globals';
import type { ChainablePromiseArray, ChainablePromiseElement } from 'webdriverio';

import type { Brand } from '../config/brands.js';

/**
 * Behaviour shared by every page of both brands: the global header, the cookie banner
 * and generic waits. Concrete pages extend this class and only add what is unique to them.
 */
export default abstract class BasePage {
  constructor(protected readonly brand: Brand) {}

  /** Global header logo; its aria-label is not translated, so it is a stable brand check. */
  public get logo(): ChainablePromiseElement {
    return $(`a.cmp-global-header__logo-link[aria-label="${this.brand.logoLabel}"]`);
  }

  /** Top-level items of the global header main navigation (Book a cruise, Destinations, ...). */
  public get mainNavItems(): ChainablePromiseArray {
    return $$('a.cmp-global-header__navlink[data-id]');
  }

  /** "X" button of the Osano cookie consent banner shown on first visit. */
  private get cookieBannerClose(): ChainablePromiseElement {
    return $('button.osano-cm-close[aria-label="Close this consent banner"]');
  }

  /** Waits until the document is fully loaded. */
  public async waitForPageLoad(timeout = 30_000): Promise<void> {
    await browser.waitUntil(async () => (await browser.execute(() => document.readyState)) === 'complete', {
      timeout,
      timeoutMsg: `${this.constructor.name} did not finish loading in ${timeout}ms`,
    });
  }

  /** Closes the cookie banner if it is shown, so it never covers elements we click. */
  public async dismissCookieBanner(): Promise<void> {
    const close = this.cookieBannerClose;
    if (await close.isDisplayed().catch(() => false)) {
      await close.click();
      await close.waitForDisplayed({ reverse: true, timeout: 5_000 }).catch(() => undefined);
    }
  }

  /** Current URL parsed, for assertions that should not depend on locale path segments. */
  public async currentUrl(): Promise<URL> {
    return new URL(await browser.getUrl());
  }

  /** Clicks the header logo, which always returns to the brand home page. */
  public async clickLogo(): Promise<void> {
    await this.logo.click();
  }
}
