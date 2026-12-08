const { BaseFlow } = require('./BaseFlow');
const { MarketplacePage } = require('../pages/MarketplacePage');
const { PublicProfilePage } = require('../pages/PublicProfilePage');
const { HelpCentrePage } = require('../pages/HelpCentrePage');
const { accounts } = require('../services/Accounts');

class PublicWebsiteFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.marketplacePage = new MarketplacePage(page);
    this.publicProfilePage = new PublicProfilePage(page);
    this.helpPage = new HelpCentrePage(page);
  }

  async openMarketplace() {
    await this.marketplacePage.open();
  }

  async asHalfDoneGym() {
    await this.loginAs(accounts.halfDoneGym.login);
  }

  async asHalfDoneTrainer() {
    await this.loginAs(accounts.halfDoneTrainer.login);
  }

  async asEmptyGym() {
    await this.loginAs(accounts.emptyGym.login);
  }

  async asEmptyTrainer() {
    await this.loginAs(accounts.emptyTrainer.login);
  }

  async asHiddenGymOwner() {
    await this.loginAs(accounts.hiddenGym.login);
  }

  async openHelpCentre() {
    await this.helpPage.open();
  }
}

module.exports = { PublicWebsiteFlow };
