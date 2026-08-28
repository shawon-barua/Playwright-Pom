const { expect } = require('@playwright/test');

class PersonalInfo {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        // Locators
        this.personalInfoHeader = page.locator('h1.personal-info-header, #PersonalInfoHeader');
        this.shippingAddressLink = page.locator('button#shippingAddressBtnNav, button:has-text("Shipping Address")');
    }

    /**
     * Direct navigation to Personal Info page
     */
    async navigate() {
        const baseURL = process.env.BASE_URL || 'http://localhost:3000';
        await this.page.goto(`${baseURL}/personal-info`);
    }

    /**
     * Verify visibility and return Personal Info header text
     */
    async getPersonalInfoHeader() {
        await expect(this.personalInfoHeader).toBeVisible();
        return await this.personalInfoHeader.textContent();
    }

    /**
     * Click and navigate to Shipping Address page
     */
    async goShippingAddress() {
        await this.shippingAddressLink.click();
    }
}

module.exports = PersonalInfo;
