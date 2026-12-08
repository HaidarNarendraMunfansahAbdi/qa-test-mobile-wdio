export class CartPage {
    get cartContent() {
        return $('~test-Cart Content');
    }

    getProductTitle(productName: string) {
        return $(`android=new UiSelector().text("${productName}")`);
    }
}