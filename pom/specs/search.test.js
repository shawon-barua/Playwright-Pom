const { test: base, expect } = require('@playwright/test');
const TimeLine = require('../pages/Timeline.page');
const ItemDetails = require('../pages/ItemDetails.page');

// 1. Extend base test with Page Object fixtures
const test = base.extend({
    timeLine: async ({ page }, use) => {
        const tl = new TimeLine(page);
        await tl.navigate();
        await use(tl);
    },
    itemDetails: async ({ page }, use) => {
        await use(new ItemDetails(page));
    }
});

// 2. Test Suite
test.describe('Search and Product Details in Web App', () => {
    test('Search for MacBook', async ({ timeLine }) => {
        const headerText = await timeLine.getTimelineHeader();
        expect(headerText).toContain('My Timeline');

        await timeLine.searchItem('MacBook');
        const searchInputLocator = timeLine.searchBox;
        await expect(searchInputLocator).toHaveValue('MacBook');
    });

    test('Item Title check in details page', async ({ timeLine, itemDetails }) => {
        await timeLine.searchItem('MacBook');
        const title = await itemDetails.itemTitlecheck();
        expect(title).toContain('MacBook');
    });
});

module.exports = { test };
