const BasePage = require('./BasePage');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.emailInput = 'login-email';
        this.passwordInput = 'login-password';
        this.submitButton = 'login-submit';
        this.statusBanner = 'auth-status';
        this.emailError = 'error-email';
        this.passwordError = 'error-password';
    }

    async navigateToLogin() {
        await this.navigate('login');
    }

    async login(email, password) {
        await this.type(this.emailInput, email);
        await this.type(this.passwordInput, password);
        await this.click(this.submitButton);
    }

    async getStatusMessage() {
        return await this.getText(this.statusBanner);
    }
}

module.exports = LoginPage;
