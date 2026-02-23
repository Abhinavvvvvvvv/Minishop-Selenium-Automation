const { Builder } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

(async function () {
    try {
        let driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(
                new chrome.Options()
                    .addArguments("--start-maximized")
                    .addArguments("--remote-allow-origins=*")
            )
            .build();

        await driver.get("https://google.com");
        console.log("Chrome opened successfully");
    } catch (err) {
        console.error("ERROR:", err);
    }
})();