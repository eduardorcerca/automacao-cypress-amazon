const { defineConfig } = require("cypress");
const createBundler = require(
    "@bahmutov/cypress-esbuild-preprocessor"
);
const {
    addCucumberPreprocessorPlugin
} = require(
    "@badeball/cypress-cucumber-preprocessor"
);
const {
    createEsbuildPlugin
} = require(
    "@badeball/cypress-cucumber-preprocessor/esbuild"
);

module.exports = defineConfig({
    e2e: {
        baseUrl: "https://www.amazon.com.br",
        specPattern: "cypress/e2e/features/**/*.feature",
        supportFile: "cypress/support/e2e.js",

        async setupNodeEvents(on, config) {
            await addCucumberPreprocessorPlugin(
                on,
                config
            );

            on(
                "file:preprocessor",
                createBundler({
                    plugins: [
                        createEsbuildPlugin(config)
                    ]
                })
            );

            on(
                "before:browser:launch",
                (browser, launchOptions) => {
                    if (browser.family === "chromium") {
                        launchOptions.args.push(
                            "--disable-background-networking",
                            "--disable-background-timer-throttling",
                            "--disable-renderer-backgrounding"
                        );
                    }

                    return launchOptions;
                }
            );

            return config;
        }
    },

    viewportWidth: 1920,
    viewportHeight: 1080,

    defaultCommandTimeout: 20000,
    pageLoadTimeout: 120000,
    requestTimeout: 30000,
    responseTimeout: 30000,

    video: true,
    screenshotOnRunFailure: true,

    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",
    downloadsFolder: "cypress/downloads",

    chromeWebSecurity: true
});