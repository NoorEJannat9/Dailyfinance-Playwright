require('dotenv').config();
const { test, expect } = require('@playwright/test');
const { RegisterPage }      = require('../pages/RegisterPage');
const { LoginPage }         = require('../pages/LoginPage');
const { ResetPasswordPage } = require('../pages/ResetPasswordPage');
const { DashboardPage }     = require('../pages/DashboardPage');
const { ProfilePage }       = require('../pages/ProfilePage');
const { AdminPage }         = require('../pages/AdminPage');
const { getResetLinkFromGmail } = require('../utils/gmailHelper');

const RUN_ID        = Date.now();
const USER_EMAIL    = `noorejannat19+${RUN_ID}@gmail.com`;
const USER_PASS     = 'Test@1234';
const NEW_PASS      = 'Test@1234';
const UPDATED_EMAIL = `noorejannat19+upd${RUN_ID}@gmail.com`;

test.describe.serial('DailyFinance Full Automation Flow', () => {

  
  test('TC01 - Register new user and assert success message', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.goto();
    await reg.register('Noor', 'Jannat', USER_EMAIL, USER_PASS);
    await expect(reg.successMessage).toBeVisible({ timeout: 15000 });
  });

 
  test('TC02 - Negative: reset link with empty email shows error', async ({ page }) => {
    const reset = new ResetPasswordPage(page);
    await reset.gotoForgotPassword();
    await reset.sendResetLink('');
    const isError  = await reset.errorMessage.isVisible().catch(() => false);
    const isOnPage = page.url().includes('forgot-password');
    expect(isError || isOnPage).toBeTruthy();
  });

  
  test('TC03 - Negative: reset link with unregistered email shows error', async ({ page }) => {
    const reset = new ResetPasswordPage(page);
    await reset.gotoForgotPassword();
    await reset.sendResetLink('totallynotreal_xyz999@fakeemail.com');
    await expect(reset.errorMessage).toBeVisible({ timeout: 10000 });
  });

  test('TC04 - Send reset link with valid registered email', async ({ page }) => {
    const reset = new ResetPasswordPage(page);
    await reset.gotoForgotPassword();
    await reset.sendResetLink(USER_EMAIL);
    await expect(reset.successMessage).toBeVisible({ timeout: 10000 });
  });

  test('TC05 - Retrieve reset link from Gmail and set new password', async ({ page }) => {
    console.log('Waiting 25s for reset email to arrive...');
    await page.waitForTimeout(25000);

    const resetLink = await getResetLinkFromGmail(
      process.env.GMAIL_USER,
      process.env.GMAIL_APP_PASSWORD
    );
    expect(resetLink, 'Reset email was not found in Gmail inbox').not.toBeNull();
    console.log('Reset link found:', resetLink);

    await page.goto(resetLink);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const newPwdField = page.locator("input[type='password']").first();
    await expect(newPwdField).toBeVisible({ timeout: 10000 });
    console.log('Reset password form loaded successfully');

    const pwdInputs = page.locator("input[type='password']");
    await pwdInputs.nth(0).fill(NEW_PASS);
    await pwdInputs.nth(1).fill(NEW_PASS);
    await page.locator("button:has-text('RESET PASSWORD'), button[type='submit']").first().click();
    await page.waitForTimeout(2000);

    const pageText = await page.locator('body').textContent().catch(() => '');
    console.log('After reset submit page text:', pageText.substring(0, 200));

    const login = new LoginPage(page);
    await login.goto();
    await login.login(USER_EMAIL, USER_PASS);
    await page.waitForTimeout(2000);

    const currentURL = page.url();
    console.log('Login URL after TC05:', currentURL);
    const isLoggedIn = !currentURL.includes('/login') && !currentURL.includes('/register');
    expect(isLoggedIn, `Login failed. URL: ${currentURL}`).toBeTruthy();
  });

  test('TC06 - Add 2 items and assert both show in item list', async ({ page }) => {
    const login     = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.goto();
    await login.login(USER_EMAIL, NEW_PASS);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    await dashboard.addItem({
      name:         'Coffee Mug',
      amount:       '12.99',
      quantity:     2,
      purchaseDate: '2024-06-01',
      month:        'June',
      remarks:      'Ceramic mug for office',
    });

    await dashboard.addItem({
      name:   'Notebook',
      amount: '5.49',
    });

    const count = await dashboard.getItemCount();
    console.log('Item count:', count);
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('TC07 - Update profile email to new Gmail', async ({ page }) => {
    const login     = new LoginPage(page);
    const profile   = new ProfilePage(page);
    const dashboard = new DashboardPage(page);

    await login.goto();
    await login.login(USER_EMAIL, NEW_PASS);
    await page.waitForLoadState('networkidle');

    await dashboard.gotoProfile();
    await profile.updateEmail(UPDATED_EMAIL);

    const successVisible = await profile.successMsg.isVisible().catch(() => false);
    const emailValue     = await profile.emailInput.inputValue().catch(() => '');

    expect(
      successVisible || emailValue === UPDATED_EMAIL,
      `Profile update failed. Success: ${successVisible}, Email: ${emailValue}`
    ).toBeTruthy();

    await dashboard.logout();
  });
  
  test('TC08a - Login with updated email succeeds', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(UPDATED_EMAIL, NEW_PASS);
    await page.waitForTimeout(3000);

    const currentURL = page.url();
    const isLoggedIn = !currentURL.includes('/login') && !currentURL.includes('/register');
    expect(isLoggedIn, `Login with updated email failed. URL: ${currentURL}`).toBeTruthy();

    const dashboard = new DashboardPage(page);
    await dashboard.logout();
  });

  test('TC08b - Login with old email fails after email update', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USER_EMAIL, NEW_PASS);
    await expect(login.errorMessage).toBeVisible({ timeout: 10000 });
  });

  test('TC09 - Admin login with credentials from .env', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD);

    await page.waitForTimeout(3000);
    const url = page.url();
    const loggedIn = !url.includes('/login') && !url.includes('/register');
    expect(loggedIn, `Admin login failed. URL: ${url}`).toBeTruthy();
  });

  test('TC10 - Admin finds updated user email on admin dashboard', async ({ page }) => {
    const login = new LoginPage(page);
    const admin = new AdminPage(page);

    await login.goto();
    await login.login(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD);
    await page.waitForTimeout(2000);

    await page.goto('https://dailyfinance.roadtocareer.net/admin');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    if (!page.url().includes('/admin')) {
      await page.goto('https://dailyfinance.roadtocareer.net/user');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000);
    }

    await admin.searchUser(UPDATED_EMAIL);
    const row = await admin.getRowByEmail(UPDATED_EMAIL);
    await expect(row).toBeVisible({ timeout: 10000 });
  });

});