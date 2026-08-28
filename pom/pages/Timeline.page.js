const { expect } = require('@playwright/test');
const BasePage = require('./Base.page');

class Timeline extends BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        super(page);

        // Locators
        this.mypage = page.locator('button#mypage, .nav-btn:has-text("My Page")');
        this.timeLineHeader = page.locator('h1.timeline-header, #timeLineHeader');
        this.searchBox = page.locator('input[type="search"], #search');
        this.itemList = page.locator('#items, .item-card');
        this.purchaseBtn = page.locator('#purchaseBtn, button:has-text("Purchase")');
        this.itemTitle = page.locator('#itemTitle, .item-title, h2.title').first();
    }

    /**
     * Navigate to the timeline page
     */
    async navigate() {
        await super.navigate('timeline');
    }

    /**
     * Click and navigate to My Page
     */
    async goMyPage() {
        await this.mypage.click();
    }

    /**
     * Verify visibility and return Timeline header text
     */
    async getTimelineHeader() {
        await expect(this.timeLineHeader).toBeVisible();
        return await this.timeLineHeader.textContent();
    }

    /**
     * Fill search input with item name and submit search
     * @param {string} item
     */
    async searchItem(item) {
        await expect(this.searchBox).toBeVisible();
        await this.searchBox.fill(item);
        await this.searchBox.press('Enter');
    }

    /**
     * Click item at index 2, wait for purchase button, and return item title
     */
    async itemDetails() {
        await this.itemList.nth(2).click();
        await expect(this.purchaseBtn).toBeVisible();
        return await this.itemTitle.textContent();
    }
}

module.exports = Timeline;
