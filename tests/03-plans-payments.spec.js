const { test } = require('@playwright/test');
const { PlansPaymentsFlow } = require('../scripts/PlansPaymentsFlow');

test.describe('03 GymCity plans and plan payments', () => {
  test('plan states and Test checkout', async ({ page }) => {
    test.skip(true, 'Fill steps after staging locators are confirmed');
    const flow = new PlansPaymentsFlow(page);
    await flow.asPlanGym('free');
    await flow.checkout('pay');
  });
});
