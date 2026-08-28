class BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
    }

    /**
     * Method to navigate to the specified path
     * Automatically handles baseURL or defaults to http://localhost:3000
     * @param {string} path
     */
    async navigate(path = '') {
        const route = path ? `/${path}` : '/';
        try {
            await this.page.goto(route);
        } catch (e) {
            // Fallback if baseURL is not configured in Playwright config
            const baseURL = process.env.BASE_URL || 'http://localhost:3000';
            await this.page.goto(`${baseURL}${route}`);
        }
    }
}

module.exports = BasePage;
