const { BasePage } = require('./BasePage');

class BillingPage extends BasePage {
  constructor(page) {
    super(page);
    this.payNowButton = page.getByRole('button', { name: /pay now|pay/i });
    this.sendReminderButton = page.getByRole('button', { name: /send reminder/i });
    this.receiptLink = page.getByRole('link', { name: /receipt|invoice/i });
  }
}

module.exports = { BillingPage };
