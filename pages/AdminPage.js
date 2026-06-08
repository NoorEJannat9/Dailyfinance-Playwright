class AdminPage {
  constructor(page) {
    this.page = page;

    this.searchInput = page.locator(
      "input[placeholder='Search...'], input[placeholder='Search'], input[placeholder='search'], input[type='search'], input[type='text']"
    ).first();
  }

  async searchUser(email) {
    await this.searchInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.searchInput.clear();
    await this.searchInput.fill(email);
    await this.page.waitForTimeout(2000);
  }

  async getRowByEmail(email) {
    return this.page.locator(`td:has-text("${email}")`).first();
  }
}

module.exports = { AdminPage };