const { test } = require('@playwright/test');
const { GymStudioSignupFlow } = require('../scripts/GymStudioSignupFlow');

test.describe('Create account gym or studio', () => {
  test('website Sign Up Free → temp mail → send code → verify → login', async ({ page }) => {
    test.setTimeout(180_000);
    const flow = new GymStudioSignupFlow(page);
    await flow.runWithTempMail();
  });
});
