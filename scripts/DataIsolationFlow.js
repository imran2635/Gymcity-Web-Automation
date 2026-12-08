const { BaseFlow } = require('./BaseFlow');
const { accounts } = require('../services/Accounts');

class DataIsolationFlow extends BaseFlow {
  async asGulshanOwner() {
    await this.loginAs(accounts.gymOwner.login);
  }

  async asIronBaseBanani() {
    await this.loginAs(accounts.otherGymBanani.login);
  }

  async asPulseClub() {
    await this.loginAs(accounts.otherGymDhanmondi.login);
  }

  async asFrontDesk() {
    await this.loginAsStaff(accounts.frontDesk.login);
  }

  async asUttaraDesk() {
    await this.loginAsStaff(accounts.uttaraDesk.login);
  }

  async asGymTrainer() {
    await this.loginAs(accounts.gymTrainer.login);
  }

  async asMemberRafi() {
    await this.loginAs(accounts.member.login);
  }

  async asSignedOutVisitor(url) {
    await this.openCopiedAddress(url);
  }
}

module.exports = { DataIsolationFlow };
