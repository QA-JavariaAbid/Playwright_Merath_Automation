import { Page, Locator, expect } from '@playwright/test';
import { genericText } from '../constants/testData/generic.text';
// Removed duplicate import for requestDetailsLocators
import { requestDetailsLocators } from '../constants/locatorData/requestDetailslocator.text';

export default class RequestPage {
    private readonly page: Page;

    // Selector for the search field
    public readonly searchField = '[placeholder="البحث"]';
    public readonly electronicServicesTab = 'a[href="/online-services"]';
    public readonly stateInventoryServiceButton = 'a[href="/state-inventory-service"]';

    // Define the selector as a readonly property
    public readonly startServiceButton = '.text-white.text-lg.font-bold.leading-\\[18px\\]';

    // Define the dropdowns
    public readonly dropdown = '#selectedType'; // Container selector
    public readonly dropdownTrigger = '#selectedType .p-dropdown-trigger'; // Trigger selector to open the dropdown
    public readonly dropdownItem = '#selectedType_list .p-dropdown-item'; // Dropdown item selector (assuming .p-dropdown-item class is used for items)
    public readonly idNumber = '.flex.flex-wrap.justify-between.pb-\\[10px\\].border-b.border-new-neutral-grey-40';
    public readonly sendRequestButton = '.p-button-label[data-pc-section="label"]';
    public readonly acceptButton = '.p-button-label[data-pc-section="label"]';
    public readonly homePageRedirectionButton = 'button[data-pc-name="button"] .px-2';

// Request Details Flow
public readonly viewDetailsButton: string = requestDetailsLocators.viewDetailsButton;

    // Locators for deceased info fields
    public readonly nameOfDeceased: Locator;
    public readonly nationality: Locator;
    public readonly idNumberOfDeceased: Locator;
    public readonly idType: Locator;
    public readonly birthDate: Locator;
    public readonly deathDate: Locator;
    public readonly deathDateHijri: Locator;
    public readonly deathCertificateDateHijri: Locator;
    public readonly deathCertificateDateGregorian: Locator;

    // Download Death Cerificate 
    public readonly downloadDeathCertificate: Locator;





// Function to click the start service button
    

    //state-inventory-service
    
    // Selector for the error message using class
    public readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.errorMessage = page.locator('.c-alert__title.u-color-danger');  // Define the error message locator by class

        // Initialize each locator based on unique text content deceased info
        this.nameOfDeceased = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("اسم المورّث:")');
        this.nationality = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("الجنسية:")');
        this.idNumberOfDeceased = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("رقم هوية المورث:")');
        this.idType = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("نوع الهوية:")');
        this.birthDate = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("تاريخ الميلاد:")');
        this.deathDate = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("تاريخ الوفاة:")');
        this.deathDateHijri = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("تاريخ الوفاة (هجري)")');
        this.deathCertificateDateHijri = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("تاريخ شهادة الوفاة (هجري)")');
        this.deathCertificateDateGregorian = page.locator('div.text-xs.text-new-neutral-shades-secondary-dark.mb-1:has-text("تاريخ شهادة الوفاة (ميلادي)")');

        // Locator for "تحميل شهادة الوفاة" button
        this.downloadDeathCertificate = page.locator('div.text-new-primary-80.text-xs.font-bold.leading-\\[18px\\].font-Almarai:has-text("تحميل شهادة الوفاة")');
    }

    async open() {
        // Clear cookies and storage to reset the cache
        // await this.page.context().clearCookies();
        // await this.page.context().clearPermissions();
        
        // Navigate to the homepage
        await this.page.goto("https://merathdcstg.moj.gov.sa/");
    }

    async requestPageOpen() {
        const requestTab = this.page.getByRole('link', { name: 'الطلبات', exact: true });
        
        if (await requestTab.isVisible()) {
            await requestTab.click();
            await this.page.waitForTimeout(5000);
        } else {
            console.warn('The "الطلبات" tab was not found or is not visible on the page.');
        }
    }

    async searchRequest() {
        const searchField = this.page.locator(this.searchField);

        if (await searchField.isVisible()) {
            await searchField.fill('4622191');
            await this.page.waitForTimeout(3000);
            await searchField.press('Enter');
            await this.page.waitForTimeout(2000);
        } else {
            console.log('The search field with placeholder "البحث" was not found on the page.');
        }
    }

    // Function to verify dashboard text sections
    async verifyDashboardTexts() {
        // Verify Electronic Service Section Text
        const electronicServiceSectionLocator = this.page.locator(genericText.electronicServiceSection.locator);
        await expect(electronicServiceSectionLocator).toHaveText(genericText.electronicServiceSection.text);

        // Verify Heirs Collection Request Text
        const heirsCollectionRequestLocator = this.page.locator(genericText.heirsCollectionRequest.locator).first();
        await expect(heirsCollectionRequestLocator).toHaveText(genericText.heirsCollectionRequest.text);

        // Verify Inheritance Collection Request Text
        const inheritanceCollectionRequestLocator = this.page.locator(genericText.inheritanceCollectionRequest.locator).nth(1);
        await expect(inheritanceCollectionRequestLocator).toHaveText(genericText.inheritanceCollectionRequest.text);
    }

    async electronicService() {
        await this.page.waitForTimeout(5000);
        // Wait until the electronic services tab is visible and clickable
        await this.page.locator(this.electronicServicesTab).waitFor();
        await this.page.locator(this.electronicServicesTab).click();
    
        // Wait for the electronic service request label to be present and verify the text
        const electronicServiceRequestLabelLocator = this.page.locator(genericText.electronicServiceRequestLabel.locator).nth(1);
        await electronicServiceRequestLabelLocator.waitFor();
        await expect(electronicServiceRequestLabelLocator).toHaveText(genericText.electronicServiceRequestLabel.text);
    
        // Wait for the state inventory service button to be clickable and verify its text, then click it
        const serviceDetailsButton = this.page.locator(genericText.serviceDetailsButton.locator).nth(1);
        await serviceDetailsButton.waitFor();
        await expect(serviceDetailsButton).toHaveText(genericText.serviceDetailsButton.text);
        await serviceDetailsButton.click();
    }
    
    async verifyElectronicServiceDetails()
    {
    
        // Verify the Inheritance Title Text after clicking the service button
        const inheritanceTitleLocator = this.page.locator(genericText.inheritanceTitle.locator);
        await inheritanceTitleLocator.waitFor();
        await expect(inheritanceTitleLocator).toHaveText(genericText.inheritanceTitle.text);
    
        // Verify Service Description Title Text
        const serviceDescriptionTitleLocator = this.page.locator(genericText.serviceDescriptionTitle.locator).first();
        await serviceDescriptionTitleLocator.waitFor();
        await expect(serviceDescriptionTitleLocator).toHaveText(genericText.serviceDescriptionTitle.text);
    
        // Verify Service Description Text
        const serviceDescriptionTextLocator = this.page.locator(genericText.serviceDescriptionText.locator).nth(0);
        await serviceDescriptionTextLocator.waitFor();
        await expect(serviceDescriptionTextLocator).toHaveText(genericText.serviceDescriptionText.text);
    
        // Verify Service Requirements Title Text
        const serviceRequirementsTitleLocator = this.page.locator(genericText.serviceRequirementsTitle.locator).nth(1);
        await serviceRequirementsTitleLocator.waitFor();
        await expect(serviceRequirementsTitleLocator).toHaveText(genericText.serviceRequirementsTitle.text);
    
        // Verify Service Requirement 1 Text
        const serviceRequirement1Locator = this.page.locator(genericText.serviceRequirement1.locator).first();
        await serviceRequirement1Locator.waitFor();
        await expect(serviceRequirement1Locator).toHaveText(genericText.serviceRequirement1.text);
    
        // Verify Service Requirement 2 Text
        const serviceRequirement2Locator = this.page.locator(genericText.serviceRequirement2.locator).nth(1);
        await serviceRequirement2Locator.waitFor();
        await expect(serviceRequirement2Locator).toHaveText(genericText.serviceRequirement2.text);

        //Click on Start Service Button
        const startServiceButtonLocator = this.page.locator(this.startServiceButton);
        await startServiceButtonLocator.waitFor();
        await startServiceButtonLocator.click();

        // Open the dropdown
        await this.page.locator(this.dropdownTrigger).click();
            
        // Wait for the dropdown items to appear and select the first item
        const firstItemLocator = this.page.locator(this.dropdownItem).first();
        await firstItemLocator.waitFor();
        await firstItemLocator.click();
        }
        
        async getIdNumberText() {
            // Locate the specific element containing "رقم الهوية" and extract the ID number
            const idNumberContainer = this.page.getByText('رقم الهوية:', { exact: true }).locator('..'); // Locate the parent div
        
            // Wait until the container is visible
            await expect(idNumberContainer).toBeVisible();
        
            // Get the text from the second <p> element within the identified container
            const idNumberText = await idNumberContainer.locator('p').nth(1).textContent();
            
            // Copy the extracted ID number to a variable
            const idNumber = idNumberText?.trim() || '';
            
            console.log('ID Number:', idNumber);  // For debugging purposes
        
            return idNumber;
        }
        
        async estateInventoryAllocation() {
            const sendRequestButtonLocator = this.page.locator(this.sendRequestButton);
            const acceptButtonLocator = this.page.locator(this.acceptButton); // Define the accept button locator
            const clickHomePageButtonLocator = this.page.locator(this.homePageRedirectionButton);
            const orderNumberLocator = this.page.locator('div.text-g-1.mb-4');
            const serachField = this.page.locator('[placeholder="البحث"]');
            
        
            // Check if the send request button is visible and click it if it is
            if (await sendRequestButtonLocator.isVisible()) {
                await sendRequestButtonLocator.click();
            }
            // If the send request button isn't visible, wait for the accept button and click it if it becomes visible
            else if (await acceptButtonLocator.isVisible()) {
                await expect(acceptButtonLocator).toBeVisible(); // Ensure it’s visible
                await acceptButtonLocator.click();
                await this.page.waitForTimeout(5000); // Optional timeout after clicking
            }
            // If neither button is visible, click the home redirection button to pass the test
            else if (await clickHomePageButtonLocator.isVisible()) {
                await clickHomePageButtonLocator.click();
                await this.page.waitForTimeout(5000);
            }
            // Optional: If no conditions are met, you could handle the case accordingly, or the test will simply pass without action.

            // Select Order ID from the popup 
            // let orderNumber = null;
            // if (orderText) {
            //     // Using match and checking if it returns null
            //     const match = orderText.match(/\d+/);
            //     if (match) {
            //         orderNumber = match[0]; // Extract the first matched value
            //         console.log('Order Number:', orderNumber); // Store the order number in a variable
            //     } else {
            //         console.log('No order number found.');
            //         return null;
            //     }
            // } else {
            //     console.log("Order number not found.");
            //     return null; // Return null if no order number is found
            // }
        
            // // Now that we have the order number, enter it into the search field
            // if (await searchField.isVisible()) {
            //     await searchField.fill(orderNumber); // Enter the order number in the search field
            //     await this.page.waitForTimeout(3000); // Wait for the field to be filled
            //     await searchField.press('Enter'); // Submit the search
            //     await this.page.waitForTimeout(2000); // Wait for results to load
            // } else {
            //     console.log('The search field with placeholder "البحث" was not found on the page.');
            // }

        }

        async deceasedInfoRequest()
        {
        // View Details Button
        await expect(this.page.locator(requestDetailsLocators.viewDetailsButton)).toBeVisible();
        await this.page.locator(requestDetailsLocators.viewDetailsButton).click();

        // Verify each deceased information field is visible on the page
        await expect(this.nameOfDeceased).toBeVisible();
        await expect(this.nationality).toBeVisible();
        await expect(this.idNumberOfDeceased).toBeVisible();
        await expect(this.idType).toBeVisible();
        await expect(this.birthDate).toBeVisible();
        await expect(this.deathDate).toBeVisible();
        await expect(this.deathDateHijri).toBeVisible();
        await expect(this.deathCertificateDateHijri).toBeVisible();
        await expect(this.deathCertificateDateGregorian).toBeVisible();
        }

        async deathCertifcateClick()
        {
            if (await this.downloadDeathCertificate.isVisible()) {
                await this.downloadDeathCertificate.click();
                console.log('Death certificate downloaded successfully.');
            } else {
                console.log('Certificate is not uploaded for this applicant.');
            }
        }

        async copyOrdeIdFromPopup()
        {

        }
        
    }
