const { expect } = require('@playwright/test');

class AddAddress {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        // Locators
        this.shippingAddHeader = page.locator('h1.addresses-header, #shippingAddressHeader');
        this.formHeader = page.locator('h2.form-header, #formHeader');
        this.firstnameInput = page.locator('input[name="firstname"], #firstName');
        this.lastnameInput = page.locator('input[name="lastname"], #lastName');
        this.addressInput = page.locator('textarea[name="address"], #address');
        this.saveBtn = page.locator('button:has-text("Save"), #submit');
    }

    /**
     * Navigate directly to Add Address page
     */
    async navigate() {
        const baseURL = process.env.BASE_URL || 'http://localhost:3000';
        await this.page.goto(`${baseURL}/add-address`);
    }

    /**
     * Get Shipping Addresses page header text
     */
    async getShippingAddHeader() {
        await expect(this.shippingAddHeader).toBeVisible();
        return await this.shippingAddHeader.textContent();
    }

    /**
     * Get Add Details form header text
     */
    async getFormHeader() {
        await expect(this.formHeader).toBeVisible();
        return await this.formHeader.textContent();
    }

    /**
     * Fill and submit the address form
     * @param {string} firstname
     * @param {string} lastname
     * @param {string} address
     */
    async fillForm(firstname, lastname, address) {
        await this.firstnameInput.fill(firstname);
        await this.lastnameInput.fill(lastname);
        await this.addressInput.fill(address);
        await this.saveBtn.click();
    }
}

module.exports = AddAddress;
