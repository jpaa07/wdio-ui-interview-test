import { browser, expect } from '@wdio/globals';

import { getBrand } from '../config/brands.js';
import { createPages } from '../pageobjects/index.js';

/**
 * Home page -> Find a Cruise smoke suite.
 *
 * The same spec runs once per brand (BRAND=hal | BRAND=sbn, see package.json scripts). Every
 * title is prefixed with the brand and a test case ID from docs/TEST_CASES.md, so each brand
 * gets its own, traceable results in the console, JUnit XML and Allure reports.
 */
const brand = getBrand();
const { home, findACruise } = createPages(brand);

describe(`[${brand.name}] Home page to Find a Cruise`, () => {
  before(async () => {
    await home.open();
  });

  it(`TC-01 [${brand.name}] should land on the home page`, async () => {
    expect(await home.isOnHomePage()).toBe(true);
    expect(await browser.getTitle()).not.toBe('');
    await expect(home.logo).toBeExisting();
  });

  it(`TC-02 [${brand.name}] should display the brand header with logo and main navigation`, async () => {
    await expect(home.logo).toBeDisplayed();
    await expect(home.logo).toHaveAttribute('href', expect.stringContaining(brand.domain));
    await expect(home.mainNavItems).toBeElementsArrayOfSize({ gte: 4 });
    await expect(home.headings).toBeElementsArrayOfSize({ gte: 1 });
  });

  it(`TC-03 [${brand.name}] should display the cruise search button on the home page`, async () => {
    const searchButton = await home.getSearchButton();
    await expect(searchButton).toBeDisplayed();
    await expect(searchButton).toBeClickable();
  });

  it(`TC-04 [${brand.name}] should navigate to the Find a Cruise page when clicking Search`, async () => {
    await home.clickSearch();
    await findACruise.waitForResults();

    const url = await findACruise.currentUrl();
    expect(url.hostname).toContain(brand.domain);
    expect(url.pathname).toContain('/find-a-cruise');
    await expect(browser).toHaveTitle(brand.findACruiseTitle);
    await expect(findACruise.logo).toBeDisplayed();
  });

  it(`TC-05 [${brand.name}] should list available cruises on the Find a Cruise page`, async () => {
    await expect(findACruise.resultsHeading).toBeDisplayed();
    expect(await findACruise.getAdvertisedResultCount()).toBeGreaterThan(0);
    await expect(findACruise.resultCards).toBeElementsArrayOfSize({ gte: 1 });
    await expect(findACruise.breadcrumb).toBeExisting();
  });

  it(`TC-06 [${brand.name}] should return to the home page when clicking the header logo`, async () => {
    await findACruise.clickLogo();
    await browser.waitUntil(() => home.isOnHomePage(), {
      timeout: 20_000,
      timeoutMsg: 'Logo click did not return to the home page',
    });
    await expect(home.logo).toBeDisplayed();
  });
});
