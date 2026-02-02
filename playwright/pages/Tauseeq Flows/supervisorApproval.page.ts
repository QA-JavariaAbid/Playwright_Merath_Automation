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
        return this.page.locator(TauseeqLocators.cancelRequestContinue);
    }

    get requestDetails(): Locator {
        return this.page.locator(TauseeqLocators.requestDetails);
    }

    get requestCancelText(): Locator {
        return this.page.locator(TauseeqLocators.deceasedInput);
    }

    get selectCancelType(): Locator {
        return this.page.locator(TauseeqLocators.deceasedCancelType);
    }

    get requestCancelTextFirst(): Locator {
        return this.page.locator(TauseeqLocators.applicantInput);
    }

    get selectCancelTypeFirst(): Locator {
        return this.page.locator(TauseeqLocators.applicantCancelType);
    }

    get requestCancelTextSecond(): Locator {
        return this.page.locator(TauseeqLocators.heirsInput);
    }

    get selectCancelTypeSecond(): Locator {
        return this.page.locator(TauseeqLocators.heirsCancelType);
    }

    get requestCancelTextThird(): Locator {
        return this.page.locator(TauseeqLocators.witnessesInput);
    }

    get selectCancelTypeThird(): Locator {
        return this.page.locator(TauseeqLocators.witnessCancelType);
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

    async openRequestDetails(): Promise<void> {
        await this.cancelRequestContinue.click();
        await this.requestDetails.waitFor({ state: 'visible' });
        await this.page.waitForTimeout(3000); 
    }

    async chooseCancelType(): Promise<void> {
        // await this.requestCancelText.click();
        // await this.selectCancelType.click();
        // await this.page.waitForTimeout(3000); 
        // console.log('First Done');
        // await this.selectCancelTypeFirst.click();
        // await this.requestCancelTextFirst.click();
        // console.log('Second Done');
        // await this.page.waitForTimeout(3000); 
        // await this.selectCancelTypeSecond.click();
        // await this.requestCancelTextSecond.click();
        // console.log('Third Done');
        // await this.page.waitForTimeout(1000); 
        // await this.selectCancelTypeThird.click();
        // await this.selectCancelTypeThird.click();
        // await this.page.waitForTimeout(1000);
        // console.log('All Done');

        await this.cancelRequestButton.click();
        await this.page.waitForTimeout(1000);

        await this.selectRejectionType.click(); 
        await this.page.waitForTimeout(1000);

        await this.saveCancelRequestButton.click();
        await this.page.waitForTimeout(1000);

        
    }
}
