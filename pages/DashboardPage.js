class DashboardPage {
  constructor(page) {
    this.page = page;

    this.addItemBtn = page.locator("button:has-text('Add Cost')").first();
    this.itemRows   = page.locator("table tbody tr:not(:has-text('No costs found'))");
  }

  async addItem({ name, amount, quantity = null, purchaseDate = null, month = null, remarks = null }) {
    await this.addItemBtn.click();
    await this.page.waitForTimeout(1500);

    await this.page.getByLabel('Item Name').fill(name);

    if (quantity && quantity > 1) {
      const plusBtn = this.page.locator("button:has-text('+')").first();
      for (let i = 1; i < quantity; i++) {
        await plusBtn.click();
        await this.page.waitForTimeout(200);
      }
    }

    await this.page.getByLabel('Amount').fill(String(amount));

    if (purchaseDate) {
      await this.page.getByLabel('Purchase Date').fill(purchaseDate);
    }
    if (month) {
      await this.page.getByLabel('Month').selectOption({ label: month });
    }
    if (remarks) {
      await this.page.getByLabel('Remarks').fill(remarks);
    }

    await this.page.locator("button:has-text('Submit')").click();
    await this.page.waitForTimeout(2000);
  }

  async getItemCount() {
    await this.page.waitForTimeout(1000);
    return await this.itemRows.count();
  }

  async gotoProfile() {
    await this.page.goto('/user');
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(500);
    await this.page.locator("header svg[data-testid='AccountCircleIcon']").click();
    await this.page.waitForTimeout(500);
    await this.page.locator("li[role='menuitem']:has-text('Profile')").click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(1000);
  }

  async logout() {
    await this.page.goto('/user');
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(500);
    await this.page.locator("header svg[data-testid='AccountCircleIcon']").click();
    await this.page.waitForTimeout(500);
    await this.page.locator("li[role='menuitem']:has-text('Logout')").click();
    await this.page.waitForURL('**/login', { timeout: 10000 }).catch(() => {});
  }
}

module.exports = { DashboardPage };