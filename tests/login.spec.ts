import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";

test("Test TC1", async ({ page }) => {

  const loginObj = new LoginPage(page);
  await page.goto("https://www.saucedemo.com/");
  await loginObj.login("standard_user", "secret_sauce");
  await loginObj.verifyLogin();
  await page.pause();
});
