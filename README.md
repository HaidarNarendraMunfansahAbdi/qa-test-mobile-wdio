# Swag Labs Mobile E2E Test Automation

End-to-end (E2E) mobile test automation framework built for the **Sauce Labs Mobile Sample App** (`Android.SauceLabs.Mobile.Sample.app.2.7.1.apk`) using **WebdriverIO**, **Appium (UiAutomator2)**, **Cucumber (BDD)**, **TypeScript**, and the **Page Object Model (POM)** design pattern, integrated with **Allure Reporting**.

---

## Tech Stack

- **Test Runner:** [WebdriverIO](https://webdriver.io/) (`v10`)
- **Mobile Automation:** [Appium](https://appium.io/) (`v3`) with `UiAutomator2` driver
- **BDD Framework:** [Cucumber](https://cucumber.io/) (Gherkin syntax)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (executed via `tsx`)
- **Design Pattern:** Page Object Model (POM)
- **Reporting:** [Allure Report](https://allurereport.org/) (with automatic screenshots on step failure) & Spec Reporter

---

## Project Structure

```text
qa-test-mobile-wdio/
├── apps/
│   └── Android.SauceLabs.Mobile.Sample.app.2.7.1.apk   # Target Android application binary
├── features/
│   └── swaglabs_mobile.feature                         # Gherkin BDD test scenarios
├── src/
│   ├── pages/
│   │   ├── CartPage.ts                                 # Cart screen page object
│   │   ├── LoginPage.ts                                # Login screen page object
│   │   └── ProductsPage.ts                             # Products & navigation menu page object
│   └── steps/
│       └── swaglabs_mobile.steps.ts                    # Cucumber step definitions & Before hook
├── package.json                                        # Dependencies and npm scripts
├── tsconfig.json                                       # TypeScript compiler configuration
└── wdio.conf.ts                                        # WebdriverIO, Appium & Allure configuration
```

---

## Test Scenarios

All scenarios are defined in `features/swaglabs_mobile.feature` under **Feature: Swag Labs Mobile Application E2E Testing** (with app state reset before each scenario via the `Before` hook):

1. **Successful login with valid credentials on mobile app**
   - Logs in using `standard_user` and `secret_sauce` and verifies that the `PRODUCTS` screen is displayed.
2. **Failed login with locked out user on mobile app**
   - Attempts to log in using `locked_out_user` and `secret_sauce` and verifies that the error message `"Sorry, this user has been locked out."` is displayed.
3. **Add product to cart and open Cart screen on mobile app**
   - From the Products screen, adds the first product (`Sauce Labs Backpack`) to the cart, opens the Cart screen, and verifies the item appears in the cart.
4. **Open navigation menu and logout from mobile app**
   - From the Products screen, opens the navigation menu, taps `Logout`, and verifies that the user is returned to the login screen.

---

## Prerequisites

Ensure the following tools and environment variables are configured on your machine before running the tests:

- **Node.js** (`v18` or higher) and `npm`
- **Java Development Kit (JDK)** (with `JAVA_HOME` configured)
- **Android SDK** with `ANDROID_HOME` configured and `platform-tools` (`adb`) added to `PATH`
- **Android Device or Emulator** connected and recognized by `adb` with **USB Debugging** enabled

---

## Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd qa-test-mobile-wdio
   ```

2. **Install project dependencies**

   ```bash
   npm install
   ```

3. **Install the Appium UiAutomator2 driver**

   ```bash
   npx appium driver install uiautomator2
   ```

4. **Verify your Android device or emulator connection**

   ```bash
   adb devices
   ```

   Confirm your device/emulator is listed with status `device`.

---

## Running Tests & Viewing Reports

### Execute the E2E Test Suite

Runs WebdriverIO using `wdio.conf.ts` (automatically starts the Appium service on port `4723`, installs/launches the APK, and collects Allure results):

```bash
npm test
```

### Generate & Open Allure Report

Generates the HTML report from `allure-results/` into `allure-report/` and opens it in your default browser:

```bash
npm run report
```

You can also run the report commands individually:

```bash
npm run allure:generate
npm run allure:open
```
