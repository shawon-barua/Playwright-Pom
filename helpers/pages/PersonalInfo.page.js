// @ts-check
const BasePage = require('./Base.page');

/**
 * Layer 2 — Personal Information Page Object.
 */
class PersonalInfoPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.section = page.locator('#view-personal-info');
    this.header = this.section.getByRole('heading', { name: 'My Personal Info', level: 1 });
    this.shippingAddressBtn = this.section.getByRole('button', { name: /Shipping Address/ });
  }

  async navigate() {
    await super.navigate('personal-info');
  }

  async goShippingAddress() {
    await this.shippingAddressBtn.click();
  }
}

module.exports = PersonalInfoPage;
