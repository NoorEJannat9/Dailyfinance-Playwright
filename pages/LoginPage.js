class LoginPage {
  constructor(page) {
    this.page = page;

    this.emailInput    = page.locator("input[name='email'], input[type='email']").first();
    this.passwordInput = page.locator("input[name='password'], input[type='password']").first();
    this.loginBtn      = page.locator("button:has-text('Login')");
    this.errorMessage  = page.locator(
      "text=/Invalid|incorrect|failed|wrong/i"
    );
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email, password) {
    await this.emailInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.emailInput.evaluate(el => el.value = '');
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginBtn.evaluate(btn => btn.click());
  }
}

module.exports = { LoginPage };