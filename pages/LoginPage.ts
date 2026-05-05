import { expect, Page } from "@playwright/test";

export class LoginPage {
  constructor(private readonly page: Page) {}

  async openHomePage(): Promise<void> {
    await this.page.goto("https://demoqa.com/");
  }

  async verifyBookStoreHyperLink(): Promise<void> {
    const bookStoreLink = this.page.locator('a:has(h5:text-is("Book Store Application"))');
    await expect(bookStoreLink).toBeVisible();
    await expect(bookStoreLink).toHaveAttribute("href", /\/books$/);
  }

  async openBookStoreFromHome(): Promise<void> {
    await this.page.getByRole("heading", { name: "Book Store Application" }).click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.locator("#login").click();
    await this.page.locator("#userName").fill(username);
    await this.page.locator("#password").fill(password);
    await this.page.getByRole("button", { name: "Login" }).click();
  }

  async expectLoginButtonVisible(): Promise<void> {
    await expect(this.page.locator("#login")).toBeVisible();
  }
}
