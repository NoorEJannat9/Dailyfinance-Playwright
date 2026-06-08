class ProfilePage {
  constructor(page) {
    this.page = page;

    this.editBtn        = page.locator("button:has-text('EDIT'), button:has-text('Edit')").first();
    this.firstNameInput = page.locator("input[name='firstName']").first();
    this.lastNameInput  = page.locator("input[name='lastName']").first();
    this.emailInput     = page.locator("input[name='email']").first();
    this.updateBtn      = page.locator("button:has-text('UPDATE'), button:has-text('Update')").first();
    this.successMsg     = page.locator("text=/updated|success|saved/i");
    this.errorMsg       = page.locator("text=/failed|error/i");
  }

  async updateEmail(newEmail) {
    await this.editBtn.waitFor({ state: 'visible', timeout: 15000 });
    await this.editBtn.click();
    await this.page.waitForTimeout(1500);
    await this.firstNameInput.click({ clickCount: 3 });
    await this.firstNameInput.fill('Noor');
    await this.lastNameInput.click({ clickCount: 3 });
    await this.lastNameInput.fill('Jannat');
    await this.emailInput.click({ clickCount: 3 });
    await this.emailInput.fill(newEmail);
    await this.updateBtn.click();
    await this.page.waitForTimeout(2000);
  }
}

module.exports = { ProfilePage };