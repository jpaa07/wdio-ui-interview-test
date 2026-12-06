import { browser, expect } from '@wdio/globals';
import { getBrand } from '../config/brands.js';
import { createPages } from '../pages/index.js';

const brand = getBrand();
const { home, findACruise } = createPages(brand);

describe(`[${brand.name}] Home page to Find a Cruise`, () => {
  before(async () => {
    await home.open();
  });

  it(`TC-01 [${brand.name}] should land on the home page`, async () => {
    expect(await home.isOnHomePage()).toBe(true);
    expect(await browser.getTitle()).not.toBe('');
    expect(await home.isLogoDisplayed()).toBe(true);
  });

  it(`TC-02 [${brand.name}] should display the brand header with logo and main navigation`, async () => {
    expect(await home.isLogoDisplayed()).toBe(true);
    expect(await home.getMainNavItemsCount()).toBeGreaterThanOrEqual(4);
  });

  it(`TC-03 [${brand.name}] should display the cruise search button on the home page`, async () => {
    expect(await home.isSearchButtonDisplayed()).toBe(true);
    expect(await home.isSearchButtonClickable()).toBe(true);
  });

  it(`TC-04 [${brand.name}] should navigate to the Find a Cruise page when clicking Search`, async () => {
    await home.clickSearch();
    await findACruise.waitForResults();

    const url = await findACruise.currentUrl();
    expect(url.href).toContain('/find-a-cruise');
    expect(await findACruise.isLogoDisplayed()).toBe(true);
  });

  it(`TC-05 [${brand.name}] should list available cruises on the Find a Cruise page`, async () => {
    expect(await findACruise.isResultsHeadingDisplayed()).toBe(true);
    expect(await findACruise.getAdvertisedResultCount()).toBeGreaterThan(0);
    expect(await findACruise.getResultsCardsCount()).toBeGreaterThan(0);
  });

  it(`TC-06 [${brand.name}] should return to the home page when clicking the header logo`, async () => {
    await findACruise.clickLogo();
    await browser.waitUntil(() => home.isOnHomePage(), {
      timeout: 20000,
      timeoutMsg: 'Logo click did not return to the home page',
    });
    expect(await home.isLogoDisplayed()).toBe(true);
  });
});
