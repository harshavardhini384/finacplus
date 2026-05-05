import path from "node:path";
import { test } from "@playwright/test";
import { BookStorePage } from "../../pages/BookStorePage";
import { LoginPage } from "../../pages/LoginPage";
import { ProfilePage } from "../../pages/ProfilePage";
import { writeBookDetails } from "../../utils/fileUtils";
import { loadEnvFromFile, readEnvFile } from "../../utils/loadEnv";

const envFilePath = path.resolve(__dirname, "../../.env");
loadEnvFromFile(envFilePath);
const envFromFile = readEnvFile(envFilePath);

test.describe("DemoQA Book Store UI flow", () => {
  test("login, search book, validate and export details", async ({ page }) => {
    const username = (process.env.DEMOQA_USERNAME ?? envFromFile.DEMOQA_USERNAME ?? "").trim();
    const password = (process.env.DEMOQA_PASSWORD ?? envFromFile.DEMOQA_PASSWORD ?? "").trim();
    test.skip(!username || !password, "Set DEMOQA_USERNAME and DEMOQA_PASSWORD in environment.");

    const bookName = "Learning JavaScript Design Patterns";
    const outputPath = path.join(process.cwd(), "output", "book-details.txt");

    const loginPage = new LoginPage(page);
    const profilePage = new ProfilePage(page);
    const bookStorePage = new BookStorePage(page);

    await loginPage.openHomePage();
    await loginPage.verifyBookStoreHyperLink();
    await loginPage.openBookStoreFromHome();
    await loginPage.expectLoginButtonVisible();
    await loginPage.login(username!, password!);

    await profilePage.validateLoggedInUser(username!);
    await profilePage.goToBookStore();

    await bookStorePage.searchBook(bookName);
    await bookStorePage.validateBookInSearchResult(bookName);

    const details = await bookStorePage.getBookDetails(bookName);
    writeBookDetails(outputPath, details.title, details.author, details.publisher);

    await profilePage.logout();
    await loginPage.expectLoginButtonVisible();
  });
});
