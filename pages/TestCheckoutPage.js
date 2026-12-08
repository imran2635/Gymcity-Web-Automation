const { BasePage } = require('./BasePage');

class TestCheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.payButton = page.getByRole('button', { name: /^pay$/i });
    this.failButton = page.getByRole('button', { name: /^fail$/i });
    this.cancelButton = page.getByRole('button', { name: /^cancel$/i });
  }

  async choose(result) {
    const map = {
      pay: this.payButton,
      fail: this.failButton,
      cancel: this.cancelButton,
    };
    await this.click(map[result]);
  }
}

module.exports = { TestCheckoutPage };
