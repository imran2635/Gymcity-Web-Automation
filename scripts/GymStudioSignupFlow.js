const { expect } = require('@playwright/test');
const { BaseFlow } = require('./BaseFlow');
const { MarketplacePage } = require('../pages/MarketplacePage');
const { SignupPage } = require('../pages/SignupPage');
const { MailTmClient } = require('../services/MailTmClient');
const { check } = require('../services/Checkpoint');
const { env } = require('../services/Env');

class GymStudioSignupFlow extends BaseFlow {
  constructor(page) {
    super(page);
    this.marketplacePage = new MarketplacePage(page);
    this.signupPage = new SignupPage(page);
    this.mailbox = null;
  }

  async openWebsite() {
    await check('home https://staging.gymcity.com/', async () => {
      await this.marketplacePage.open();
      await expect(this.page).toHaveURL(/staging\.gymcity\.com\/?$/);
      return this.page.url();
    });
  }

  async openLogInFromSignUpFree() {
    await check('login https://staging-app.gymcity.com/login', async () => {
      await this.marketplacePage.openLogInFromSignUpFree();
      await expect(this.page).toHaveURL(/staging-app\.gymcity\.com\/login/);
      return this.page.url();
    });
  }

  async openCreateAccount() {
    await check('create-account https://staging-app.gymcity.com/login?signup=1', async () => {
      await this.loginPage.switchToEnglish();
      await this.loginPage.openCreateAccount();
      await this.signupPage.waitVisible(this.signupPage.heading);
      await expect(this.page).toHaveURL(/signup=1/);
      return this.page.url();
    });
  }

  async chooseGymOrStudioAndSendCode(email) {
    await check(`send-code ${email}`, async () => {
      await this.signupPage.chooseGymOrStudio();
      await this.signupPage.fillIdentifier(email);
      await this.signupPage.sendCode();
      await this.signupPage.waitForSendCodeResult();
      if (await this.signupPage.isVisible(this.signupPage.waitBeforeNewCode)) {
        throw new Error(await this.signupPage.getText(this.signupPage.waitBeforeNewCode));
      }
      return this.page.url();
    });
  }

  async verifyCode(code) {
    await check(`verify-code ${code}`, async () => {
      await this.signupPage.enterCodeAndVerify(code);
      const text = (await this.signupPage.mainText()).slice(0, 200).replace(/\s+/g, ' ');
      return `${this.page.url()} | ${text}`;
    });
  }

  async loginAfterVerify(email, password = env.password) {
    await check('complete-profile-after-code', async () => {
      await this.signupPage.tryCompleteProfile(password);
      await expect(this.page).not.toHaveURL(/signup=1/);
      return this.page.url();
    });
    await check(`login-after-verify ${email}`, async () => {
      await this.loginPage.open();
      if (!/\/login/.test(this.page.url())) {
        return `already-in-app ${this.page.url()}`;
      }
      await this.loginPage.login(email, password);
      const alert = this.page.getByRole('alert');
      if (await alert.isVisible()) {
        throw new Error(await alert.innerText());
      }
      await expect(this.page).not.toHaveURL(/\/login(\?|$)/);
      return this.page.url();
    });
  }

  async runWithTempMail() {
    await check('temp-mail mailbox', async () => {
      this.mailbox = await MailTmClient.createMailbox();
      return this.mailbox.address;
    });
    await this.openWebsite();
    await this.openLogInFromSignUpFree();
    await this.openCreateAccount();
    await this.chooseGymOrStudioAndSendCode(this.mailbox.address);
    const code = await check('inbox-code', async () => MailTmClient.waitForCode(this.mailbox));
    await this.verifyCode(code);
    await this.loginAfterVerify(this.mailbox.address);
    return { email: this.mailbox.address, code };
  }
}

module.exports = { GymStudioSignupFlow };
