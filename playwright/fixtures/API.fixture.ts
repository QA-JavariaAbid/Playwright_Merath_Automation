// fixtures.ts
import { test as base, APIRequestContext, request } from '@playwright/test';
import { APIConstants } from '../constants/isCommandant.text';
import { TokenHelper } from '../constants/TokenHelper.text';

type APITestFixtures = {
    apiContext: APIRequestContext;
};

export const test = base.extend<APITestFixtures>({
    apiContext: async ({}, use) => {
        // Initial API context
        const initialContext = await request.newContext({
            baseURL: APIConstants.BASE_URL,
            extraHTTPHeaders: {
                'Cookie': APIConstants.COOKIE,
            },
        });

        const tokenHelper = new TokenHelper(initialContext);
        const bearerToken = await tokenHelper.getBearerToken();

        await initialContext.dispose();

        // Final API context with the Bearer tokennp
        const apiContext = await request.newContext({
            baseURL: APIConstants.BASE_URL,
            extraHTTPHeaders: {
                'Authorization': `Bearer ${bearerToken}`,
                'Cookie': APIConstants.COOKIE,
            },
        });

        await use(apiContext);
        await apiContext.dispose();
    },
});

export { expect } from '@playwright/test';
