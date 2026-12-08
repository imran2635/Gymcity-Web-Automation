const { BaseFlow } = require('./BaseFlow');
const { SignupPage } = require('../pages/SignupPage');
const { accounts } = require('../services/Accounts');

class AuthFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.signupPage = new SignupPage(page);
  }

  async openSignup() {
    await this.signupPage.open();
  }

  async loginWrongPassword(identifier) {
    await this.loginPage.open();
    await this.loginPage.login(identifier, 'wrong-password');
  }

  async loginPausedStaff() {
    await this.loginAsStaff(accounts.pausedStaff.login);
  }

  async loginMember() {
    await this.loginAs(accounts.member.login);
  }

  async loginManager() {
    await this.loginAsStaff(accounts.manager.login);
  }
}

module.exports = { AuthFlow };
