const { BasePage } = require('./BasePage');

class MembersPage extends BasePage {
  constructor(page) {
    super(page);
    this.addMemberButton = page.getByRole('button', { name: /add member|invite/i });
    this.memberList = page.getByRole('list').or(page.getByRole('table'));
  }
}

module.exports = { MembersPage };
