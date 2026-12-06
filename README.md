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
npm ci             # install exact dependency versions from package-lock.json
npm test           # run Holland America, then Seabourn (headed Chrome)
```

### All commands

| Command                 | What it does                                                     |
| ----------------------- | ---------------------------------------------------------------- |
| `npm test`              | Runs both brands one after the other (continues if one fails)    |
| `npm run test:hal`      | Runs the suite against Holland America Line only                 |
| `npm run test:sbn`      | Runs the suite against Seabourn only                             |
| `npm run test:headless` | Both brands with headless Chrome (also automatic when `CI=true`) |
| `npm run report:hal`    | Builds and opens the Allure HTML report for Holland America      |
| `npm run report:sbn`    | Builds and opens the Allure HTML report for Seabourn             |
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
│   │   ├── findACruise.page.ts      # Next page: Find a Cruise results
│   │   └── index.ts                 # createPages(brand) factory used by specs
│   └── specs
│       └── homeToFindACruise.spec.ts  # TC-01 … TC-06, runs once per brand
├── docs
│   └── TEST_CASES.md                # Test case document (IDs referenced in every `it` title)
└── .github/workflows/ci.yml         # Static checks + E2E matrix (hal, sbn) on every PR
```

## Design decisions

- **Page Object Model.** Specs only talk to page objects (`HomePage`, `FindACruisePage`); every
  selector lives in a page object. `BasePage` holds what both pages share (global header, logo,
  cookie banner, page-load waits).
- **One suite, two brands.** Both sites run on the same platform, so the page objects are shared
  and brand differences live in data (`src/config/brands.ts`). `BRAND=hal|sbn` selects the brand.
  Adding a brand means adding one entry there.
- **Brand-unique results.** Every `it` title includes the test case ID and brand
  (`TC-04 [Seabourn] should navigate to the Find a Cruise page when clicking Search`), and each brand
  writes to its own folder:

  ```
  reports/<brand>/
  ├── junit/          # JUnit XML (CI friendly)
  ├── allure-results/ # raw Allure results (npm run report:<brand> for the HTML report)
  ├── screenshots/    # one screenshot per test: <brand>-PASS|FAIL-<test title>.png
  └── logs/           # WebdriverIO logs
  ```

- **Stable, locale-independent selectors.** The sites may redirect by location (e.g. `/en` → `/es`),
  so assertions rely on URLs, `data-automation-id` / `data-id` attributes and untranslated `aria-label`s,
  never on visible copy.
- **No hard sleeps.** Only explicit waits (`waitForDisplayed`, `waitForClickable`, `waitUntil`).
- **Resilience.** The cookie banner is dismissed by the page object; a failing spec file is retried
  once (`specFileRetries`) because these are live public marketing sites.
- **Code quality.** Strict TypeScript, ESLint (typescript-eslint type-checked rules + `eslint-plugin-wdio`),
  Prettier and EditorConfig; CI runs `npm run check` before the E2E jobs.
