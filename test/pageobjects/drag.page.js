const BasePage = require('./base.page');

class DragPage extends BasePage {
  get dragHandle() {
    return $('~drag-l1');
  }

  get dropZone() {
    return $('~drop-target');
  }

  get successText() {
    return $('~success');
  }

  async dragAndDrop() {
    await this.dragHandle.waitForDisplayed({ timeout: 10000 });
    await this.dropZone.waitForDisplayed({ timeout: 10000 });

    const start = await this.dragHandle.getLocation();
    const end = await this.dropZone.getLocation();
    const dropSize = await this.dropZone.getSize();
    const endX = end.x + dropSize.width / 2;
    const endY = end.y + dropSize.height / 2;

    await driver.action('pointer', {
      actions: [
        { type: 'pointerMove', duration: 0, x: start.x + 10, y: start.y + 10 },
        { type: 'pointerDown', button: 0 },
        { type: 'pointerMove', duration: 800, x: Math.floor(endX), y: Math.floor(endY) },
        { type: 'pointerUp', button: 0 },
      ],
      parameters: { pointerType: 'touch' },
      id: 'finger1',
    });
  }
}

module.exports = new DragPage();
