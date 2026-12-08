# GymCity QA flow documentation

Source: GymCity-QA-Brief.pdf (November 2026). Playwright JavaScript, POM. Staging only.

**Always update this file** when URLs, pages, tests, accounts, npm scripts, or locators change.

**Bugs:** log every bug in `BUG-REPORT.md` (one bug per report, section 7 format). Update that file when a bug is found.

## Staging URLs (locked)

| Surface | URL |
| --- | --- |
| Website (marketplace) | https://staging.gymcity.com/ |
| Web app login | https://staging-app.gymcity.com/login |
| Admin login | https://staging-admin.gymcity.com/login |
| Help Centre (expected result) | https://staging.gymcity.com/help |

Env keys: `WEBSITE_URL`, `WEB_APP_URL`, `WEB_APP_LOGIN_URL`, `ADMIN_URL`, `ADMIN_LOGIN_URL`, `HELP_URL`, `DEMO_PASSWORD`, `ADMIN_LOGIN` (credential, given by GymCity contact).

Code: `services/Env.js`. Copy `.env.example` → `.env`.

## What GymCity is

Two products, one account, one data set:

1. **Marketplace website** — find gyms and personal trainers by city/area, open public profile, contact or request to join.
2. **Management app** — members/clients, plans, bills/payments, attendance, staff, trainer schedules, workouts, diet plans, notices, chat. Members see bills, workouts, progress. Browser + Android + iPhone.

Gyms/trainers pay Free / Pro (monthly or yearly). Plan unlocks features. Bangladesh = Taka; other countries = USD. English and Bangla.

## Please do not

- Test production: `gymcity.com`, `app.gymcity.com`, App Store / Google Play
- Enter a real card or bank account (Test checkout only: Pay / Fail / Cancel; no money moves)
- Expect real SMS or WhatsApp
- Use a personal phone number or email for new sign-ups
- Close/Delete section-3 demo accounts (area 10 = self-created accounts only)
- iPhone this round. Android 8+ **GymCity Staging** APK only

## Rules

- Password for every demo account: `password`
- Plan-state accounts reset every night — do not rely on them for next-day work
- Sign-up / forgot-password codes: ask GymCity contact (phone + time). Ask which made-up numbers to use
- Admin login is given by GymCity contact
- Help Centre = expected result for steps
- POM: locators in `pages/` only; tests thin; reuse `BasePage` / `Accounts`
- No hardcoded waits

## Check on every screen (section 4)

1. **Language** — English and Bangla (login page or account menu). No leftover English on Bangla; no cut-off or overlap
2. **Screen size** — desktop full width + phone (real, or 375 px). No sideways scroll; nothing hidden behind something else
3. **Plan** — same screen on Free and Pro 2. Out-of-plan = grey/locked + Pro tag + upgrade message. Never error/blank; data stays visible
4. **Empty, full, wrong input** — empty account, lots of data, empty required, letters in numbers, long names, Bangla, past/future dates, emoji, very large pictures
5. **Same everywhere** — web app change shows on mobile and public website, and the other way round
6. **Errors** — no “something went wrong” without a reason, no blank page, no endless spinner. Write down the time

Human focus: flow sense, wording, numbers add up, odd input, slow network, real phone, back button, two tabs.

## Suggested order and time (section 5)

| # | Area | Accounts | Time |
| --- | --- | --- | --- |
| 1 | Nobody sees anyone else’s data | several gyms, trainers, members, staff | 1 day |
| 2 | Sign-up, login and password | new numbers, email, staff | ½ day |
| 3 | GymCity plans and plan payments | plan-state and dollar accounts | 1 day |
| 4 | Members from joining to cancelling | gym owner, staff, member | 1 day |
| 5 | A gym owner’s day | gym owner, manager, front desk | 1 day |
| 6 | Personal trainers and gym trainers | trainers and their clients | ½ day |
| 7 | Public profile and the website | owners, trainers, signed-out visitor | 1 day |
| 8 | Android app matches the web | all main roles | 1 day |
| 9 | Admin console (if login given) | Admin login | ½ day |
| 10 | Closing and deleting an account | accounts you created yourself | ½ day |

Times are a guide. If an area needs more, say so in the daily summary (`BUG-REPORT.md`).

## Live login (web app)

`https://staging-app.gymcity.com/login` heading: **Welcome Back**. **Demo Accounts** panel (one-click):

- Gym owner — Demo Fitness Gulshan
- Personal trainer — Tanvir Karim
- Gym member — Rafi Islam
- Regular user — Nabila Sultana
- Gym owner (unpaid plan) — Pay Later Fitness

Staff still use username login (`Gym staff? Login with your username`). Phone numbers in `services/Accounts.js`.

## Main flows (`scripts/`)

Orchestration only. Locators stay in `pages/`. Specs in `tests/` call these classes. All extend `BaseFlow` (`loginAs`, `loginAsStaff`, `openCopiedAddress`).

| Flow | File | What it covers |
| --- | --- | --- |
| Data isolation | `scripts/DataIsolationFlow.js` | Gulshan URL vs Banani/Pulse; signed out; `gulshan.desk`; `uttara.desk`; trainer `01700000006`; Rafi gym vs PT data |
| Auth | `scripts/AuthFlow.js` | Sign-up gym/trainer/member; wrong password; paused staff `downgraded.desk`; manager reset |
| Gym / studio signup | `scripts/GymStudioSignupFlow.js` | Website → Sign Up Free → Log In → Create an account → Gym or studio → **mail.tm temp mail** → Send Code → Confirm Code → dummy profile (**Rony / Hossain / Rony Fitness**, password `password`) → Create Account → `/registration/subscription` (already signed in). Spec: `tests/create-account-gym-or-studio.spec.js`. Run: `npm run gym-studio-signup` (Google Chrome headed). Console: `✅ PASSED` / `❌ FAILED` per step. |
| Plans & payments | `scripts/PlansPaymentsFlow.js` | Free/Pro1/Pro2/grace/paused/downgrade/booked; dollar accounts; Test checkout Pay/Fail/Cancel |
| Members | `scripts/MembersFlow.js` | Add/invite/Request to Join; bills; member pay; owner approve; reminders; status |
| Gym owner day | `scripts/GymOwnerDayFlow.js` | Dashboard vs Help Centre; owner, manager, front desk |
| Trainers | `scripts/TrainersFlow.js` | Tanvir / Sara Free / Arif; client Rafi sees own plans |
| Public website | `scripts/PublicWebsiteFlow.js` | Half-done profile; empty; hidden gym; marketplace; Help |
| Android vs web | `scripts/AndroidMatchWebFlow.js` | Web baseline per main role (APK is separate) |
| Admin | `scripts/AdminFlow.js` | `staging-admin.gymcity.com/login` |
| Close / delete | `scripts/CloseAccountFlow.js` | Self-created accounts only |

## Pages

| Class | File | Opens |
| --- | --- | --- |
| `BasePage` | `pages/BasePage.js` | Shared goto / click / fill / waitVisible |
| `LoginPage` | `pages/LoginPage.js` | `env.webAppLogin` |
| `SignupPage` | `pages/SignupPage.js` | Website |
| `MarketplacePage` | `pages/MarketplacePage.js` | `env.website` |
| `HelpCentrePage` | `pages/HelpCentrePage.js` | `env.help` |
| `DashboardPage` | `pages/DashboardPage.js` | Web app |
| `MembersPage` | `pages/MembersPage.js` | Members |
| `BillingPage` | `pages/BillingPage.js` | Bills / pay |
| `PlansPage` | `pages/PlansPage.js` | Plan / Pro tags |
| `TrainerPage` | `pages/TrainerPage.js` | Trainer surfaces |
| `PublicProfilePage` | `pages/PublicProfilePage.js` | Public profile setup |
| `AdminPage` | `pages/AdminPage.js` | `env.adminLoginUrl` |
| `AccountPage` | `pages/AccountPage.js` | Close / delete |
| `TestCheckoutPage` | `pages/TestCheckoutPage.js` | Pay / Fail / Cancel |

## Test areas (order)

| # | Area | Spec | npm |
| --- | --- | --- | --- |
| 1 | Nobody sees anyone else’s data | `tests/01-data-isolation.spec.js` | `npm run test:01` |
| 2 | Sign-up, login and password | `tests/02-signup-login.spec.js` | `npm run test:02` |
| 2a | Create account gym or studio | `tests/create-account-gym-or-studio.spec.js` | `npm run gym-studio-signup` |
| 3 | GymCity plans and plan payments | `tests/03-plans-payments.spec.js` | `npm run test:03` |
| 4 | Members from joining to cancelling | `tests/04-members.spec.js` | `npm run test:04` |
| 5 | A gym owner’s day | `tests/05-gym-owner-day.spec.js` | `npm run test:05` |
| 6 | Personal trainers and gym trainers | `tests/06-trainers.spec.js` | `npm run test:06` |
| 7 | Public profile and the website | `tests/07-public-profile-website.spec.js` | `npm run test:07` |
| 8 | Android app matches the web | `tests/08-android-matches-web.spec.js` | `npm run test:08` |
| 9 | Admin console | `tests/09-admin-console.spec.js` | `npm run test:09` |
| 10 | Closing and deleting an account | `tests/10-close-delete-account.spec.js` | `npm run test:10` |

## Create account gym or studio — last Chrome run (1 Nov 2026 ~23:04)

`npm run gs` · Google Chrome headed · **1 failed**

| Step | Result | Endpoint / note |
| --- | --- | --- |
| temp-mail mailbox | PASSED | mail.tm |
| home | PASSED | https://staging.gymcity.com/ |
| login | PASSED | https://staging-app.gymcity.com/login |
| create-account | PASSED | https://staging-app.gymcity.com/login?signup=1 |
| send-code | FAILED | Red: “Too many codes. Please try again in an hour.” Full write-up: `BUG-REPORT.md` BUG-001 |

Earlier the same evening a full run **passed** (Rony Hossain / Rony Fitness → `/registration/subscription`). Dummy env still: `SIGNUP_FIRST_NAME=Rony`, `SIGNUP_LAST_NAME=Hossain`, `SIGNUP_BUSINESS_NAME=Rony Fitness`, `DEMO_PASSWORD=password`.

| Step | Result | Endpoint / note |
| --- | --- | --- |
| temp-mail mailbox | PASSED | mail.tm e.g. `gc…@fldubai.com` |
| home | PASSED | https://staging.gymcity.com/ |
| login | PASSED | https://staging-app.gymcity.com/login |
| create-account | PASSED | https://staging-app.gymcity.com/login?signup=1 |
| send-code | PASSED | 6-digit code UI |
| inbox-code | PASSED | code from mail.tm |
| verify-code | PASSED | Confirm Code |
| complete-profile | PASSED | Business **Rony Fitness**, First **Rony**, Last **Hossain**, password `password` → https://staging-app.gymcity.com/registration/subscription |
| login-after-verify | PASSED | already-in-app on subscription (Create Account signs you in) |

Dummy profile env: `SIGNUP_FIRST_NAME=Rony`, `SIGNUP_LAST_NAME=Hossain`, `SIGNUP_BUSINESS_NAME=Rony Fitness`, `DEMO_PASSWORD=password`.

Earlier Gmail `imranhossain2222345@gmail.com` showed “Please wait 36 seconds before requesting a new code” when Send Code was clicked twice — cooldown, not logged as a product bug.

## Browser

This flow runs **Google Chrome** (`channel: 'chrome'`). Playwright Chromium still lives in `.playwright-browsers/` if needed.

One-time (already done on this machine): Node.js LTS, `npm install`, `npm run setup`.

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
npm run gs
```

Do not run `playwright install` before every test. Only if `.playwright-browsers` is missing: `npm run setup`.

All specs: `npm run test:headed`. Specs are skipped until locators are confirmed on staging. Implement one area at a time; reuse `LoginPage` and `Accounts`.

HTML report only: `npm run report` (`playwright-report/`). **No Allure.**

Area 8: Playwright covers the web side only. Android = GymCity Staging APK.

Area 9: skipped until `ADMIN_LOGIN` is set.

Area 10: only accounts created in the run — never demo logins.

## Website snapshot (staging home)

Search gyms/trainers by area or Near Me. Filters include Ladies Only, Yoga, Open Now, price. Profiles show fees, timings, photos, reviews, Request (Join / Free Trial / Class / Question). No account needed to send a request.
