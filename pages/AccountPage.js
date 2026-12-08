const { BasePage } = require('./BasePage');

class AccountPage extends BasePage {
  constructor(page) {
    super(page);
    this.closeBusinessControl = page.getByText(/close business/i);
    this.deleteAccountControl = page.getByText(/delete my account/i);
    this.languageControl = page.getByText(/english|bangla|বাংলা/i);
  }
}

module.exports = { AccountPage };
