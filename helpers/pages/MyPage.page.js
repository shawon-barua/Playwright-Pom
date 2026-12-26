// @ts-check
const BasePage = require('./Base.page');

/**
 * Layer 2 — My Page Account Overview Page Object.
 */
class MyPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.section = page.locator('#view-mypage');
    this.header = this.section.getByRole('heading', { name: 'My Page', level: 1 });
    this.personalInfoBtn = this.section.getByRole('button', { name: /Personal Information/ });
  }

  async navigate() {
    await super.navigate('mypage');
  }

  async goPersonalInfo() {
    await this.personalInfoBtn.click();
  }
}

module.exports = MyPage;
