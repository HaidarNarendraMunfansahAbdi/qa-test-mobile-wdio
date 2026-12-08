import path from 'path';

export const config = {
    runner: 'local',
    port: 4723,
    specs: ['./features/**/*.feature'],
    maxInstances: 1,
    capabilities: [
        {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:deviceName': 'Android Device',
            'appium:app': path.join(
                process.cwd(),
                'apps',
                'Android.SauceLabs.Mobile.Sample.app.2.7.1.apk'
            ),
            'appium:appPackage': 'com.swaglabsmobileapp',
            'appium:appActivity': 'com.swaglabsmobileapp.SplashActivity',
            'appium:appWaitActivity': '*',
            'appium:autoGrantPermissions': true,
            'appium:noReset': false,
        },
    ],
    logLevel: 'warn',
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: ['appium'],
    framework: 'cucumber',
    reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: 'allure-results',
                disableWebdriverStepsReporting: true,
                disableWebdriverScreenshotsReporting: false,
                useCucumberStepReporter: true,
            },
        ],
    ],
    cucumberOpts: {
        require: ['./src/steps/**/*.ts'],
        backtrace: false,
        dryRun: false,
        failFast: false,
        snippets: true,
        source: true,
        strict: false,
        timeout: 60000,
        ignoreUndefinedDefinitions: false,
    },
    afterStep: async function (
        _step: unknown,
        _scenario: unknown,
        { error }: { error?: unknown }
    ) {
        if (error) {
            await browser.takeScreenshot();
        }
    },
};