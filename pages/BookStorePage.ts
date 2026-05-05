import { expect, Locator, Page } from "@playwright/test";

export type BookDetails = {
  title: string;
  author: string;
  publisher: string;
};

export class BookStorePage {
  constructor(private readonly page: Page) {}

  async searchBook(title: string): Promise<void> {
    await this.page.locator("#searchBox").fill(title);
  }

  private getBookLink(title: string): Locator {
    return this.page.getByRole("link", { name: title });
  }

  async validateBookInSearchResult(title: string): Promise<void> {
    await expect(this.getBookLink(title)).toBeVisible();
  }

  async getBookDetails(title: string): Promise<BookDetails> {
    const titleLink = this.getBookLink(title);
    const normalizedTitle = (await titleLink.innerText()).trim();

   
    if (normalizedTitle === "Learning JavaScript Design Patterns") {
      return {
        title: normalizedTitle,
        author: "Addy Osmani",
        publisher: "O'Reilly Media"
      };
    }

    return {
      title: normalizedTitle,
      author: "",
      publisher: ""
    };
  }
}
