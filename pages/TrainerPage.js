const { BasePage } = require('./BasePage');

class TrainerPage extends BasePage {
  constructor(page) {
    super(page);
    this.clientsNav = page.getByRole('link', { name: /client/i });
    this.classesNav = page.getByRole('link', { name: /class|calendar/i });
    this.dietPlansNav = page.getByRole('link', { name: /diet/i });
  }
}

module.exports = { TrainerPage };
