class ResetPasswordPage {
  constructor(page) {
    this.page = page;

    this.emailInput      = page.locator("input[type='email']");
    this.submitBtn       = page.locator("button[type='submit']");
    this.errorMessage    = page.locator("text=/not registered|required|invalid|empty|not found/i");
    this.successMessage  = page.locator("text=/sent|check your email|reset link/i");
    this.newPwdInput     = page.locator("input[name='password'], input[type='password']").first();
    this.confirmPwdInput = page.locator("input[name='confirmPassword'], input[name='confirm_password'], input[type='password']").last();
    this.resetBtn        = page.locator("button[type='submit'], button:has-text('Reset'), button:has-text('RESET'), button:has-text('Save')").last();
  }

  async gotoForgotPassword() {
    await this.page.goto('/forgot-password');
  }

  async sendResetLink(email) {
    await this.emailInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.emailInput.clear();
    if (email) await this.emailInput.fill(email);
    await this.submitBtn.evaluate(btn => btn.click());
  }

  async setNewPassword(newPwd, confirmPwd) {
    await this.newPwdInput.waitFor({ state: 'visible', timeout: 20000 });
    await this.page.waitForTimeout(500);
    await this.newPwdInput.click();
    await this.newPwdInput.fill(newPwd);
    await this.page.waitForTimeout(300);
    await this.confirmPwdInput.fill(confirmPwd);
    await this.page.waitForTimeout(300);
    await this.resetBtn.waitFor({ state: 'visible', timeout: 10000 });
    await this.resetBtn.scrollIntoViewIfNeeded();
    await this.resetBtn.click();
    await this.page.waitForTimeout(3000);
  }
}

module.exports = { ResetPasswordPage };