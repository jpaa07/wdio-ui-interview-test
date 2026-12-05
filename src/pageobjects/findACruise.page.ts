import { $, $$, browser } from '@wdio/globals';
import type { ChainablePromiseArray, ChainablePromiseElement } from 'webdriverio';

import BasePage from './base.page.js';

/**
 * "Find a Cruise" search results page (/find-a-cruise). Reached from the home page search widget.
 */
export default class FindACruisePage extends BasePage {
  /** Results heading, e.g. "Explore 1040 Cruises" / "Explore 1000 voyages". */
  public get resultsHeading(): ChainablePromiseElement {
    return $('h1.csr-filter-section__label');
  }

  /** One card per cruise itinerary in the results list. */
  public get resultCards(): ChainablePromiseArray {
    return $$('div.cruise-molecule-search-result-card');
  }

  /** Breadcrumb shown under the global header. */
  public get breadcrumb(): ChainablePromiseElement {
    return $('[data-automation-id="breadcrumb"]');
  }

  /** Waits for the URL change and for the client-side rendered results to appear. */
  public async waitForResults(timeout = 30_000): Promise<void> {
    await browser.waitUntil(async () => (await this.currentUrl()).pathname.includes('/find-a-cruise'), {
      timeout,
      timeoutMsg: 'Did not navigate to the Find a Cruise page',
    });
    await this.waitForPageLoad(timeout);
    await this.resultsHeading.waitForDisplayed({ timeout });
    await this.resultCards[0].waitForDisplayed({ timeout });
    await this.dismissCookieBanner();
  }

  /** Number of cruises the heading says are available (parsed from "Explore 1,040 Cruises"). */
  public async getAdvertisedResultCount(): Promise<number> {
    const text = await this.resultsHeading.getText();
    const match = text.replace(/[.,\s](?=\d{3}\b)/g, '').match(/\d+/);
    if (!match) {
      throw new Error(`No result count found in heading "${text}"`);
    }
    return Number(match[0]);
  }
}
