// @ts-check
const { test, expect } = require('../fixtures/pages.fixture');
const { DEEP_LINK_ROUTES } = require('../helpers/data/navigation.data');

test.describe('SPA Navigation & Inspector Controls', () => {
  for (const data of DEEP_LINK_ROUTES) {
    test(`[${data.id}] ${data.description}`, async ({ page, timelinePage }) => {
      await timelinePage.navigateTo(data.route);

      await expect(page.getByRole('heading', { name: data.expectedHeading })).toBeVisible();
    });
  }

  test('[ST-NAV-07] Navbar Timeline button and Brand logo return user to Timeline @smoke', async ({
    myPage,
    timelinePage,
    personalInfoPage,
  }) => {
    await myPage.navigate();
    await expect(myPage.header).toBeVisible();

    await myPage.goToTimeline();
    await expect(timelinePage.header).toBeVisible();

    await personalInfoPage.navigate();
    await expect(personalInfoPage.header).toBeVisible();

    await personalInfoPage.clickBrand();
    await expect(timelinePage.header).toBeVisible();
  });

  test('[ST-HUD-01] POM Inspector drawer opens and closes cleanly', async ({ timelinePage }) => {
    await timelinePage.navigate();
    await expect(timelinePage.inspectorDrawer).toBeHidden();

    await timelinePage.toggleInspector();
    await expect(timelinePage.inspectorDrawer).toBeVisible();

    await timelinePage.closeInspector();
    await expect(timelinePage.inspectorDrawer).toBeHidden();
  });
});
