# WDIO UI Interview Test: Holland America Line & Seabourn

UI test suite built with **WebdriverIO 10 + TypeScript + Mocha**, following the **Page Object Model**.
It lands on a brand home page, validates it, clicks the cruise **Search** button and validates the
**Find a Cruise** page it navigates to. The same suite runs for both brands, with separate results per brand:

| Brand                | Key   | Home page                                                   |
| -------------------- | ----- | ----------------------------------------------------------- |
| Holland America Line | `holland` | [www.hollandamerica.com](https://www.hollandamerica.com/en) |
| Seabourn             | `seabourn` | [www.seabourn.com](https://www.seabourn.com/en)             |

The test cases, steps and expected results are documented in **[docs/TEST_CASES.md](docs/TEST_CASES.md)**.

## Requirements

- Node.js 22 (>= 22.23) or 24 (see `.nvmrc`)
- Google Chrome. WebdriverIO downloads the matching chromedriver automatically, so no Selenium
  standalone server is needed.

## Getting started

```bash
npm i             # install all dependencies
npm test          # run Holland America, then Seabourn (headed Chrome)
```

### All commands

| Command                 | What it does                                                     |
| ----------------------- | ---------------------------------------------------------------- |
| `npm test`              | Runs both brands one after the other (continues if one fails)    |
| `npm run test:holland`  | Runs the suite against Holland America Line only                 |
| `npm run test:seabourn` | Runs the suite against Seabourn only                             |
| `npm run test:headless` | Both brands with headless Chrome (also automatic when `CI=true`) |
| `npm run report:holland`    | Builds and opens the Allure HTML report for Holland America      |
| `npm run report:seabourn`    | Builds and opens the Allure HTML report for Seabourn             |
| `npm run check`         | Typecheck + ESLint + Prettier check                              |
| `npm run lint:fix`      | Auto-fix lint issues                                             |
| `npm run format`        | Format the codebase with Prettier                                |

## Project structure

```
.
├── wdio.conf.ts                     # WebdriverIO config (brand-aware reports, screenshots, retries)
├── src
│   ├── config
│   │   └── brands.ts                # Brand catalogue: URLs, labels and the selectors that differ per brand
│   ├── pageobjects
│   │   ├── base.page.ts             # Shared header, cookie banner and wait helpers
│   │   ├── home.page.ts             # Home page: logo, navigation, cruise search button
│   │   ├── find-a-cruise.page.ts    # Next page: Find a Cruise results
│   │   └── index.ts                 # createPages(brand) factory used by specs
│   └── specs
│       └── find-a-cruise.spec.ts  # TC-01 … TC-06, runs once per brand
├── docs
│   └── TEST_CASES.md                # Test case document (IDs referenced in every `it` title)
```
