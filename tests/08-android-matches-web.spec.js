const { test } = require('@playwright/test');
const { AndroidMatchWebFlow } = require('../scripts/AndroidMatchWebFlow');

test.describe('08 Android app matches the web', () => {
  test('web comparison baseline', async ({ page }) => {
    test.skip(true, 'Android APK is out of Playwright; this flow is the web baseline per role');
    const flow = new AndroidMatchWebFlow(page);
    await flow.asGymOwner();
  });
});
