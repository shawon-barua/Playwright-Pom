// @ts-check
const { test, expect } = require('../fixtures/pages.fixture');
const { VALID_ADDRESS_CASES, INVALID_ADDRESS_CASES } = require('../helpers/data/address.data');

test.describe('Shipping Address Management', () => {
  test('[E2E-ADDR-01] Complete user journey: Timeline -> My Page -> Personal Info -> Add Shipping Address @smoke', async ({
    timelinePage,
    myPage,
    personalInfoPage,
    shippingAddressPage,
    addAddressPage,
  }) => {
    const sample = VALID_ADDRESS_CASES[0];

    await test.step('Navigate from Timeline to My Page', async () => {
      await timelinePage.navigate();
      await expect(timelinePage.header).toHaveText('My Timeline');

      await timelinePage.goToMyPage();
      await expect(myPage.header).toHaveText('My Page');
    });

    await test.step('Navigate to Personal Information', async () => {
      await myPage.goPersonalInfo();
      await expect(personalInfoPage.header).toHaveText('My Personal Info');
    });

    await test.step('Navigate to Shipping Addresses and open Add Details form', async () => {
      await personalInfoPage.goShippingAddress();
      await expect(shippingAddressPage.header).toHaveText('Addresses');
      await expect(shippingAddressPage.addressCards).toHaveCount(1);

      await shippingAddressPage.clickAddShipping();
      await expect(addAddressPage.formHeader).toHaveText('Add Details');
    });

    await test.step('Submit new shipping address and verify redirect & toast', async () => {
      await addAddressPage.submitAddress(sample.input);

      await expect(myPage.header).toHaveText('My Page');
      await expect(myPage.toast).toHaveText('New shipping address saved successfully!');
    });

    await test.step('Re-open Shipping Addresses and verify the saved address is displayed', async () => {
      await myPage.goPersonalInfo();
      await personalInfoPage.goShippingAddress();

      await expect(shippingAddressPage.addressCards).toHaveCount(2);
      await expect(shippingAddressPage.lastAddressCard).toContainText(sample.expectedName);
      await expect(shippingAddressPage.lastAddressCard).toContainText(sample.expectedAddress);
    });
  });

  for (const data of VALID_ADDRESS_CASES) {
    test(`[${data.id}] ${data.partition}`, async ({
      page,
      addAddressPage,
      myPage,
      personalInfoPage,
      shippingAddressPage,
    }) => {
      await addAddressPage.navigate();
      await expect(addAddressPage.formHeader).toHaveText('Add Details');

      await addAddressPage.submitAddress(data.input);

      await expect(myPage.header).toHaveText('My Page');
      await myPage.goPersonalInfo();
      await personalInfoPage.goShippingAddress();

      await expect(shippingAddressPage.addressCards).toHaveCount(2);
      await expect(shippingAddressPage.lastAddressCard).toContainText(data.expectedName);
      await expect(shippingAddressPage.lastAddressCard).toContainText(data.expectedAddress);

      const xssTriggered = await page.evaluate(() => Boolean(/** @type {any} */ (window).__xss));
      expect(xssTriggered).toBe(false);
    });
  }

  for (const data of INVALID_ADDRESS_CASES) {
    test(`[${data.id}] ${data.partition}`, async ({
      addAddressPage,
      myPage,
      personalInfoPage,
      shippingAddressPage,
    }) => {
      await addAddressPage.navigate();
      await expect(addAddressPage.formHeader).toHaveText('Add Details');

      await addAddressPage.submitAddress(data.input);

      await expect(addAddressPage.formHeader).toBeVisible();
      await expect(addAddressPage.errorAlert).toBeVisible();
      await expect(addAddressPage.errorAlert).toHaveText(data.expectedError);

      // Navigate in-SPA (without page reload) to confirm in-memory state was not mutated
      await addAddressPage.goToMyPage();
      await myPage.goPersonalInfo();
      await personalInfoPage.goShippingAddress();
      await expect(shippingAddressPage.addressCards).toHaveCount(1);
    });
  }
});
