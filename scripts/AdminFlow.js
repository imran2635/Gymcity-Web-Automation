const { BaseFlow } = require('./BaseFlow');
const { AdminPage } = require('../pages/AdminPage');

class AdminFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.adminPage = new AdminPage(page);
  }

  async openAdmin() {
    await this.adminPage.open();
  }
}

module.exports = { AdminFlow };
