const BasePage = require('./base.page');

class LoginPage extends BasePage {
  get emailField() {
    return $('~input-email');
  }

  get passwordField() {
    return $('~input-password');
  }

  get loginButton() {
    return $('~button-LOGIN');
  }

  get signUpButton() {
    return $('~button-SIGN UP');
  }

  get signUpToggle() {
    return $('~button-sign-up');
  }

  get errorMessage() {
    return $('~input-email-error-message');
  }

  async login(email, password) {
    await this.emailField.waitForDisplayed({ timeout: 10000 });
    await this.emailField.setValue(email);
    await this.passwordField.setValue(password);
    await this.loginButton.click();
  }

  async switchToSignUp() {
    if (await this.signUpToggle.isDisplayed()) {
      await this.signUpToggle.click();
    }
  }
}

module.exports = new LoginPage();
