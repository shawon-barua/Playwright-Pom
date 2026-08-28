/**
 * BasePage Class - Core Page Object Model Base
 * Matches user's exact constructor and navigate(path) structure.
 */
class BasePage {
    /**
     * @param {import('@playwright/test').Page} page 
     */
    constructor(page) {
        this.page = page;
    }

    /**
     * Method to navigate to path passed
     * @param {string} path Relative path or route slug
     */
    async navigate(path = '') {
        const route = path ? `#view-${path}` : '';
        await this.page.goto(`/${route}`);
    }

    /**
     * Helper to retrieve element by data-testid
     * @param {string} testId 
     */
    getByTestId(testId) {
        return this.page.locator(`[data-testid="${testId}"]`);
    }

    /**
     * Click helper
     * @param {string} testId 
     */
    async click(testId) {
        await this.getByTestId(testId).click();
    }

    /**
     * Type helper
     * @param {string} testId 
     * @param {string} text 
     */
    async type(testId, text) {
        await this.getByTestId(testId).fill(text);
    }

    /**
     * Check if element is visible
     * @param {string} testId 
     */
    async isVisible(testId) {
        return await this.getByTestId(testId).isVisible();
    }

    /**
     * Get inner text of element
     * @param {string} testId 
     */
    async getText(testId) {
        return await this.getByTestId(testId).innerText();
    }
}

module.exports = BasePage;
