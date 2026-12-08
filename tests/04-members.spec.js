const { test } = require('@playwright/test');
const { MembersFlow } = require('../scripts/MembersFlow');

test.describe('04 Members from joining to cancelling', () => {
  test('member and billing flows', async ({ page }) => {
    test.skip(true, 'Fill steps after staging locators are confirmed');
    const flow = new MembersFlow(page);
    await flow.asGymOwner();
    await flow.asMember();
  });
});
