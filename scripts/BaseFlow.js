const { LoginPage } = require('../pages/LoginPage');
const { password } = require('../services/Accounts');

class BaseFlow {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
  }

  async loginAs(identifier) {
    await this.loginPage.open();
    await this.loginPage.login(identifier, password);
  }

  async loginAsStaff(username) {
    await this.loginPage.open();
    await this.loginPage.loginAsStaff(username, password);
  }

  async openCopiedAddress(url) {
    await this.loginPage.goto(url);
  }
}

module.exports = { BaseFlow };
