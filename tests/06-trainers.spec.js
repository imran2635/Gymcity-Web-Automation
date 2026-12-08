const { test } = require('@playwright/test');
const { TrainersFlow } = require('../scripts/TrainersFlow');

test.describe('06 Personal trainers and gym trainers', () => {
  test('trainer and client surfaces', async ({ page }) => {
    test.skip(true, 'Fill steps after staging locators are confirmed');
    const flow = new TrainersFlow(page);
    await flow.asPersonalTrainer();
    await flow.asClient();
  });
});
