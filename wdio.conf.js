const path = require('path');
const platform = process.env.PLATFORM || 'android';

const isBrowserStack = platform.startsWith('browserstack');
const isIOS = platform.includes('ios');

const localApp = isIOS
  ? path.join(process.cwd(), 'resources', 'iOS-NativeDemoApp-0.4.0.app')
  : path.join(process.cwd(), 'resources', 'Android-NativeDemoApp-0.4.0.apk');

const browserstackOptions = {
  userName: process.env.BROWSERSTACK_USERNAME,
  accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
  buildName: process.env.BROWSERSTACK_BUILD || 'native-demo-wdio',
  projectName: 'Native Demo App',
};

const localCapabilities = isIOS
  ? [
      {
        platformName: 'iOS',
        'appium:deviceName': process.env.IOS_DEVICE || 'iPhone 14',
        'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '16.0',
        'appium:automationName': 'XCUITest',
        'appium:app': process.env.IOS_APP || localApp,
        'appium:newCommandTimeout': 240,
      },
    ]
  : [
      {
        platformName: 'Android',
        'appium:deviceName': process.env.ANDROID_DEVICE || 'Android Emulator',
        'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION || '13.0',
        'appium:automationName': 'UiAutomator2',
        'appium:app': process.env.ANDROID_APP || localApp,
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 240,
      },
    ];

const browserstackCapabilities = isIOS
  ? [
      {
        platformName: 'iOS',
        'appium:deviceName': process.env.BS_IOS_DEVICE || 'iPhone 14',
        'appium:platformVersion': process.env.BS_IOS_PLATFORM_VERSION || '16',
        'appium:automationName': 'XCUITest',
        'appium:app': process.env.BS_IOS_APP_ID,
        'bstack:options': {
          projectName: browserstackOptions.projectName,
          buildName: browserstackOptions.buildName,
          sessionName: 'Native demo iOS',
          userName: browserstackOptions.userName,
          accessKey: browserstackOptions.accessKey,
        },
      },
    ]
  : [
      {
        platformName: 'Android',
        'appium:deviceName': process.env.BS_ANDROID_DEVICE || 'Google Pixel 7',
        'appium:platformVersion': process.env.BS_ANDROID_PLATFORM_VERSION || '13.0',
        'appium:automationName': 'UiAutomator2',
        'appium:app': process.env.BS_ANDROID_APP_ID,
        'bstack:options': {
          projectName: browserstackOptions.projectName,
          buildName: browserstackOptions.buildName,
          sessionName: 'Native demo Android',
          userName: browserstackOptions.userName,
          accessKey: browserstackOptions.accessKey,
        },
      },
    ];

exports.config = {
  runner: 'local',
  maxInstances: 1,
  specs: ['./test/specs/**/*.spec.js'],
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 20000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  framework: 'mocha',
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],
  services: isBrowserStack
    ? [
        [
          'browserstack',
          {
            browserstackLocal: false,
          },
        ],
      ]
    : [
        [
          'appium',
          {
            command: 'appium',
            args: {
              address: process.env.APPIUM_ADDRESS || '0.0.0.0',
              port: process.env.APPIUM_PORT || 4723,
            },
          },
        ],
      ],
  capabilities: isBrowserStack ? browserstackCapabilities : localCapabilities,
  mochaOpts: {
    ui: 'bdd',
    timeout: 120000,
  },
  before: () => {
    const chai = require('chai');
    global.expect = chai.expect;
  },
  afterTest: async (test, context, { error }) => {
    if (error) {
      await browser.takeScreenshot();
    }
  },
};
