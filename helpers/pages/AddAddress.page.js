// @ts-check
const BasePage = require('./Base.page');

/**
 * Layer 2 — Add New Shipping Address Form Page Object.
 */
class AddAddressPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.section = page.locator('#view-add-address');
    this.formHeader = this.section.getByRole('heading', { name: 'Add Details', level: 2 });
    this.firstNameInput = this.section.getByLabel('First Name');
    this.lastNameInput = this.section.getByLabel('Last Name');
    this.addressInput = this.section.getByLabel('Street & Address Details');
    this.saveBtn = this.section.getByRole('button', { name: 'Save Address' });
    this.errorAlert = this.section.getByRole('alert');
  }

  async navigate() {
    await super.navigate('add-address');
  }

  /**
   * Fills all address form inputs and submits the form.
   * @param {{ firstName: string, lastName: string, address: string }} details
   */
  async submitAddress({ firstName, lastName, address }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.addressInput.fill(address);
    await this.saveBtn.click();
  }
}

module.exports = AddAddressPage;
