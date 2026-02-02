import { Page, Locator, expect } from '@playwright/test';
import { genericText } from '../../constants/testData/generic.text';

export default class InforMessage {
    private readonly page: Page;
    private readonly errorMessage: Locator;
    public readonly electronicServicesTab = 'a[href="/online-services"]';
    private readonly startServiceButton: Locator;
    private readonly approvalButtonLabel: Locator;
    private readonly noteLabel: Locator;
    private readonly applicantConditionText: Locator;
    private readonly dropdown: Locator;
    private readonly firstDropdownOption: Locator;
    private readonly mobileNumberInput: Locator;
    private readonly saveAndContinueButton: Locator;
    private readonly noteText: Locator;
    private readonly returnInstructionText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.errorMessage = page.locator('.c-alert__title.u-color-danger');
        this.startServiceButton = page.locator('div.text-white.text-lg.font-bold.leading-\\[18px\\]', { hasText: 'بدء الخدمة' });
        
        // Use text locator for exact match
        this.approvalButtonLabel = page.locator('.p-button-label[data-pc-section="label"]').nth(1);
        
        this.noteLabel = page.locator(genericText.noteLabel.locator);
        this.applicantConditionText = page.locator(genericText.applicantConditionText.locator);

        // Select dropdown of applicant
        this.dropdown = page.locator('span.p-dropdown-label.p-inputtext.p-placeholder[role="combobox"]');
        
        // Define locator for the first option in the dropdown
        this.firstDropdownOption = page.locator('ul[role="listbox"] li').first(); // Adjust selector if needed

        // Mobile Number Locator
        this.mobileNumberInput = page.locator(genericText.mobileNumberInput.locator);

        // Save & Continue Button
        this.saveAndContinueButton = page.locator(genericText.saveAndContinueButton.locator, { hasText: genericText.saveAndContinueButton.text });

        // Review Applicant Info Messages
        this.noteText = page.locator(genericText.noteText.locator);
        this.returnInstructionText = page.locator(genericText.returnInstructionText.locator);
    }
    


    async inheritanceCertificate() {
        await this.page.waitForTimeout(3000);
        // Wait until the electronic services tab is visible and clickable
        await this.page.locator(this.electronicServicesTab).waitFor();
        await this.page.locator(this.electronicServicesTab).click();
    
        // Wait for the electronic service request label to be present and verify the text
        const electronicServiceRequestLabelLocator = this.page.locator(genericText.inheritanceCertificateRequestLabel.locator).nth(0);
        await electronicServiceRequestLabelLocator.waitFor();
        await expect(electronicServiceRequestLabelLocator).toHaveText(genericText.inheritanceCertificateRequestLabel.text);
    
        // Wait for the service details button to be clickable and verify its text, then click it
        const serviceDetailsButton = this.page.locator(genericText.serviceDetailsButton.locator).nth(0);
        await serviceDetailsButton.waitFor();
        await expect(serviceDetailsButton).toHaveText(genericText.serviceDetailsButton.text);
        await serviceDetailsButton.click();

        // Click on Start Service Button
        await this.startServiceButton.waitFor();
        await expect(this.startServiceButton).toHaveText('بدء الخدمة');
        await this.startServiceButton.click();

        // Click on approval button with exact text
        await this.approvalButtonLabel.waitFor();
        await expect(this.approvalButtonLabel).toHaveText('موافق');
        await this.approvalButtonLabel.click();

        // Verify Note Label Text
        await this.noteLabel.waitFor();
        await expect(this.noteLabel).toHaveText(genericText.noteLabel.text);

        // Verify Applicant Condition Text
        await this.applicantConditionText.waitFor();
        await expect(this.applicantConditionText).toHaveText(genericText.applicantConditionText.text);
    }

    async applicantData(mobileNumber: string)
    {
        // Click on dropdown & select applicant
        await this.dropdown.click();
        await this.firstDropdownOption.waitFor();
        await this.firstDropdownOption.click();

        // Click & enter mobile number
        await this.mobileNumberInput.waitFor();
        await this.mobileNumberInput.fill(mobileNumber);

        // Click on Save & Continue Button
        await this.saveAndContinueButton.waitFor();
        await this.saveAndContinueButton.click();

    }

    async reviewApplicantData() {
        // Wait for and verify the note text
        await this.noteText.waitFor();
        await expect(this.noteText).toHaveText(genericText.noteText.text);

        // Wait for and verify the return instruction text
        await this.returnInstructionText.waitFor();
        await expect(this.returnInstructionText).toHaveText(genericText.returnInstructionText.text);
        
         // Click on Save & Continue Button
        await this.saveAndContinueButton.waitFor();
        await this.saveAndContinueButton.click();

    }
}
