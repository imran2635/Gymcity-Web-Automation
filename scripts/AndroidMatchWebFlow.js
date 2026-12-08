const { BaseFlow } = require('./BaseFlow');
const { accounts } = require('../services/Accounts');

class AndroidMatchWebFlow extends BaseFlow {
  async asGymOwner() {
    await this.loginAs(accounts.gymOwner.login);
  }

  async asPersonalTrainer() {
    await this.loginAs(accounts.personalTrainer.login);
  }

  async asMember() {
    await this.loginAs(accounts.member.login);
  }

  async asRegularUser() {
    await this.loginAs(accounts.regularUser.login);
  }

  async asFrontDesk() {
    await this.loginAsStaff(accounts.frontDesk.login);
  }
}

module.exports = { AndroidMatchWebFlow };
