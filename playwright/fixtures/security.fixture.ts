// Security test fixtures following project patterns
import { test as base, APIRequestContext, request } from '@playwright/test';
import { APIConstants } from '../constants/isCommandant.text';
import SecurityTestBase from '../pages/SecurityPages/securityTest.page';

type SecurityTestFixtures = {
    securityApiContext: APIRequestContext;
    securityTestBase: SecurityTestBase;
};

export const test = base.extend<SecurityTestFixtures>({
    securityApiContext: async ({}, use) => {
        // Create API context with security testing configuration
        const apiContext = await request.newContext({
            baseURL: APIConstants.BASE_URL,
            extraHTTPHeaders: {
                'Authorization': `Bearer ${APIConstants.AUTH_TOKEN}`,
                'Cookie': APIConstants.COOKIE,
                'User-Agent': 'Security-Test-Agent/1.0'
            },
            ignoreHTTPSErrors: true, // For security testing purposes
        });

        await use(apiContext);
        await apiContext.dispose();
    },

    securityTestBase: async ({ securityApiContext }, use) => {
        const securityTest = new SecurityTestBase(securityApiContext);
        await use(securityTest);
    },
});
