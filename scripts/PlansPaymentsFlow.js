const { BaseFlow } = require('./BaseFlow');
const { PlansPage } = require('../pages/PlansPage');
const { TestCheckoutPage } = require('../pages/TestCheckoutPage');
const { BillingPage } = require('../pages/BillingPage');
const { planStates, dollar, accounts } = require('../services/Accounts');

class PlansPaymentsFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.plansPage = new PlansPage(page);
    this.checkoutPage = new TestCheckoutPage(page);
    this.billingPage = new BillingPage(page);
  }

  async asPlanGym(state) {
    await this.loginAs(planStates[state].gym);
  }

  async asPlanTrainer(state) {
    await this.loginAs(planStates[state].trainer);
  }

  async asDollarStarterGym() {
    await this.loginAs(dollar.starterGym);
  }

  async asDollarProGym() {
    await this.loginAs(dollar.proGym);
  }

  async asUnpaidGymOwner() {
    await this.loginAs(accounts.gymOwnerUnpaid.login);
  }

  async checkout(result) {
    await this.checkoutPage.choose(result);
  }
}

module.exports = { PlansPaymentsFlow };
