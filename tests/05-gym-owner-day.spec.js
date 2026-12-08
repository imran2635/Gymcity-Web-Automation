const { test } = require('@playwright/test');
const { GymOwnerDayFlow } = require('../scripts/GymOwnerDayFlow');

test.describe('05 A gym owner’s day', () => {
  test('dashboard vs Help Centre', async ({ page }) => {
    test.skip(true, 'Fill steps after staging locators are confirmed');
    const flow = new GymOwnerDayFlow(page);
    await flow.asGymOwner();
    await flow.openDashboard();
    await flow.openHelpCentre();
  });
});
