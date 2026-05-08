import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * Enterprise Playwright Configuration
 */
export default defineConfig({
    testDir: './src/test/specs',
    timeout: 1800000,
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: 0,
    workers: 1,
    reporter: [
        ['html'],
        ['list'],
        ['allure-playwright', { outputFolder: 'reports/allure-results' }]
    ],
    use: {
        baseURL: process.env.BASE_URL || 'http://localhost:3000',
        headless: false,
        trace: 'on-first-retry',
        screenshot: 'on',
        video: 'on',
        actionTimeout: 10000,
        viewport: null,
        launchOptions: {
            args: [
                '--start-maximized',
                '--use-fake-ui-for-media-stream',
                '--use-fake-device-for-media-stream'
            ]
        },
        permissions: ['geolocation', 'camera', 'microphone'],
        geolocation: { longitude: -122.4194, latitude: 37.7749 }
    },
    projects: [
        {
            name: 'chromium',
            use: { 
                viewport: null,
                launchOptions: {
                    args: [
                        '--start-maximized',
                        '--use-fake-ui-for-media-stream',
                        '--use-fake-device-for-media-stream'
                    ]
                }
            },
        }
    ],
});

