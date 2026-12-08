# GymCity QA bug report

Staging only. One bug per report. When a bug is found, **add a new report below** — do not overwrite old ones.

Not sure if something is a bug? Ask rather than guess. If the app and the Help Centre disagree, report it.

Screenshots / recordings: put files in `downloads/` and link the path in the report.

## Severity

| Level | Means | Examples |
| --- | --- | --- |
| P1 | Tell the GymCity contact the same day | Someone sees another gym’s or member’s data; bills or amounts wrong; nobody can sign in or pay |
| P2 | A feature does not work | Saving fails, a page will not open, a Free account gets a Pro feature |
| P3 | Works, but wrong or confusing | Missing or wrong Bangla, layout broken on a phone, an unclear message |
| P4 | Suggestion | Clearer wording, a missing shortcut |

## Template (copy for each new bug)

```
### BUG-XXX — Title: where and what in one line
Example: “Android, Member: Pay Now does nothing on a part-paid bill”

- **ID:** BUG-XXX
- **Status:** Open
- **Severity:** P1 / P2 / P3 / P4
- **Where:** website / web app / Admin / Android app (app version from the app menu)
- **Browser or device:** browser, or phone model + Android version
- **Login used:** phone number or username from section 3
- **Language:** English / Bangla
- **Date and time:**
- **Screenshot / recording:**
- **Test area:** 1–10

**Steps** (start from signed out)

1.
2.
3.

**Expected result**

**Actual result**
```

---

## Reports

### BUG-001 — Web app, Gym or studio: Send Code shows “Too many codes. Please try again in an hour.”

- **ID:** BUG-001
- **Status:** Open
- **Severity:** P3 (signup cannot continue; may be expected staging rate limit — ask GymCity contact)
- **Where:** web app (Create Your Account / Gym or studio)
- **URL:** https://staging-app.gymcity.com/login?signup=1
- **Browser or device:** Google Chrome, Playwright headed, Windows 10
- **Spec:** `tests/create-account-gym-or-studio.spec.js` (`npm run gs`)
- **Login used:** new sign-up (not a section-3 demo). mail.tm temp emails:
  - 2026-11-01 ~23:04: `gc1793552671040iw7tqv@fldubai.com`
  - 2026-11-01 ~23:07: `gc1793552782919a4th5d@fldubai.com`
- **Language:** English
- **Country:** Bangladesh
- **Role selected:** Gym or studio
- **Date and time:** 2026-11-01 23:04 and again 23:07 (Asia/Dhaka)
- **Screenshot:** `downloads/BUG-001-too-many-codes.png`
- **Recording:** `test-results/create-account-gym-or-stud-08af7--send-code-→-verify-→-login-Google-Chrome/video.webm`
- **Test area:** 2 — Sign-up, login and password (gym or studio create account)

**Steps** (start from signed out)

1. Open https://staging.gymcity.com/ (signed out).
2. Click **Sign Up Free**.
3. Click **Log In** in that menu. URL: https://staging-app.gymcity.com/login
4. Click **New to GymCity? Create an account**. URL: https://staging-app.gymcity.com/login?signup=1
5. Select **Gym or studio**. Leave **Country** = Bangladesh.
6. In **Phone Number / Email**, type a new temp email (mail.tm), not a personal number.
7. Click **Send Code**.

**Expected result**

- A 6-digit code is sent to the email.
- The page shows “We sent a 6-digit code to …” and field **Code\*** (`#signup-code`).
- User can Confirm Code, fill Rony / Hossain / Rony Fitness, Create Account.

**Actual result**

- Send Code stays on the same form.
- Red error under the email field: **“Too many codes. Please try again in an hour.”**
- Code field does not appear. Flow stops.
- Same message on two runs (~23:04 and ~23:07).
- Earlier the same evening (before the limit) the full flow **passed** with mail.tm + dummy **Rony Hossain** / **Rony Fitness**.

**Notes**

- Staging does not send SMS; email codes were working via mail.tm until this limit.
- Many Send Code attempts were made while building the script. Confirm with GymCity whether a 1-hour cap per IP/browser is intended.

---

Create Account after dummy profile lands on `/registration/subscription` already signed in. Re-opening `/login` stays in-app (session). Not a bug.

---

## Daily summary

| Date | Test areas covered | Bugs reported | Checked and found fine |
| --- | --- | --- | --- |
| 2026-11-01 | 2a Create account gym or studio | BUG-001 — Send Code: “Too many codes. Please try again in an hour.” (23:04 and 23:07) | Home, login, Create an account (`signup=1`). Full happy path passed earlier (Rony Hossain) |
