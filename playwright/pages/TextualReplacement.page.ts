import { Page, expect } from '@playwright/test';

export default class TextualReplacement {
    private readonly page: Page;

    // Corrected locator with escaped square brackets
    public readonly rightsReservedText: string = 'div.text-\\[12px\\].text-new-neutral-shades-secondary-light:has-text("جميع الحقوق محفوظة لمنصة التركات © 2024")';

    constructor(page: Page) {
        this.page = page;
    }

    // Method to open the homepage with a fresh session
    async open() {
        // Clear cookies and storage to reset the cache if needed
        await this.page.context().clearCookies();
        await this.page.context().clearPermissions();
        
        // Navigate to the homepage
        await this.page.goto("https://merathdcstg.moj.gov.sa/");
    }

    // Method to verify text replacement on the login screen
    async loginTextVerification() {
        // Expect the rights reserved text to be visible
        await expect(this.page.locator(this.rightsReservedText)).toBeVisible();
    }
}
