const FormsPage = require('../pageobjects/forms.page');

describe('Forms interactions', () => {
  beforeEach(async () => {
    await FormsPage.openTab('Forms');
  });

  it('fills the text input and mirrors the value', async () => {
    const text = 'WebdriverIO Mobile';
    await FormsPage.fillText(text);
    await FormsPage.inputResult.waitForDisplayed({ timeout: 10000 });
    expect(await FormsPage.inputResult.getText()).to.contain(text);
  });

  it('toggles the switch and updates the label', async () => {
    const initial = await FormsPage.switchText.getText();
    await FormsPage.toggleSwitch();
    const afterToggle = await FormsPage.switchText.getText();
    expect(afterToggle).to.not.equal(initial);
  });

  it('selects an option from the dropdown', async () => {
    await FormsPage.selectDropDown();
    expect(await FormsPage.dropDown.getText()).to.match(/webdriver.io/i);
  });
});
