import { Before, Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

const loginPage = new LoginPage();
const productsPage = new ProductsPage();
const cartPage = new CartPage();

Before(async () => {
    await browser.terminateApp('com.swaglabsmobileapp');
    await browser.execute('mobile: clearApp', { appId: 'com.swaglabsmobileapp' });
    await browser.activateApp('com.swaglabsmobileapp');
});

Given('user is on the Swag Labs mobile login screen', async () => {
    await loginPage.loginButton.waitForDisplayed({ timeout: 15000 });
    await expect(loginPage.loginButton).toBeDisplayed();
});

Given('user is logged in to the mobile Products screen', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(productsPage.productsHeader).toBeDisplayed();
});

When(
    'user logs in on mobile with username {string} and password {string}',
    async (username: string, password: string) => {
        await loginPage.login(username, password);
    }
);

Then('user should see the mobile Products screen', async () => {
    await expect(productsPage.productsHeader).toBeDisplayed();
});

Then('user should see mobile error message {string}', async (expectedText: string) => {
    await expect(loginPage.errorMessageContainer).toBeDisplayed();
    const errorTextElement = $(`android=new UiSelector().textContains("${expectedText}")`);
    await expect(errorTextElement).toBeDisplayed();
});

When('user adds the first product to cart and opens the Cart screen', async () => {
    await productsPage.addFirstProductToCart();
    await productsPage.openCart();
});

Then('user should see {string} in the mobile Cart screen', async (productName: string) => {
    await expect(cartPage.cartContent).toBeDisplayed();
    await expect(cartPage.getProductTitle(productName)).toBeDisplayed();
});

When('user opens the mobile navigation menu and taps Logout', async () => {
    await productsPage.logout();
});

Then('user should be returned to the mobile login screen', async () => {
    await loginPage.loginButton.waitForDisplayed({ timeout: 15000 });
    await expect(loginPage.loginButton).toBeDisplayed();
});