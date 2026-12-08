const { BaseFlow } = require('./BaseFlow');
const { MembersPage } = require('../pages/MembersPage');
const { BillingPage } = require('../pages/BillingPage');
const { TestCheckoutPage } = require('../pages/TestCheckoutPage');
const { MarketplacePage } = require('../pages/MarketplacePage');
const { accounts } = require('../services/Accounts');

class MembersFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.membersPage = new MembersPage(page);
    this.billingPage = new BillingPage(page);
    this.checkoutPage = new TestCheckoutPage(page);
    this.marketplacePage = new MarketplacePage(page);
  }

  async asGymOwner() {
    await this.loginAs(accounts.gymOwner.login);
  }

  async asFrontDesk() {
    await this.loginAsStaff(accounts.frontDesk.login);
  }

  async asMember() {
    await this.loginAs(accounts.member.login);
  }

  async openMarketplace() {
    await this.marketplacePage.open();
  }

  async checkout(result) {
    await this.checkoutPage.choose(result);
  }
}

module.exports = { MembersFlow };
