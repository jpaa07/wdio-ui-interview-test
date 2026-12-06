import { $, $$, browser } from '@wdio/globals';
import type { ChainablePromiseArray, ChainablePromiseElement } from 'webdriverio';
import BasePage from './base.page.js';

export default class FindACruisePage extends BasePage {
  /**
   * Heading of the results list, which includes the number of cruises found
   */
  private get resultsHeading(): ChainablePromiseElement {
    return $('.csr-filter-section__label');
  }

  /**
   * One card per cruise itinerary in the results list
   */
  private get resultCards(): ChainablePromiseArray {
    return $$('.cruise-molecule-search-result-card');
  }

  /**
   * Waits for the URL change and for the client-side rendered results to appear
   */
  public async waitForResults(timeout = 30000): Promise<void> {
    await browser.waitUntil(async () => (await this.currentUrl()).pathname.includes('/find-a-cruise'), {
      timeout,
      timeoutMsg: 'Did not navigate to the Find a Cruise page',
    });
    await this.resultsHeading.waitForDisplayed({ timeout });
    await this.resultCards[0].waitForDisplayed({ timeout });
  }

  /**
   * Number of cruises the heading says are available
   */
  public async getAdvertisedResultCount(): Promise<number> {
    const text = await this.resultsHeading.getText();
    const match = text.replace(/[.,\s](?=\d{3}\b)/g, '').match(/\d+/);
    if (!match) {
      throw new Error(`No result count found in heading "${text}"`);
    }
    return Number(match[0]);
  }

  /**
   * Number of cruise cards actually rendered in the results list
   */
  public async getResultsCardsCount(): Promise<number> {
    return this.resultCards.length;
  }

  /**
   * True when the results heading is displayed, which means the results have loaded.
   */
  public async isResultsHeadingDisplayed(): Promise<boolean> {
    return this.resultsHeading.isDisplayed();
  }
}
