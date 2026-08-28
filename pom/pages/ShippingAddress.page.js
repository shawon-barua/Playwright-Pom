const { expect } = require('@playwright/test');

class ShippingAddress {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        // Locators
        this.pageHeader = page.locator('h1.addresses-header, #shippingAddressHeader');
        this.addShippingBtn = page.locator('button#btn-shippingAddress, button:has-text("Add Shipping")');
        this.lastAddressItem = page.locator('.address-item, #shippingAddress').last();
    }

    /**
     * Direct navigation to Shipping Address page
     */
    async navigate() {
        const baseURL = process.env.BASE_URL || 'http://localhost:3000';
        await this.page.goto(`${baseURL}/shipping-address`);
    }

    /**
     * Verify visibility and return Shipping Addresses header text
     */
    async getShippingAddHeader() {
        await expect(this.pageHeader).toBeVisible();
        return await this.pageHeader.textContent();
    }

    /**
     * Click and open Add Shipping Address form
     */
    async addShippingAddress() {
        await this.addShippingBtn.click();
    }

    /**
     * Verify visibility and return the text of the latest added address
     */
    async getLastAddress() {
        await expect(this.lastAddressItem).toBeVisible();
        return await this.lastAddressItem.textContent();
    }
}

module.exports = ShippingAddress;
