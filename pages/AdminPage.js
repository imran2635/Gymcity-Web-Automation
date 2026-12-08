const { BasePage } = require('./BasePage');
const { env } = require('../services/Env');

class AdminPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByRole('searchbox').or(page.getByPlaceholder(/search|phone|email/i));
    this.sendMessageButton = page.getByRole('button', { name: /send message/i });
  }

  async open() {
    await this.goto(env.adminLoginUrl);
  }
}

module.exports = { AdminPage };
