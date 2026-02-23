const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");
const assert = require("assert");

describe("Antigravity MiniShop - Checkout Module (COD + UPI + Negative Tests)", function () {
  this.timeout(200000);

  let driver;
  const baseUrl = "file:///D:/Automation/Antigravity%20New%20Site/index.html";

  // ---------------------------
  // NAVIGATION
  // ---------------------------
  async function goToCheckout() {
    await driver.get(baseUrl);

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
  }

  // ---------------------------
  // VALID DATA
  // ---------------------------
  async function fillValidForm() {
    await driver.findElement(By.id("checkout-fullname")).clear();
    await driver.findElement(By.id("checkout-fullname")).sendKeys("Demo User");

    await driver.findElement(By.id("checkout-phone")).clear();
    await driver.findElement(By.id("checkout-phone")).sendKeys("9876543210");

    await driver.findElement(By.id("checkout-address")).clear();
    await driver.findElement(By.id("checkout-address")).sendKeys("Flat 101 MG Road");

    await driver.findElement(By.id("checkout-city")).clear();
    await driver.findElement(By.id("checkout-city")).sendKeys("Trivandrum");

    await driver.findElement(By.id("checkout-state")).sendKeys("Kerala");

    await driver.findElement(By.id("checkout-pincode")).clear();
    await driver.findElement(By.id("checkout-pincode")).sendKeys("695001");
  }

  // ---------------------------
  // SETUP
  // ---------------------------
  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().window().maximize();
  });

  after(async function () {
    if (driver) await driver.quit();
  });

  // =====================================================
  // POSITIVE TESTS
  // =====================================================

  it("TC01 - Checkout Page Loads", async function () {
    await goToCheckout();
  });

  it("TC02 - Successful COD Order", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("pay-cod"))
    );

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("continue-shopping-confirm-btn")), 10000);
  });

  it("TC03 - Successful UPI Order", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("pay-upi"))
    );

    await driver.findElement(By.id("upi-id")).sendKeys("demo@upi");

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("continue-shopping-confirm-btn")), 10000);
  });

  // =====================================================
  // NEGATIVE FORM VALIDATIONS
  // =====================================================

  it("TC04 - Empty Full Name", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.findElement(By.id("checkout-fullname")).clear();

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("checkout-fullname-error")), 5000);
  });

  it("TC05 - Invalid Phone (<10 digits)", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.findElement(By.id("checkout-phone")).clear();
    await driver.findElement(By.id("checkout-phone")).sendKeys("1234");

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("checkout-phone-error")), 5000);
  });

  it("TC06 - Invalid Pincode (<6 digits)", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.findElement(By.id("checkout-pincode")).clear();
    await driver.findElement(By.id("checkout-pincode")).sendKeys("123");

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("checkout-pincode-error")), 5000);
  });

  it("TC07 - State Not Selected", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.executeScript("document.getElementById('checkout-state').value=''");

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("checkout-state-error")), 5000);
  });

  // =====================================================
  // NEGATIVE PAYMENT TESTS
  // =====================================================

  it("TC08 - UPI Without @upi Format", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("pay-upi"))
    );

    await driver.findElement(By.id("upi-id")).sendKeys("demo@paytm");

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("upi-id-error")), 5000);
  });

  it("TC09 - Empty UPI Field", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("pay-upi"))
    );

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("upi-id-error")), 5000);
  });

  it("TC10 - No Payment Method Selected", async function () {
    await goToCheckout();
    await fillValidForm();

    await driver.executeScript(`
      document.getElementById('pay-cod').checked = false;
      document.getElementById('pay-upi').checked = false;
    `);

    await driver.executeScript("arguments[0].click();",
      await driver.findElement(By.id("place-order-btn"))
    );

    await driver.wait(until.elementLocated(By.id("place-order-btn")), 5000);
  });

  it("TC11 - Rapid Switching Payment Methods", async function () {
    await goToCheckout();

    const upi = await driver.findElement(By.id("pay-upi"));
    const cod = await driver.findElement(By.id("pay-cod"));

    for (let i = 0; i < 5; i++) {
      await driver.executeScript("arguments[0].click();", upi);
      await driver.executeScript("arguments[0].click();", cod);
    }

    assert.strictEqual(await cod.isSelected(), true);
  });

});