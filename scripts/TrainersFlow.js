const { BaseFlow } = require('./BaseFlow');
const { TrainerPage } = require('../pages/TrainerPage');
const { accounts } = require('../services/Accounts');

class TrainersFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.trainerPage = new TrainerPage(page);
  }

  async asPersonalTrainer() {
    await this.loginAs(accounts.personalTrainer.login);
  }

  async asFreePersonalTrainer() {
    await this.loginAs(accounts.personalTrainerFree.login);
  }

  async asGymTrainer() {
    await this.loginAs(accounts.gymTrainer.login);
  }

  async asClient() {
    await this.loginAs(accounts.member.login);
  }
}

module.exports = { TrainersFlow };
