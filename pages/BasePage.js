const { expect } = require('@playwright/test');
const { env } = require('../services/Env');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async gotoWebsite(path = '/') {
    await this.goto(new URL(path, env.website).toString());
  }

  async gotoWebApp(path = '/login') {
    await this.goto(new URL(path, env.webApp).toString());
  }

  async gotoAdmin(path = '/') {
    await this.goto(new URL(path, env.admin).toString());
  }

  async click(locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fill(locator, value) {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(value);
  }

  async getText(locator) {
    await locator.waitFor({ state: 'visible' });
    return locator.innerText();
  }

  async isVisible(locator) {
    return locator.isVisible();
  }

  async waitVisible(locator) {
    await locator.waitFor({ state: 'visible' });
  }

  async waitHidden(locator) {
    await locator.waitFor({ state: 'hidden' });
  }

  async expectUrl(pattern) {
    await expect(this.page).toHaveURL(pattern);
  }

  async saveScreenshot(fileName) {
    await this.page.screenshot({
      path: `downloads/${fileName}`,
      fullPage: true,
    });
  }
}

module.exports = { BasePage };
