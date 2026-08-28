const { expect } = require('@playwright/test');

class MyPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        // Locators
        this.myPageHeader = page.locator('h1.mypage-header, #mypageHeader');
        this.personalInfoLink = page.locator('button#personalInfo, button:has-text("Personal Information")');
    }

    /**
     * Direct navigation to My Page
     */
    async navigate() {
        const baseURL = process.env.BASE_URL || 'http://localhost:3000';
        await this.page.goto(`${baseURL}/mypage`);
    }

    /**
     * Verify visibility and return My Page header text
     */
    async getMyPageHeader() {
        await expect(this.myPageHeader).toBeVisible();
        return await this.myPageHeader.textContent();
    }

    /**
     * Click and navigate to Personal Information
     */
    async goPersonalInfo() {
        await this.personalInfoLink.click();
    }

    /**
     * Alias method for goPersonalInfo
     */
    async getPersonalInfo() {
        await this.personalInfoLink.click();
    }
}

module.exports = MyPage;
