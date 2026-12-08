const { test } = require('@playwright/test');
const { PublicWebsiteFlow } = require('../scripts/PublicWebsiteFlow');

test.describe('07 Public profile and the website', () => {
  test('marketplace and profile setup', async ({ page }) => {
    test.skip(true, 'Fill steps after staging locators are confirmed');
    const flow = new PublicWebsiteFlow(page);
    await flow.openMarketplace();
    await flow.asHalfDoneGym();
  });
});
