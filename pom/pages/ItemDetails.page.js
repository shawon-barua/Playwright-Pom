const { expect } = require('@playwright/test');
const BasePage = require('./Base.page');

class ItemDetails extends BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        super(page);

        // Locators
        this.mypage = page.locator('button#mypage, .nav-btn:has-text("My Page")');
        this.timeLineHeader = page.locator('h1.timeline-header, #timeLineHeader');
        this.searchBox = page.locator('input[type="search"], #search');
        this.itemList = page.locator('.item-card, #items');
        this.purchaseBtn = page.locator('#purchaseBtn, button:has-text("Purchase")');
        this.itemTitle = page.locator('#itemTitle, .item-title, h2.title').first();
    }

    async navigate() {
        await super.navigate('timeline');
    }

    async goMyPage() {
        await this.mypage.click();
    }

    async getTimelineHeader() {
        await expect(this.timeLineHeader).toBeVisible();
        return await this.timeLineHeader.innerText();
    }

    async searchItem(item) {
        await this.searchBox.fill(item);
        await this.searchBox.press('Enter');
    }

    /**
     * Click the filtered search result, verify purchase button, and return title
     */
    async itemTitlecheck() {
        // Use .first() because search results contain 1 matching MacBook
        await this.itemList.first().click();
        await expect(this.purchaseBtn).toBeVisible();
        return await this.itemTitle.innerText();
    }
}

module.exports = ItemDetails;
