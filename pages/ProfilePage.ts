import { expect, Page } from "@playwright/test";

export class ProfilePage {
  constructor(private readonly page: Page) {}

  private logoutButton() {
    return this.page.getByRole("button", { name: /log ?out/i }).first();
  }

  async validateLoggedInUser(username: string): Promise<void> {
    await expect(this.page.locator("#userName-value")).toHaveText(username);
    await expect(this.logoutButton()).toBeVisible();
  }

  async goToBookStore(): Promise<void> {
    await this.page.locator("#gotoStore").click();
  }

  async logout(): Promise<void> {
    await this.logoutButton().click();
  }
}
