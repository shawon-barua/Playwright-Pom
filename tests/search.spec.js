// @ts-check
const { test, expect } = require('../fixtures/pages.fixture');
const { CATALOG_ITEMS, SEARCH_EP_CASES } = require('../helpers/data/search.data');

test.describe('Product Search & Item Details', () => {
  test.beforeEach(async ({ timelinePage }) => {
    await timelinePage.navigate();
    await expect(timelinePage.header).toBeVisible();
  });

  for (const data of SEARCH_EP_CASES) {
    const tag = data.id === 'EP-SRCH-01' ? ' @smoke' : '';
    test(`[${data.id}] ${data.partition}${tag}`, async ({ timelinePage }) => {
      await timelinePage.searchItem(data.query);

      await expect(timelinePage.searchBox).toHaveValue(data.query);
      await expect(timelinePage.itemCards).toHaveCount(data.expectedCount);

      for (const expectedTitle of data.expectedTitles) {
        await expect(timelinePage.itemCardByTitle(expectedTitle)).toBeVisible();
      }

      if (data.expectEmptyState) {
        await expect(timelinePage.emptyState).toBeVisible();
        await expect(timelinePage.emptyState).toContainText('No items found');
      } else {
        await expect(timelinePage.emptyState).toBeHidden();
      }
    });
  }

  for (const item of CATALOG_ITEMS) {
    const tag = item.id === 'CAT-03' ? ' @smoke' : '';
    test(`[ST-DETAIL-${item.id}] Modal shows exact details for ${item.name}${tag}`, async ({
      timelinePage,
      itemDetailsPage,
    }) => {
      await timelinePage.openItemByTitle(item.name);

      await expect(itemDetailsPage.modal).toBeVisible();
      await expect(itemDetailsPage.itemTitle).toHaveText(item.name);
      await expect(itemDetailsPage.price).toHaveText(item.price);
      await expect(itemDetailsPage.description).toContainText(item.descSnippet);
      await expect(itemDetailsPage.purchaseBtn).toBeVisible();
    });
  }

  test('[ST-MODAL-01] Closing item details modal hides dialog without purchase toast', async ({
    timelinePage,
    itemDetailsPage,
  }) => {
    await timelinePage.searchItem('MacBook');
    await timelinePage.openFirstItem();
    await expect(itemDetailsPage.modal).toBeVisible();

    await itemDetailsPage.close();

    await expect(itemDetailsPage.modal).toBeHidden();
    await expect(itemDetailsPage.toast).toBeHidden();
  });

  test('[ST-MODAL-02] Purchasing an item closes modal and displays confirmation toast @smoke', async ({
    timelinePage,
    itemDetailsPage,
  }) => {
    await timelinePage.searchItem('MacBook');
    await timelinePage.openFirstItem();
    await expect(itemDetailsPage.itemTitle).toContainText('MacBook');

    await itemDetailsPage.purchase();

    await expect(itemDetailsPage.modal).toBeHidden();
    await expect(itemDetailsPage.toast).toBeVisible();
    await expect(itemDetailsPage.toast).toHaveText('Item purchased successfully!');
  });
});
