export class ProductsPage {
    get productsHeader() {
        return $('android=new UiSelector().text("PRODUCTS")');
    }

    get firstAddToCartButton() {
        return $$('~test-ADD TO CART')[0];
    }

    get cartIcon() {
        return $('~test-Cart');
    }

    get menuButton() {
        return $('~test-Menu');
    }

    get logoutButton() {
        return $('~test-LOGOUT');
    }

    async addFirstProductToCart() {
        await this.firstAddToCartButton.waitForDisplayed();
        await this.firstAddToCartButton.click();
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logoutButton.waitForDisplayed();
        await this.logoutButton.click();
    }
}