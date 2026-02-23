const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");

describe("Antigravity MiniShop - Login Module (15 Test Cases)", function () {
  this.timeout(90000);

  let driver;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().window().maximize();
    await driver.get("file:///D:/Automation/Antigravity%20New%20Site/index.html");
  });

  // ---------- NAVIGATION ----------

  it("TC01 - Verify Home Page Loads", async function () {
    await driver.wait(until.elementLocated(By.id("account-value")), 10000);
  });

  it("TC02 - Navigate to Login Page", async function () {
    await driver.findElement(By.id("account-value")).click();
    await driver.findElement(By.id("signin-dropdown-btn")).click();
    await driver.wait(until.elementLocated(By.id("login-email")), 10000);
  });

  // ---------- NEGATIVE LOGIN TESTS ----------

  it("TC03 - Empty Email & Password", async function () {
    await driver.findElement(By.id("login-email")).clear();
    await driver.findElement(By.id("login-password")).clear();
    await driver.findElement(By.id("login-submit-btn")).click();
    await driver.sleep(1000);
  });

  it("TC04 - Only Email Entered", async function () {
    await driver.findElement(By.id("login-email")).clear();
    await driver.findElement(By.id("login-email")).sendKeys("demo@minishop.pro");
    await driver.findElement(By.id("login-password")).clear();
    await driver.findElement(By.id("login-submit-btn")).click();
    await driver.sleep(1000);
  });

  it("TC05 - Only Password Entered", async function () {
    await driver.findElement(By.id("login-email")).clear();
    await driver.findElement(By.id("login-password")).clear();
    await driver.findElement(By.id("login-password")).sendKeys("Demo@1234");
    await driver.findElement(By.id("login-submit-btn")).click();
    await driver.sleep(1000);
  });

  it("TC06 - Invalid Email Format", async function () {
    await driver.findElement(By.id("login-email")).clear();
    await driver.findElement(By.id("login-email")).sendKeys("invalidemail");
    await driver.findElement(By.id("login-password")).clear();
    await driver.findElement(By.id("login-password")).sendKeys("Demo@1234");
    await driver.findElement(By.id("login-submit-btn")).click();
    await driver.sleep(1000);
  });

  it("TC07 - Wrong Password", async function () {
    await driver.findElement(By.id("login-email")).clear();
    await driver.findElement(By.id("login-email")).sendKeys("demo@minishop.pro");
    await driver.findElement(By.id("login-password")).clear();
    await driver.findElement(By.id("login-password")).sendKeys("Wrong123");
    await driver.findElement(By.id("login-submit-btn")).click();
    await driver.sleep(1000);
  });

  // ---------- FORGOT PASSWORD ----------

  it("TC08 - Navigate to Forgot Password", async function () {
    await driver.findElement(By.id("forgot-password-link")).click();
    await driver.wait(until.elementLocated(By.id("forgot-email")), 10000);
  });

  it("TC09 - Forgot Password Blank Email", async function () {
    await driver.findElement(By.id("forgot-email")).clear();
    await driver.findElement(By.id("forgot-email")).sendKeys(" ");
    await driver.findElement(By.id("send-reset-btn")).click();
    await driver.sleep(1000);
  });

  it("TC10 - Forgot Password Invalid Email", async function () {
    await driver.findElement(By.id("forgot-email")).clear();
    await driver.findElement(By.id("forgot-email")).sendKeys("wrongmail");
    await driver.findElement(By.id("send-reset-btn")).click();
    await driver.sleep(1000);
  });

  it("TC11 - Forgot Password Valid Email", async function () {
    await driver.findElement(By.id("forgot-email")).clear();
    await driver.findElement(By.id("forgot-email")).sendKeys("demo@minishop.pro");
    await driver.findElement(By.id("send-reset-btn")).click();
    await driver.sleep(1000);
  });

  // ---------- VALID LOGIN FLOW ----------

  it("TC12 - Navigate Back to Login", async function () {
    await driver.navigate().back();
    await driver.wait(until.elementLocated(By.id("login-email")), 10000);
  });

  it("TC13 - Successful Login", async function () {
    await driver.findElement(By.id("login-email")).clear();
    await driver.findElement(By.id("login-email")).sendKeys("demo@minishop.pro");
    await driver.findElement(By.id("login-password")).clear();
    await driver.findElement(By.id("login-password")).sendKeys("Demo@1234");
    await driver.findElement(By.id("login-submit-btn")).click();
    await driver.sleep(2000);
  });

  it("TC14 - Verify Account Dropdown After Login", async function () {
    await driver.wait(until.elementLocated(By.id("account-value")), 10000);
  });

  it("TC15 - Logout Successfully", async function () {
    await driver.findElement(By.id("account-value")).click();
    await driver.findElement(By.id("logout-btn")).click();
    await driver.sleep(2000);
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });
});