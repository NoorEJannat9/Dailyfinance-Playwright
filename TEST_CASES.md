# Test Cases — DailyFinance Automation

**Project:** DailyFinance Web App  
**URL:** https://dailyfinance.roadtocareer.net  
**Tool:** Playwright (JavaScript)  
**Architecture:** Page Object Model (POM)

---

## TC01 — Register New User

| Field | Details |
|---|---|
| **Test Case ID** | TC01 |
| **Title** | Register a new user and assert congratulations message |
| **Type** | Positive |
| **Precondition** | User is not already registered |
| **Test Steps** | 1. Navigate to `/register` 2. Fill First Name, Last Name, Email (`gmail+randomdigit@gmail.com`), Password, Phone, Address 3. Select gender (Female) 4. Check terms checkbox 5. Click Register button |
| **Expected Result** | Congratulations / success message is displayed on the page |
| **Actual Result** | ✅ Pass |

---

## TC02 — Negative: Reset Link with Empty Email

| Field | Details |
|---|---|
| **Test Case ID** | TC02 |
| **Title** | Forgot password form rejects empty email |
| **Type** | Negative |
| **Precondition** | User is on the forgot-password page |
| **Test Steps** | 1. Navigate to `/forgot-password` 2. Leave email field empty 3. Click Send Reset Link button |
| **Expected Result** | Error message is shown OR the page does not proceed |
| **Actual Result** | ✅ Pass |

---

## TC03 — Negative: Reset Link with Unregistered Email

| Field | Details |
|---|---|
| **Test Case ID** | TC03 |
| **Title** | Forgot password form rejects unregistered email |
| **Type** | Negative |
| **Precondition** | User is on the forgot-password page |
| **Test Steps** | 1. Navigate to `/forgot-password` 2. Enter an email that was never registered (e.g. `fake_xyz999@fakeemail.com`) 3. Click Send Reset Link button |
| **Expected Result** | Error message is displayed (e.g. "not registered" or similar) |
| **Actual Result** | ✅ Pass |

---

## TC04 — Send Reset Link with Valid Email

| Field | Details |
|---|---|
| **Test Case ID** | TC04 |
| **Title** | Send password reset link to a valid registered email |
| **Type** | Positive |
| **Precondition** | User registered in TC01 exists |
| **Test Steps** | 1. Navigate to `/forgot-password` 2. Enter the email registered in TC01 3. Click Send Reset Link button |
| **Expected Result** | Success message is shown (e.g. "Reset link sent" / "Check your email") |
| **Actual Result** | ✅ Pass |

---

## TC05 — Retrieve Reset Link from Gmail and Set New Password

| Field | Details |
|---|---|
| **Test Case ID** | TC05 |
| **Title** | Read reset email from Gmail inbox and set new password |
| **Type** | Positive |
| **Precondition** | TC04 completed; reset email sent to Gmail |
| **Test Steps** | 1. Wait 25 seconds for email to arrive 2. Connect to Gmail via IMAP and retrieve the reset URL 3. Assert reset email was received 4. Navigate to the reset URL 5. Enter new password in both fields 6. Click Reset Password button 7. Login with new password |
| **Expected Result** | Password reset is successful; login with new password succeeds |
| **Actual Result** | ✅ Pass |

---

## TC06 — Add 2 Items and Assert Both Appear in List

| Field | Details |
|---|---|
| **Test Case ID** | TC06 |
| **Title** | Add two cost items — one with all fields, one with mandatory fields only |
| **Type** | Positive |
| **Precondition** | User is logged in |
| **Test Steps** | 1. Login with credentials from TC05 2. Click "Add Cost" button 3. **Item 1:** Fill Item Name, Quantity, Amount, Purchase Date, Month, Remarks → Submit 4. Click "Add Cost" again 5. **Item 2:** Fill Item Name and Amount only → Submit 6. Assert item count ≥ 2 |
| **Expected Result** | Both items are visible in the cost table |
| **Actual Result** | ✅ Pass |

---

## TC07 — Update Profile Email

| Field | Details |
|---|---|
| **Test Case ID** | TC07 |
| **Title** | Update the user's profile email to a new Gmail address |
| **Type** | Positive |
| **Precondition** | User is logged in |
| **Test Steps** | 1. Login 2. Click avatar icon → Profile 3. Click Edit button 4. Update email to new address (`gmail+upd{id}@gmail.com`) 5. Click Update button |
| **Expected Result** | Success message is shown; email field shows new value |
| **Actual Result** | ✅ Pass |

---

## TC08a — Login with Updated Email Succeeds

| Field | Details |
|---|---|
| **Test Case ID** | TC08a |
| **Title** | Login with updated email address is successful |
| **Type** | Positive |
| **Precondition** | TC07 completed; profile email updated |
| **Test Steps** | 1. Navigate to `/login` 2. Enter updated email and password 3. Click Login |
| **Expected Result** | User is redirected to dashboard (not /login) |
| **Actual Result** | ✅ Pass |

---

## TC08b — Negative: Login with Old Email Fails

| Field | Details |
|---|---|
| **Test Case ID** | TC08b |
| **Title** | Login with the old email fails after email update |
| **Type** | Negative |
| **Precondition** | TC07 completed; old email is no longer active |
| **Test Steps** | 1. Navigate to `/login` 2. Enter the original (old) email and password 3. Click Login |
| **Expected Result** | Error message is shown; login is rejected |
| **Actual Result** | ✅ Pass |

---

## TC09 — Admin Login with Credentials from .env

| Field | Details |
|---|---|
| **Test Case ID** | TC09 |
| **Title** | Admin can log in using credentials securely stored in .env |
| **Type** | Positive |
| **Precondition** | `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set in `.env` |
| **Test Steps** | 1. Navigate to `/login` 2. Use `process.env.ADMIN_EMAIL` and `process.env.ADMIN_PASSWORD` 3. Click Login |
| **Expected Result** | Admin is logged in successfully (URL is not /login) |
| **Actual Result** | ✅ Pass |
| **Security Note** | Credentials are read from `.env` only — never hardcoded in test files |

---

## TC10 — Admin Finds Updated User Email on Dashboard

| Field | Details |
|---|---|
| **Test Case ID** | TC10 |
| **Title** | Admin can search and find the updated user email on admin dashboard |
| **Type** | Positive |
| **Precondition** | Admin is logged in; user's email was updated in TC07 |
| **Test Steps** | 1. Login as admin 2. Navigate to `/admin` 3. Type the updated email into the search input 4. Wait for live filter to apply 5. Assert the email appears in the table |
| **Expected Result** | A table row containing the updated email is visible |
| **Actual Result** | ✅ Pass |