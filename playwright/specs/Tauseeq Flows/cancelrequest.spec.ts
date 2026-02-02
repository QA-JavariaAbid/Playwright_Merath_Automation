import { test, expect, BrowserContext, Page } from '@playwright/test';
import CancelRequestPage from '../../pages/Tauseeq Flows/cancelrequest.page';
import { credentials } from '../../constants/credentails';

test.describe.serial('Tauseeq cancel request flow', () => {
    let context: BrowserContext;
    let page: Page;
    let cancelRequestPage: CancelRequestPage;

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext();
        page = await context.newPage();
        cancelRequestPage = new CancelRequestPage(page);

        await cancelRequestPage.open();
        await cancelRequestPage.login(
            credentials.sc_supervisor1.username,
            credentials.sc_supervisor1.password,
        );
        await expect(cancelRequestPage.dashboardText).toBeVisible();
    });

    test.afterAll(async () => {
        await context?.close();
    });

    test('searches for a request by number', async () => {
        await cancelRequestPage.searchRequest(credentials.CancelRequest.cancelRequestNo);
        await expect(cancelRequestPage.requestNumberField).toHaveValue(
            credentials.CancelRequest.cancelRequestNo,
        );
    });

    test('shows request type and actions', async () => {
        await expect(cancelRequestPage.selectRequestType).toBeVisible();
        await expect(cancelRequestPage.searchRequestButton).toBeVisible();
        await expect(cancelRequestPage.searchRequestButton).toBeEnabled();
        await expect(cancelRequestPage.cancelRequestContinue).toBeVisible();
        await expect(cancelRequestPage.cancelRequestContinue).toBeEnabled();
    });

    test('opens request details', async () => {
        await cancelRequestPage.openRequestDetails();
        await expect(cancelRequestPage.requestDetails).toBeVisible();
    });

    test('cancels the request', async () => {
        await cancelRequestPage.cancelRequest();
        await expect(cancelRequestPage.cancelRequestButton).not.toBeVisible();
    });
});


