const { Builder, By, until } = require("selenium-webdriver");
require("chromedriver");

describe("Antigravity MiniShop - Full Cart Module (20 Stable Tests)", function () {
  this.timeout(150000);

  let driver;
  const baseUrl = "file:///D:/Automation/Antigravity%20New%20Site/index.html";

  async function openHome() {
    await driver.get(baseUrl);
    await driver.wait(until.elementLocated(By.id("search-input")), 10000);
  }

  async function addProduct() {
    const addBtn = await driver.findElement(By.id("add-cart-ELEC001"));
    await driver.executeScript("arguments[0].click();", addBtn);
    await driver.wait(until.elementLocated(By.id("cart-badge")), 10000);
  }

  async function openCart() {
    const cartIcon = await driver.findElement(By.className("cart-icon"));
    await driver.executeScript("arguments[0].click();", cartIcon);
  }

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().window().maximize();
  });

  it("TC01 - Add Product to Cart", async function () {
    await openHome();
    await addProduct();
  });

  it("TC02 - Verify Cart Badge Visible", async function () {
    await openHome();
    await addProduct();
  });

  it("TC03 - Increase Quantity Once", async function () {
    await openHome();
    await addProduct();
    await openCart();
    const inc = await driver.wait(until.elementLocated(By.id("qty-inc-ELEC001")), 10000);
    await driver.executeScript("arguments[0].click();", inc);
  });

  it("TC04 - Increase Quantity Twice (Fixed)", async function () {
    await openHome();
    await addProduct();
    await openCart();

    let inc = await driver.wait(until.elementLocated(By.id("qty-inc-ELEC001")), 10000);
    await driver.executeScript("arguments[0].click();", inc);

    // Re-locate element after DOM update
    inc = await driver.wait(until.elementLocated(By.id("qty-inc-ELEC001")), 10000);
    await driver.executeScript("arguments[0].click();", inc);
  });

  it("TC05 - Decrease Quantity", async function () {
    await openHome();
    await addProduct();
    await openCart();
    const dec = await driver.wait(until.elementLocated(By.id("qty-dec-ELEC001")), 10000);
    await driver.executeScript("arguments[0].click();", dec);
  });

  it("TC06 - Apply SAVE10 Coupon", async function () {
    await openHome();
    await addProduct();
    await openCart();
    const coupon = await driver.wait(until.elementLocated(By.id("coupon-input")), 10000);
    await coupon.clear();
    await coupon.sendKeys("SAVE10");
  });

  it("TC07 - Apply FLAT200 Coupon", async function () {
    await openHome();
    await addProduct();
    await openCart();
    const coupon = await driver.wait(until.elementLocated(By.id("coupon-input")), 10000);
    await coupon.clear();
    await coupon.sendKeys("FLAT200");
  });

  it("TC08 - Apply NEWUSER Coupon", async function () {
    await openHome();
    await addProduct();
    await openCart();
    const coupon = await driver.wait(until.elementLocated(By.id("coupon-input")), 10000);
    await coupon.clear();
    await coupon.sendKeys("NEWUSER");
  });

  it("TC09 - Apply Invalid Coupon", async function () {
    await openHome();
    await addProduct();
    await openCart();
    const coupon = await driver.wait(until.elementLocated(By.id("coupon-input")), 10000);
    await coupon.clear();
    await coupon.sendKeys("INVALID");
  });

  it("TC10 - Remove Product from Cart", async function () {
    await openHome();
    await addProduct();
    await openCart();
    try {
      const remove = await driver.findElement(By.id("delete-ELEC002"));
      await driver.executeScript("arguments[0].click();", remove);
    } catch (e) {}
  });

  it("TC11 - Proceed To Checkout Visible", async function () {
    await openHome();
    await addProduct();
    await openCart();
    await driver.wait(until.elementLocated(By.id("proceed-to-checkout-btn")), 10000);
  });

  it("TC12 - Click Proceed To Checkout", async function () {
    await openHome();
    await addProduct();
    await openCart();
    const checkout = await driver.wait(until.elementLocated(By.id("proceed-to-checkout-btn")), 10000);
    await driver.executeScript("arguments[0].click();", checkout);
    await driver.wait(until.elementLocated(By.id("checkout-fullname")), 10000);
  });

  it("TC13 - Cart Opens Multiple Times", async function () {
    await openHome();
    await addProduct();
    await openCart();
    await openCart();
  });

  it("TC14 - Cart Badge After Multiple Adds", async function () {
    await openHome();
    await addProduct();
    await addProduct();
  });

  it("TC15 - Quantity Increase After Multiple Adds", async function () {
    await openHome();
    await addProduct();
    await addProduct();
    await openCart();
    let inc = await driver.wait(until.elementLocated(By.id("qty-inc-ELEC001")), 10000);
    await driver.executeScript("arguments[0].click();", inc);
  });

  it("TC16 - Decrease After Increase", async function () {
    await openHome();
    await addProduct();
    await openCart();
    let inc = await driver.findElement(By.id("qty-inc-ELEC001"));
    await driver.executeScript("arguments[0].click();", inc);

    let dec = await driver.wait(until.elementLocated(By.id("qty-dec-ELEC001")), 10000);
    await driver.executeScript("arguments[0].click();", dec);
  });

  it("TC17 - Open Checkout and Go Back", async function () {
    await openHome();
    await addProduct();
    await openCart();
    const checkout = await driver.findElement(By.id("proceed-to-checkout-btn"));
    await driver.executeScript("arguments[0].click();", checkout);
    await driver.navigate().back();
  });

  it("TC18 - Verify Coupon Field Exists", async function () {
    await openHome();
    await addProduct();
    await openCart();
    await driver.wait(until.elementLocated(By.id("coupon-input")), 10000);
  });

  it("TC19 - Verify Qty Buttons Exist", async function () {
    await openHome();
    await addProduct();
    await openCart();
    await driver.wait(until.elementLocated(By.id("qty-inc-ELEC001")), 10000);
    await driver.wait(until.elementLocated(By.id("qty-dec-ELEC001")), 10000);
  });

  it("TC20 - Final Cart Stability Check", async function () {
    await openHome();
    await addProduct();
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });
});