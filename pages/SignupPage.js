const { BasePage } = require('./BasePage');
const { env } = require('../services/Env');

class SignupPage extends BasePage {
  constructor(page) {
    super(page);
    this.gymOrStudioOption = page.getByRole('radio', { name: /gym or studio/i });
    this.personalTrainerOption = page.getByRole('radio', { name: /personal trainer/i });
    this.memberOption = page.getByRole('radio', { name: /^member/i });
    this.countryTrigger = page.getByRole('button', { name: /select a country|bangladesh/i });
    this.identifierInput = page.getByPlaceholder(/01x|email@example|you@example/i).or(
      page.getByLabel(/phone number\s*\/\s*email|ফোন নম্বর বা ইমেইল/i),
    );
    this.sendCodeButton = page.getByRole('button', { name: /send code|কোড পাঠান/i });
    this.codeInput = page.locator('#signup-code').or(page.getByRole('textbox', { name: /^code/i }));
    this.verifyButton = page.getByRole('button', { name: /confirm code|verify code/i });
    this.heading = page.getByRole('heading', { name: /create your account|অ্যাকাউন্ট/i });
    this.codeSentNotice = page.getByText(/we sent|check your email|enter (the )?code|resend/i);
    this.waitBeforeNewCode = page.getByText(/please wait \d+ seconds|too many codes/i);
    this.passwordFields = page.locator('input[type="password"]');
    this.afterCodeContinue = page.getByRole('button', { name: /continue|save|next|create account|finish/i });
  }

  async open() {
    await this.goto(`${env.webAppLogin}?signup=1`);
  }

  async chooseGymOrStudio() {
    await this.click(this.gymOrStudioOption);
  }

  async fillIdentifier(value) {
    await this.fill(this.identifierInput, value);
  }

  async sendCode() {
    await this.click(this.sendCodeButton);
  }

  async waitForSendCodeResult() {
    await this.codeInput.or(this.waitBeforeNewCode).first().waitFor({ state: 'visible' });
  }

  async enterCodeAndVerify(code) {
    await this.fill(this.codeInput, code);
    await this.click(this.verifyButton);
    await this.verifyButton.waitFor({ state: 'hidden' });
  }

  async mainText() {
    return this.page.locator('main.gc-auth').innerText();
  }

  async tryCompleteProfile(
    password,
    firstName = env.signupFirstName,
    lastName = env.signupLastName,
    gymName = env.signupBusinessName,
  ) {
    await this.fill(this.page.getByPlaceholder(/enter business name/i), gymName);
    await this.fill(this.page.getByPlaceholder(/^john$/i), firstName);
    await this.fill(this.page.getByPlaceholder(/^doe$/i), lastName);
    await this.fill(this.page.getByPlaceholder(/^enter password$/i), password);
    await this.fill(this.page.getByPlaceholder(/^confirm password$/i), password);
    const createAccount = this.page.getByRole('button', { name: /^create account$/i });
    await createAccount.scrollIntoViewIfNeeded();
    await this.click(createAccount);
  }
}

module.exports = { SignupPage };
