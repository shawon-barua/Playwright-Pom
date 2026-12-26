// @ts-check
const BasePage = require('./Base.page');

/**
 * Layer 2 — Product Details Modal Page Object.
 * All locators are strictly scoped to #itemDetailsModal to prevent background card collisions.
 */
class ItemDetailsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.modal = page.locator('#itemDetailsModal');
    this.itemTitle = this.modal.getByRole('heading', { level: 2 });
    this.description = this.modal.getByTestId('detail-desc');
    this.price = this.modal.getByTestId('detail-price');
    this.purchaseBtn = this.modal.getByRole('button', { name: 'Purchase Now' });
    this.closeBtn = this.modal.getByRole('button', { name: 'Close product details' });
  }

  async purchase() {
    await this.purchaseBtn.click();
  }

  async close() {
    await this.closeBtn.click();
  }
}

module.exports = ItemDetailsPage;
