import type { Brand } from '../config/brands.js';
import FindACruisePage from './find-a-cruise.page.js';
import HomePage from './home.page.js';

export interface Pages {
  home: HomePage;
  findACruise: FindACruisePage;
}

/** Builds the page objects for one brand so specs never instantiate pages themselves. */
export function createPages(brand: Brand): Pages {
  return {
    home: new HomePage(brand),
    findACruise: new FindACruisePage(brand),
  };
}

export { FindACruisePage, HomePage };
