// @ts-check
const { test: base, expect } = require('@playwright/test');
const TimelinePage = require('../helpers/pages/Timeline.page');
const ItemDetailsPage = require('../helpers/pages/ItemDetails.page');
const MyPage = require('../helpers/pages/MyPage.page');
const PersonalInfoPage = require('../helpers/pages/PersonalInfo.page');
const ShippingAddressPage = require('../helpers/pages/ShippingAddress.page');
const AddAddressPage = require('../helpers/pages/AddAddress.page');

/**
 * Layer 2 — Shared Page Object Fixtures.
 * Specs import { test, expect } from here instead of instantiating POMs directly.
 */
const test = base.extend({
  timelinePage: async ({ page }, use) => {
    await use(new TimelinePage(page));
  },
  itemDetailsPage: async ({ page }, use) => {
    await use(new ItemDetailsPage(page));
  },
  myPage: async ({ page }, use) => {
    await use(new MyPage(page));
  },
  personalInfoPage: async ({ page }, use) => {
    await use(new PersonalInfoPage(page));
  },
  shippingAddressPage: async ({ page }, use) => {
    await use(new ShippingAddressPage(page));
  },
  addAddressPage: async ({ page }, use) => {
    await use(new AddAddressPage(page));
  },
});

module.exports = { test, expect };
