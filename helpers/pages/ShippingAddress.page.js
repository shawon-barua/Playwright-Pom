// @ts-check
const BasePage = require('./Base.page');

/**
 * Layer 2 — Saved Shipping Addresses Page Object.
 */
class ShippingAddressPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.section = page.locator('#view-shipping-address');
    this.header = this.section.getByRole('heading', { name: 'Addresses', level: 1 });
    this.addShippingBtn = this.section.getByRole('button', { name: 'Add Shipping' });
    this.addressCards = this.section.getByTestId('address-card');
    this.lastAddressCard = this.addressCards.last();
  }

  async navigate() {
    await super.navigate('shipping-address');
  }

  async clickAddShipping() {
    await this.addShippingBtn.click();
  }
}

module.exports = ShippingAddressPage;
