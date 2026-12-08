const { BasePage } = require('./BasePage');

class MarketplacePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByRole('searchbox').or(page.getByPlaceholder(/search|city|area/i));
    this.map = page.getByRole('region', { name: /map/i });
    this.contactForm = page.getByRole('form');
    this.claimProfileControl = page.getByText(/claim this profile/i);
    this.signUpFreeButton = page.getByRole('button', { name: /sign up free|সাইন আপ ফ্রি/i });
    this.logInInSignUpMenu = page.locator('#menu-signup a.signup-login');
  }

  async open() {
    await this.gotoWebsite('/');
  }

  async openLogInFromSignUpFree() {
    await this.click(this.signUpFreeButton);
    await this.waitVisible(this.logInInSignUpMenu);
    await this.click(this.logInInSignUpMenu);
  }
}

module.exports = { MarketplacePage };
