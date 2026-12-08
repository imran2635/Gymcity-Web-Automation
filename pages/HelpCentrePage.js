const { BasePage } = require('./BasePage');
const { env } = require('../services/Env');

class HelpCentrePage extends BasePage {
  constructor(page) {
    super(page);
    this.guides = page.getByRole('article').or(page.getByRole('link'));
  }

  async open() {
    await this.goto(env.help);
  }
}

module.exports = { HelpCentrePage };
