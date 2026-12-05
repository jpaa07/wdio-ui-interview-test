import fs from 'node:fs';
import path from 'node:path';

import { browser } from '@wdio/globals';

import { getBrand } from './src/config/brands.js';

/**
 * WebdriverIO configuration.
 *
 * BRAND (hal | sbn) selects the site under test; every report goes to reports/<brand>/ so the
 * results of each brand are kept apart. HEADLESS=true runs Chrome without a window (CI).
 */
const brand = getBrand();
const reportDir = path.join('reports', brand.key);
const headless = process.env.HEADLESS === 'true' || process.env.CI === 'true';

export const config: WebdriverIO.Config = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',

  specs: ['./src/specs/**/*.spec.ts'],
  maxInstances: 1,

  capabilities: [
    {
      browserName: 'chrome',
      'goog:chromeOptions': {
        args: [
          '--window-size=1440,900',
          '--lang=en-US',
          '--disable-notifications',
          ...(headless ? ['--headless=new', '--disable-gpu'] : []),
        ],
        prefs: { 'intl.accept_languages': 'en-US,en' },
      },
    },
  ],

  logLevel: 'warn',
  outputDir: path.join(reportDir, 'logs'),
  bail: 0,
  waitforTimeout: 15_000,
  connectionRetryTimeout: 120_000,
  connectionRetryCount: 3,

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 120_000,
  },
  // Public marketing sites can be slow or flaky; retry a failing spec file once.
  specFileRetries: 1,

  reporters: [
    'spec',
    [
      'junit',
      {
        outputDir: path.join(reportDir, 'junit'),
        outputFileFormat: (opts: { cid: string }) => `${brand.key}-results-${opts.cid}.xml`,
        packageName: brand.name,
      },
    ],
    [
      'allure',
      {
        outputDir: path.join(reportDir, 'allure-results'),
        disableWebdriverStepsReporting: true,
        reportedEnvironmentVars: { Brand: brand.name, 'Base URL': brand.baseUrl },
      },
    ],
  ],

  onPrepare: () => {
    fs.rmSync(reportDir, { recursive: true, force: true });
    fs.mkdirSync(path.join(reportDir, 'screenshots'), { recursive: true });
  },

  /** Screenshot after every test (named by brand + test title) so results are easy to audit. */
  afterTest: async (test, _context, { passed }) => {
    const name = `${brand.key}-${passed ? 'PASS' : 'FAIL'}-${test.title}`
      .replace(/[^a-z0-9-]+/gi, '_')
      .slice(0, 120);
    await browser.saveScreenshot(path.join(reportDir, 'screenshots', `${name}.png`));
  },
};
