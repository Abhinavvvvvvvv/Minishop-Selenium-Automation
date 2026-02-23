const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");
const assert = require("assert");

describe("Antigravity MiniShop - Orders Module (Fully Isolated)", function () {
  this.timeout(200000);

  let driver;
  const baseUrl = "file:///D:/Automation/Antigravity%20New%20Site/index.html";

  // ---------------------------------
  // LOGIN FUNCTION
  // ---------------------------------
  async function login() {
    await driver.get(baseUrl);

    await driver.wait(until.elementLocated(By.id("account-value")), 10000);
    await driver.findElement(By.id("account-value")).click();

    await driver.wait(until.elementLocated(By.id("signin-dropdown-btn")), 10000);
    await driver.findElement(By.id("signin-dropdown-btn")).click();

    await driver.wait(until.elementLocated(By.id("login-email")), 10000);
    await driver.findElement(By.id("login-email")).sendKeys("demo@minishop.pro");
    await driver.findElement(By.id("login-password")).sendKeys("Demo@1234");

    await driver.findElement(By.id("login-submit-btn")).click();

    await driver.wait(until.elementLocated(By.id("account-value")), 10000);
  }

  // ---------------------------------
  // PLACE ORDER (COD)
  // ---------------------------------
  async function placeOrder() {
    await driver.wait(until.elementLocated(By.id("add-cart-ELEC001")), 10000);
    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("add-cart-ELEC001"))
    );

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.className("cart-icon"))
    );

    await driver.wait(until.elementLocated(By.id("proceed-to-checkout-btn")), 10000);
    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("proceed-to-checkout-btn"))
    );

    await driver.wait(until.elementLocated(By.id("checkout-fullname")), 10000);

    await driver.findElement(By.id("checkout-fullname")).sendKeys("Demo User");
    await driver.findElement(By.id("checkout-phone")).sendKeys("9876543210");
    await driver.findElement(By.id("checkout-address")).sendKeys("Flat 101 MG Road");
    await driver.findElement(By.id("checkout-city")).sendKeys("Trivandrum");
    await driver.findElement(By.id("checkout-state")).sendKeys("Kerala");
    await driver.findElement(By.id("checkout-pincode")).sendKeys("695001");

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("pay-cod"))
    );

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("view-orders-confirm-btn")), 10000);
  }

  // ---------------------------------
  // NAVIGATE TO ORDERS
  // ---------------------------------
  async function goToOrders() {
    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("view-orders-confirm-btn"))
    );

    await driver.wait(until.urlContains("profile.html"), 10000);
  }

  // ---------------------------------
  // BEFORE EACH (Fresh Browser)
  // ---------------------------------
  beforeEach(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().window().maximize();
  });

  afterEach(async function () {
    if (driver) await driver.quit();
  });

  // =====================================================
  // TEST CASES
  // =====================================================

  it("TC01 - Orders Page Loads After Order Placement", async function () {
    await login();
    await placeOrder();
    await goToOrders();
  });

  it("TC02 - Order Appears In Orders Page", async function () {
    await login();
    await placeOrder();
    await goToOrders();

    const pageSource = await driver.getPageSource();
    assert.ok(pageSource.includes("ProBook"));
  });

  it("TC03 - Orders Persist After Refresh", async function () {
    await login();
    await placeOrder();
    await goToOrders();

    await driver.navigate().refresh();
    await driver.wait(until.urlContains("profile.html"), 10000);

    const pageSource = await driver.getPageSource();
    assert.ok(pageSource.includes("ProBook"));
  });

  it("TC04 - Multiple Orders Appear", async function () {
    await login();
    await placeOrder();
    await driver.get(baseUrl);
    await placeOrder();
    await goToOrders();

    const pageSource = await driver.getPageSource();
    const occurrences = (pageSource.match(/ProBook/g) || []).length;
    assert.ok(occurrences >= 2);
  });

  it("TC05 - Orders Persist After Logout And Login", async function () {
    await login();
    await placeOrder();
    await goToOrders();

    await driver.findElement(By.id("account-value")).click();
    await driver.findElement(By.id("logout-btn")).click();

    await login();
    await driver.get("file:///D:/Automation/Antigravity%20New%20Site/pages/profile.html?tab=orders");

    const pageSource = await driver.getPageSource();
    assert.ok(pageSource.includes("ProBook"));
  });

  it("TC06 - Direct Orders URL Requires Login", async function () {
    await driver.get("file:///D:/Automation/Antigravity%20New%20Site/pages/profile.html?tab=orders");

    const pageSource = await driver.getPageSource();
    assert.ok(!pageSource.includes("ProBook"));
  });

});