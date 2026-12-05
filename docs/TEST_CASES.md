# Test cases: Home page to Find a Cruise

**Spec:** [`src/specs/homeToFindACruise.spec.ts`](../src/specs/homeToFindACruise.spec.ts)
**Brands:** Holland America Line (`BRAND=hal`, www.hollandamerica.com) and Seabourn (`BRAND=sbn`, www.seabourn.com)
**Page objects:** [`HomePage`](../src/pageobjects/home.page.ts), [`FindACruisePage`](../src/pageobjects/findACruise.page.ts), shared [`BasePage`](../src/pageobjects/base.page.ts)

Each case runs once per brand. Every `it` title starts with the case ID and the brand name
(for example `TC-04 [Seabourn] ...`), so a result line in the console, JUnit XML or Allure report
maps straight back to this table.

## Preconditions

- Chrome is installed (the matching chromedriver is downloaded automatically by WebdriverIO).
- Fresh browser session, desktop viewport 1440x900.
- The cookie consent banner, if shown, is closed by the page object before any click.

## Cases

| ID    | Title                                                   | Steps                                                        | Expected result                                                                                                                            | Page object / elements                                                        |
| ----- | ------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| TC-01 | Land on the home page                                   | 1. Open the brand home page.                                 | URL is on the brand domain and at the site (locale) root, e.g. `/en` or `/es`. Page has a title. Header logo exists.                       | `HomePage.open()`, `HomePage.isOnHomePage()`, `BasePage.logo`                 |
| TC-02 | Brand header with logo and main navigation is displayed | 1. On the home page, inspect the global header.              | Logo with the brand's aria-label is visible and links to the brand domain. At least 4 main navigation items. Page has at least one `<h1>`. | `BasePage.logo`, `BasePage.mainNavItems`, `HomePage.headings`                 |
| TC-03 | Cruise search button is displayed                       | 1. On the home page, locate the cruise search widget button. | The "Search" button is visible and clickable.                                                                                              | `HomePage.getSearchButton()`                                                  |
| TC-04 | Clicking Search navigates to Find a Cruise              | 1. Click "Search" in the cruise search widget.               | Browser navigates to `/find-a-cruise` on the same brand domain. Title matches the brand's Find a Cruise page. Header logo still visible.   | `HomePage.clickSearch()`, `FindACruisePage.waitForResults()`                  |
| TC-05 | Find a Cruise lists available cruises (bonus)           | 1. On Find a Cruise, wait for results.                       | Results heading ("Explore N cruises/voyages") is visible with N > 0. At least one cruise result card is rendered. Breadcrumb exists.       | `FindACruisePage.resultsHeading`, `getAdvertisedResultCount()`, `resultCards` |
| TC-06 | Header logo returns to the home page (bonus)            | 1. On Find a Cruise, click the header logo.                  | Browser returns to the brand home page and the logo is visible.                                                                            | `BasePage.clickLogo()`, `HomePage.isOnHomePage()`                             |

## Notes and assumptions

- **Locale independent.** The sites may redirect by location or cookie (for example
  `hollandamerica.com/en` to `/es`). Assertions use URLs, `data-automation-id` / `data-id`
  attributes and untranslated `aria-label`s instead of visible text, so the suite passes in any language.
- **Search without filters.** The search is run with no destination/date filters, which returns all
  available cruises. This keeps the test independent of changing inventory.
- **Brand-unique results.** Each brand is a separate WebdriverIO run with its own report folder:
  `reports/hal/` and `reports/sbn/` (JUnit XML, Allure results, logs and one screenshot per test).
