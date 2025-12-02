const BasePage = require('./base.page');

class FormsPage extends BasePage {
  get inputField() {
    return $('~text-input');
  }

  get inputResult() {
    return $('~input-text-result');
  }

  get switchElement() {
    return $('~switch');
  }

  get switchText() {
    return $('~switch-text');
  }

  get dropDown() {
    return $('~dropdown');
  }

  get dropDownOption() {
    return $('android=new UiSelector().textContains(\"webdriver.io is awesome\")');
  }

  get activeButton() {
    return $('~button-Active');
  }

  get slider() {
    return $('~slider');
  }

  get sliderValue() {
    return $('~slider-value');
  }

  get toastMessage() {
    return $('//android.widget.Toast[1]');
  }

  async fillText(value) {
    await this.inputField.waitForDisplayed({ timeout: 10000 });
    await this.inputField.setValue(value);
  }

  async toggleSwitch() {
    await this.switchElement.waitForDisplayed({ timeout: 10000 });
    await this.switchElement.click();
  }

  async selectDropDown() {
    await this.dropDown.waitForDisplayed({ timeout: 10000 });
    await this.dropDown.click();
    await this.dropDownOption.waitForDisplayed({ timeout: 10000 });
    await this.dropDownOption.click();
  }

  async submitActive() {
    await this.activeButton.waitForDisplayed({ timeout: 10000 });
    await this.activeButton.click();
  }
}

module.exports = new FormsPage();
