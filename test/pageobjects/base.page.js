class BasePage {
  async openTab(tabAccessibilityId) {
    const tabButton = await $(`~${tabAccessibilityId}`);
    await tabButton.waitForDisplayed({ timeout: 10000 });
    await tabButton.click();
  }

  async getAlertText() {
    const alertTitle = await $('id=android:id/alertTitle');
    const alertMessage = await $('id=android:id/message');
    const title = (await alertTitle.isDisplayed()) ? await alertTitle.getText() : '';
    const message = (await alertMessage.isDisplayed()) ? await alertMessage.getText() : '';
    return `${title} ${message}`.trim();
  }

  async confirmAlert() {
    const okButton = await $('id=android:id/button1');
    if (await okButton.isDisplayed()) {
      await okButton.click();
    }
  }
}

module.exports = BasePage;
