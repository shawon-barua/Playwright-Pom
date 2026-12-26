// @ts-check
const BasePage = require('./Base.page');

/**
 * Layer 2 — Timeline & Product Search Page Object.
 */
class TimelinePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.section = page.locator('#view-timeline');
    this.header = this.section.getByRole('heading', { name: 'My Timeline', level: 1 });
    this.searchBox = this.section.getByRole('searchbox', { name: 'Search items' });
    this.itemCards = this.section.getByTestId('item-card');
    this.emptyState = this.section.getByRole('status');
  }

  async navigate() {
    await super.navigate('timeline');
  }

  /**
   * Enters a search query and presses Enter.
   * @param {string} query
   */
  async searchItem(query) {
    await this.searchBox.fill(query);
    await this.searchBox.press('Enter');
  }

  /**
   * Returns a locator for a specific catalog card by its heading text.
   * @param {string | RegExp} title
   */
  itemCardByTitle(title) {
    return this.itemCards.filter({
      has: this.page.getByRole('heading', { name: title, level: 3 }),
    });
  }

  /**
   * Opens product details for a card matching the given title.
   * @param {string | RegExp} title
   */
  async openItemByTitle(title) {
    await this.itemCardByTitle(title).click();
  }

  async openFirstItem() {
    await this.itemCards.first().click();
  }
}

module.exports = TimelinePage;
