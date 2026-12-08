const { test } = require('@playwright/test');
const { AdminFlow } = require('../scripts/AdminFlow');
const { env } = require('../services/Env');

test.describe('09 Admin console', () => {
  test('admin search and CMS', async ({ page }) => {
    test.skip(!env.adminLogin, 'Admin login is given by GymCity contact');
    const flow = new AdminFlow(page);
    await flow.openAdmin();
  });
});
