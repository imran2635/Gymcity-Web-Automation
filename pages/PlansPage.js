const { BasePage } = require('./BasePage');

class PlansPage extends BasePage {
  constructor(page) {
    super(page);
    this.upgradeButton = page.getByRole('button', { name: /upgrade|pro/i });
    this.downgradeButton = page.getByRole('button', { name: /downgrade|change plan/i });
    this.proTag = page.getByText(/\bpro\b/i);
  }
}

module.exports = { PlansPage };
