require('dotenv').config();

const env = {
  website: process.env.WEBSITE_URL ?? 'https://staging.gymcity.com/',
  webApp: process.env.WEB_APP_URL ?? 'https://staging-app.gymcity.com',
  webAppLogin: process.env.WEB_APP_LOGIN_URL ?? 'https://staging-app.gymcity.com/login',
  admin: process.env.ADMIN_URL ?? 'https://staging-admin.gymcity.com',
  adminLoginUrl: process.env.ADMIN_LOGIN_URL ?? 'https://staging-admin.gymcity.com/login',
  help: process.env.HELP_URL ?? 'https://staging.gymcity.com/help',
  password: process.env.DEMO_PASSWORD ?? 'password',
  adminLogin: process.env.ADMIN_LOGIN ?? '',
  signupEmail: process.env.SIGNUP_EMAIL ?? 'imranhossain2222345@gmail.com',
  signupCode: process.env.SIGNUP_CODE ?? '',
  signupFirstName: process.env.SIGNUP_FIRST_NAME ?? 'Rony',
  signupLastName: process.env.SIGNUP_LAST_NAME ?? 'Hossain',
  signupBusinessName: process.env.SIGNUP_BUSINESS_NAME ?? 'Rony Fitness',
};

module.exports = { env };
