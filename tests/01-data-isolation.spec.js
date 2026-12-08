const { test } = require('@playwright/test');
const { DataIsolationFlow } = require('../scripts/DataIsolationFlow');

test.describe('01 Nobody sees anyone else’s data', () => {
  test('isolation checks', async ({ page }) => {
    test.skip(true, 'Fill steps after staging locators are confirmed');
    const flow = new DataIsolationFlow(page);
    await flow.asGulshanOwner();
  });
});
