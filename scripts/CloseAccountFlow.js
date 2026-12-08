const { BaseFlow } = require('./BaseFlow');
const { AccountPage } = require('../pages/AccountPage');

class CloseAccountFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.accountPage = new AccountPage(page);
  }

  async loginCreatedAccount(identifier) {
    await this.loginAs(identifier);
  }
}

module.exports = { CloseAccountFlow };
