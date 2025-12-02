const BasePage = require('../pageobjects/base.page');
const SwipePage = require('../pageobjects/swipe.page');
const DragPage = require('../pageobjects/drag.page');

describe('Navigation and gestures', () => {
  const page = new BasePage();

  it('navigates to Forms and back to Login using tab bar', async () => {
    await page.openTab('Forms');
    expect(await $('~text-input').isDisplayed()).to.equal(true);
    await page.openTab('Login');
    expect(await $('~input-email').isDisplayed()).to.equal(true);
  });

  it('swipes through the carousel and reveals later cards', async () => {
    await SwipePage.openTab('Swipe');
    await SwipePage.swipeLeft(2);
    expect(await SwipePage.lastCardTitle.getText()).to.not.equal('');
  });

  it('drags an element into the drop zone', async () => {
    await DragPage.openTab('Drag');
    await DragPage.dragAndDrop();
    expect(await DragPage.successText.getText()).to.match(/dropped/i);
  });
});
