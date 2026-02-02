import { Page, Locator } from '@playwright/test';
import TauseeqLocators from '../../constants/locatorData/TauseeqLoactor.text';

export default class CancelRequestPage {
    private readonly page: Page;
    private readonly baseUrl = process.env.TAUSEEQ_BASE_URL ?? 'http://10.162.1.158';

    constructor(page: Page) {
        this.page = page;
    }

    async open(requestId = '4372806'): Promise<void> {
        await this.page.goto(`${this.baseUrl}/app/social-cases/requests/heirs/${requestId}`);
    }

    async login(username: string, password: string): Promise<void> {
        await this.page.fill(TauseeqLocators.usernameField, username);
        await this.page.fill(TauseeqLocators.passwordField, password);
        await Promise.all([
            this.page.waitForLoadState('networkidle'),
            this.page.click(TauseeqLocators.loginButton),
        ]);
    }

    async searchRequest(requestNo: string): Promise<void> {
        await this.selectRequestType.click();
        await this.selectAllOption.click();
        await this.requestNumberField.fill(requestNo);
        await Promise.all([
            this.page.waitForLoadState('networkidle'),
            this.searchRequestButton.click(),
        ]);
        await this.cancelRequestContinue.waitFor({ state: 'visible' });
    }

    get requestNumberField(): Locator {
        return this.page.locator(TauseeqLocators.cancelRequestLocator);
    }

    get selectRequestType(): Locator {
        // The request type field renders both a visible text input and a hidden
        // input with the same name. Target the visible one explicitly.
        return this.page.locator(TauseeqLocators.selectRequestType).first();
    }

    get selectAllOption(): Locator {
        return this.page.locator(TauseeqLocators.selectAllOption);
    }

    get searchRequestButton(): Locator {
        return this.page.locator(TauseeqLocators.searchRequestButton);
    }

    get dashboardText(): Locator {
        return this.page.locator(TauseeqLocators.dashboardTextTauseeq);
    }

    get cancelRequestContinue(): Locator {
        // Multiple "عرض الطلب" buttons may be present; target the first match
        // to satisfy Playwright's strict mode expectations.
        return this.page.locator(TauseeqLocators.cancelRequestContinue).first();
    }

    get requestDetails(): Locator {
        return this.page.locator(TauseeqLocators.requestDetails);
    }

    get cancelRequestButton(): Locator {
        return this.page.locator(TauseeqLocators.cancelRequestButton);
    }

    get selectRejectionType(): Locator {
        return this.page.locator(TauseeqLocators.selectRejectionType).nth(0);
    }

    get saveCancelRequestButton(): Locator {
        return this.page.locator(TauseeqLocators.saveCancelRequestButton);
    }

    get yesProceed(): Locator {
        return this.page.locator(TauseeqLocators.yesProceed);
    }

    async openRequestDetails(): Promise<void> {
        await this.cancelRequestContinue.click();
        await this.requestDetails.waitFor({ state: 'visible' });
        await this.page.waitForTimeout(3000); 
    }

    async cancelRequest(): Promise<void> {
        
        await this.cancelRequestButton.click();
        await this.page.waitForTimeout(1000);

        await this.selectRejectionType.click(); 
        await this.page.waitForTimeout(1000);

        await this.saveCancelRequestButton.click();
        await this.page.waitForTimeout(1000);

        await this.yesProceed.click();  
        await this.page.waitForTimeout(1000);
  
    }
}
