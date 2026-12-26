// @ts-check
const { buildRoutePath } = require('../core/url-builder');

/**
 * Layer 2 — Base Page Object for Nexus Shop SPA.
 * Holds shared navigation, global navbar controls, inspector HUD, and toast locators.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.brandButton = page.getByRole('button', { name: 'Nexus Shop Home' });
    this.timelineNavBtn = page.getByRole('button', { name: 'Timeline' });
    this.myPageNavBtn = page.getByRole('button', { name: 'My Page' });
    this.inspectorToggleBtn = page.getByRole('button', { name: 'POM Inspector' });
    this.inspectorDrawer = page.getByRole('complementary', { name: 'Active POM Inspector' });
    this.inspectorCloseBtn = this.inspectorDrawer.getByRole('button', { name: 'Close POM inspector' });
    this.toast = page.getByRole('status', { name: 'Notification' });
  }

  /**
   * Navigates to a route relative to Playwright's configured baseURL.
   * @param {string} [routePath='']
   */
  async navigate(routePath = '') {
    await this.navigateTo(routePath);
  }

  /**
   * Direct navigation helper for arbitrary SPA routes (used by deep-link tests).
   * @param {string} [routePath='']
   */
  async navigateTo(routePath = '') {
    await this.page.goto(buildRoutePath(routePath));
  }

  async goToTimeline() {
    await this.timelineNavBtn.click();
  }

  async goToMyPage() {
    await this.myPageNavBtn.click();
  }

  async clickBrand() {
    await this.brandButton.click();
  }

  async toggleInspector() {
    await this.inspectorToggleBtn.click();
  }

  async closeInspector() {
    await this.inspectorCloseBtn.click();
  }
}

module.exports = BasePage;
