const LoginPage = require('../pageobjects/login.page');
const users = require('../../data/users.json');

describe('Login and sign up', () => {
  beforeEach(async () => {
    await LoginPage.openTab('Login');
  });

  it('logs in successfully with valid credentials (data-driven)', async () => {
    const validUser = users.find((u) => u.description === 'valid login');
    await LoginPage.login(validUser.email, validUser.password);
    const alertText = await LoginPage.getAlertText();
    expect(alertText).to.contain('Success').and.to.contain('logged in');
    await LoginPage.confirmAlert();
  });

  it('shows validation message for invalid email', async () => {
    const invalidUser = users.find((u) => u.description === 'invalid email');
    await LoginPage.login(invalidUser.email, invalidUser.password);
    await LoginPage.errorMessage.waitForDisplayed({ timeout: 10000 });
    expect(await LoginPage.errorMessage.getText()).to.contain('valid email');
  });

  it('blocks login when password is too short', async () => {
    const shortPassword = users.find((u) => u.description === 'short password');
    await LoginPage.login(shortPassword.email, shortPassword.password);
    await LoginPage.errorMessage.waitForDisplayed({ timeout: 10000 });
    expect(await LoginPage.errorMessage.getText()).to.match(/password/i);
  });

  it('allows switching to sign up and shows success alert', async () => {
    await LoginPage.switchToSignUp();
    await LoginPage.login('signup@webdriver.io', 'Signup123!');
    const alertText = await LoginPage.getAlertText();
    expect(alertText).to.contain('Success').and.to.match(/signed up|account/i);
    await LoginPage.confirmAlert();
  });
});
