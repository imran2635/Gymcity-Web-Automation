const { test } = require('@playwright/test');
const { AuthFlow } = require('../scripts/AuthFlow');

test.describe('02 Sign-up, login and password', () => {
  test('auth flow', async ({ page }) => {
    test.skip(true, 'Gym or studio create-account is tests/create-account-gym-or-studio.spec.js');
    const flow = new AuthFlow(page);
    await flow.loginMember();
    await flow.openSignup();
  });
});
