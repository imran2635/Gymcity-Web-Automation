const { BaseFlow } = require('./BaseFlow');
const { DashboardPage } = require('../pages/DashboardPage');
const { HelpCentrePage } = require('../pages/HelpCentrePage');
const { accounts } = require('../services/Accounts');

class GymOwnerDayFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.dashboardPage = new DashboardPage(page);
    this.helpPage = new HelpCentrePage(page);
  }

  async asGymOwner() {
    await this.loginAs(accounts.gymOwner.login);
  }

  async asManager() {
    await this.loginAsStaff(accounts.manager.login);
  }

  async asFrontDesk() {
    await this.loginAsStaff(accounts.frontDesk.login);
  }

  async openDashboard() {
    await this.dashboardPage.open();
  }

  async openHelpCentre() {
    await this.helpPage.open();
  }
}

module.exports = { GymOwnerDayFlow };
