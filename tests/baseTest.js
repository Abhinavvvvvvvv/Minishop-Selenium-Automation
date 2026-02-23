const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");

describe("Antigravity MiniShop - Base Launch Test", function () {
  this.timeout(60000);

  let driver;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().window().maximize();
  });

  it("Should open Antigravity Home Page successfully", async function () {
    await driver.get("file:///D:/Automation/Antigravity%20New%20Site/index.html");

    // Wait until Account & Lists is visible
    await driver.wait(
      until.elementLocated(By.id("account-value")),
      10000
    );

    const accountText = await driver.findElement(By.id("account-value")).getText();
    console.log("Account Label Text:", accountText);

    if (!accountText.includes("Account")) {
      throw new Error("Home page did not load correctly.");
    }
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });
});