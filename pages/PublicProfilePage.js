const { BasePage } = require('./BasePage');

class PublicProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.previewButton = page.getByRole('button', { name: /preview/i });
    this.publishButton = page.getByRole('button', { name: /publish/i });
    this.saveDraftButton = page.getByRole('button', { name: /save as draft|draft/i });
  }
}

module.exports = { PublicProfilePage };
