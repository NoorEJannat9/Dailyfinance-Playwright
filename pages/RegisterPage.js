class RegisterPage {
  constructor(page) {
    this.page = page;

    this.firstNameInput  = page.locator('//label[contains(text(),"First Name")]/following-sibling::div/input');
    this.lastNameInput   = page.locator('//label[contains(text(),"Last Name")]/following-sibling::div/input');
    this.emailInput      = page.locator('//label[contains(text(),"Email")]/following-sibling::div/input');
    this.passwordInput   = page.locator('//label[contains(text(),"Password")]/following-sibling::div/input');
    this.phoneInput      = page.locator('//label[contains(text(),"Phone")]/following-sibling::div/input');
    this.addressInput    = page.locator('//label[contains(text(),"Address")]/following-sibling::div/input');
    this.genderFemale    = page.locator('input[value="Female"]');
    this.termsCheckbox   = page.locator('input[type="checkbox"]');
    this.registerBtn     = page.locator('#register');

    this.successMessage  = page.locator(
      'text=/successfully|Congratulations|registered/i'
    );
  }

  async goto() {
    await this.page.goto('/register');
  }

  async register(firstName, lastName, email, password, phone = '01712345678', address = 'Dhaka') {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.click();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.phoneInput.fill(phone);
    await this.addressInput.fill(address);
    await this.genderFemale.click();
    await this.termsCheckbox.click();
    await this.registerBtn.click();
  }
}

module.exports = { RegisterPage };