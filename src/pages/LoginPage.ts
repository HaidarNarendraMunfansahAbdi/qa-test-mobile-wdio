export class LoginPage {
    get usernameInput() {
        return $('~test-Username');
    }

    get passwordInput() {
        return $('~test-Password');
    }

    get loginButton() {
        return $('~test-LOGIN');
    }

    get errorMessageContainer() {
        return $('~test-Error message');
    }

    async login(username: string, password: string) {
        await this.usernameInput.waitForDisplayed();
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}