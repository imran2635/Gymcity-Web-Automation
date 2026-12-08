const { test } = require('@playwright/test');
const { CloseAccountFlow } = require('../scripts/CloseAccountFlow');

test.describe('10 Closing and deleting an account', () => {
  test('only on accounts created in this run — never section-3 demos', async ({ page }) => {
    test.skip(true, 'Use a self-created account, not demo logins');
    const flow = new CloseAccountFlow(page);
    await flow.loginCreatedAccount('');
  });
});
