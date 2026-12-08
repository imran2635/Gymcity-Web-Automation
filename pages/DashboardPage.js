const { BasePage } = require('./BasePage');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading').first();
  }

  async open() {
    await this.gotoWebApp('/');
  }
}

module.exports = { DashboardPage };
