const BasePage = require('./base.page');

class SwipePage extends BasePage {
  get firstCard() {
    return $('~card');
  }

  get lastCardTitle() {
    return $('~slide_text');
  }

  async swipeLeft(times = 1) {
    const anchor = await this.firstCard;
    await anchor.waitForDisplayed({ timeout: 10000 });
    const size = await anchor.getSize();
    const location = await anchor.getLocation();
    const startX = location.x + size.width * 0.8;
    const endX = location.x + size.width * 0.2;
    const y = location.y + size.height / 2;

    for (let i = 0; i < times; i += 1) {
      await driver.action('pointer', {
        actions: [
          { type: 'pointerMove', duration: 0, x: Math.floor(startX), y: Math.floor(y) },
          { type: 'pointerDown', button: 0 },
          { type: 'pointerMove', duration: 500, x: Math.floor(endX), y: Math.floor(y) },
          { type: 'pointerUp', button: 0 },
        ],
        parameters: { pointerType: 'touch' },
        id: `finger${i}`,
      });
    }
  }
}

module.exports = new SwipePage();
