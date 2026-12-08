const { BasePage } = require('./BasePage');
const { env } = require('../services/Env');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.identifierInput = page.getByRole('textbox', { name: /phone number or email|ফোন নম্বর বা ইমেইল/i }).or(
      page.getByPlaceholder(/01x|you@example/i),
    );
    this.passwordInput = page.locator('#password').or(page.getByRole('textbox', { name: /^password$/i }));
    this.submitButton = page.getByRole('button', { name: /log in|sign in|লগ ইন/i });
    this.staffLoginControl = page.getByText(/gym staff/i);
    this.demoAccountsPanel = page.getByText(/demo accounts/i);
    this.createAccountButton = page.getByRole('button', { name: /^create an account$|^অ্যাকাউন্ট খুলুন$/i });
    this.englishLanguageControl = page.getByRole('button', { name: /^english$|^বাংলা$/i });
  }

  async open() {
    await this.goto(env.webAppLogin);
  }

  async login(identifier, password = env.password) {
    await this.fill(this.identifierInput, identifier);
    await this.fill(this.passwordInput, password);
    await this.click(this.submitButton);
  }

  async loginAsStaff(username, password = env.password) {
    if (await this.isVisible(this.staffLoginControl)) {
      await this.click(this.staffLoginControl);
    }
    await this.login(username, password);
  }

  async openCreateAccount() {
    await this.createAccountButton.waitFor({ state: 'visible' });
    await this.createAccountButton.click();
  }

  async switchToEnglish() {
    const englishToggle = this.page.getByRole('button', { name: /^english$/i });
    if (await englishToggle.isVisible()) {
      await this.click(englishToggle);
    }
  }
}

module.exports = { LoginPage };
