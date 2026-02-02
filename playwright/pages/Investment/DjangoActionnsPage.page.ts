import { Page, expect, Locator, request } from '@playwright/test';
import { readJson as Read, updateJson as update, generateRandomAccNum as AccNum, generateRandomIBAN as IBAN, credentials } from '../../constants/credentails';
import { DJangoLoginLocators } from '../../constants/locatorData/DJangoLocators/DJangoLoginLocator.text';
import { DepositInquiryLocators } from '../../constants/locatorData/DJangoLocators/DepositInquiryLocator';
import { InvestmentInquiryquiryLocators } from '../../constants/locatorData/DJangoLocators/InvestmentInquiryquiryLocator.text';
import { CommandmentsInquiryLocators } from '../../constants/locatorData/DJangoLocators/commandmentsinquirylocators.text';
import { CommercialRecordInquiryLocators } from '../../constants/locatorData/DJangoLocators/CommercialRecordInquiryLocator.text';

interface Heirs {
    id: string;
}

export class DjangoPage {
    private readonly page: Page;

    // Open Deposits
    public readonly openDeposit: Locator;
    public readonly nafithNum: Locator;
    public readonly depositState: Locator;
    public readonly saveInquiryData: Locator;
    public readonly calendarDate: Locator;
    public readonly calendarTime: Locator;
    public readonly todayDate: Locator;
    public readonly todayTime: Locator;

    // Open Debts
    public readonly openDebts: Locator;
    public readonly nafithNumDebts: Locator;
    public readonly debtState: Locator;
    public readonly saveInquiryDataDebts: Locator;

    // Open DeedRegistry
    public readonly openDeedRegistry: Locator;
    public readonly nafithNumDeedRegistry: Locator;
    public readonly deedRegistryState: Locator;
    public readonly saveInquiryDataDeedRegistry: Locator;

    // Open Deeds
    public readonly openDeeds: Locator;
    public readonly nafithNumDeeds: Locator;
    public readonly deedsState: Locator;
    public readonly saveInquiryDataDeeds: Locator;

    // Open Banks 
    public readonly openBank: Locator;
    public readonly nafithNumBank: Locator;
    public readonly msgUID: Locator;
    public readonly BankState: Locator;
    public readonly saveInquiryDataBank: Locator;

    // Open Investmnents
    public readonly openInvestmnent: Locator;
    public readonly nafithNumInvestment: Locator;
    public readonly msgUIDInvestment: Locator;
    public readonly InvestmentState: Locator;
    public readonly saveInquiryDataInvestment: Locator;

    // Open Commandments
    public readonly openCommandments: Locator;
    public readonly nafithNumCommandments: Locator;
    public readonly msgUIDommandments: Locator;
    public readonly commandmentsState: Locator;
    public readonly saveInquiryCommandments: Locator;

    // Open Commercial Records
    public readonly openCommercialRecords: Locator;
    public readonly nafithNumCommericalRecords: Locator;
    public readonly msgUIDCommercialrecords: Locator;
    public readonly commercialRecordsState: Locator;
    public readonly saveInquiryCommercialRecord: Locator;

    // Open Inheritance Record
    public readonly openInheritanceRecord: Locator;

    // Open Heir Inquiry Record
    public readonly heirInquiryId: Locator;
    public readonly nafithNumberHeir: Locator;

    // Open Distribution Inquiry
    public readonly openDistributionInquiryRecords: Locator;
    public readonly nafithNumDistributionInquiry: Locator;

    constructor(page: Page) {
        this.page = page;
        //-----Inheritances-----//
        this.openInheritanceRecord = page.locator(`//a[normalize-space()='${credentials.InheritanceDetails.inheritanceId}']`);

        //-----Deposits-----//
        // Open Deposit Inquiry
        this.openDeposit = page.locator(DepositInquiryLocators.openDeposit);
        // Nafith Number
        this.nafithNum = page.locator(DepositInquiryLocators.nafithNum);
        // Change State as Completed
        this.depositState = page.locator(DepositInquiryLocators.depositState);
        // Save Inquiry Data
        this.saveInquiryData = page.locator(DepositInquiryLocators.saveInquiryData);
        // Calendar Date
        this.calendarDate = page.locator(DepositInquiryLocators.calendarDate);
        // Calendar Time
        this.calendarTime = page.locator(DepositInquiryLocators.calendarTime);
        // Today Date
        this.todayDate = page.locator(DepositInquiryLocators.todayDate);
        // Today Time
        this.todayTime = page.locator(DepositInquiryLocators.todayTime);

        //------Debts------//
        this.openDebts = page.locator('tr:has(td.field-category:has-text("Debts")) th.field-id a');
        // Nafith Number
        this.nafithNumDebts = page.locator('input[name="nafith_number"]');
        // Change State as Completed
        this.debtState = page.locator('span[class*="select2-selection__rendered"]:has-text("requested")');
        // Save Inquiry Data
        this.saveInquiryDataDebts = page.locator('input[type="submit"][value="Save"]');

        //------Deed Registry------//
        this.openDeedRegistry = page.locator('tr:has(td.field-category:has-text("deed_registry")) th.field-id a');
        // Nafith Number
        this.nafithNumDeedRegistry = page.locator('input[name="nafith_number"]');
        // Change State as Completed
        this.deedRegistryState = page.locator('span[class*="select2-selection__rendered"]:has-text("requested")');
        // Save Inquiry Data
        this.saveInquiryDataDeedRegistry = page.locator('input[type="submit"][value="Save"]');

        //------Deeds------//
        this.openDeeds = page.locator('tr:has(td.field-category:has-text("deeds")) th.field-id a');
        // Nafith Number
        this.nafithNumDeeds = page.locator('input[name="nafith_number"]');
        // Change State as Completed
        this.deedsState = page.locator('span[class*="select2-selection__rendered"]:has-text("requested")');
        // Save Inquiry Data
        this.saveInquiryDataDeeds = page.locator('input[type="submit"][value="Save"]');

        //------Banks------//
        this.openBank = page.locator('tr:has(td.field-category:has-text("Bank")) th.field-id a');
        // Nafith Number 
        this.nafithNumBank = page.locator('input[name="nafith_number"]');
        // Message UID
        this.msgUID = page.locator('input[name="msg_uid"]');
        // Change State as Completed 
        this.BankState = page.locator('span[class*="select2-selection__rendered"]:has-text("requested")');
        // Save Inquiry Data
        this.saveInquiryDataBank = page.locator('input[type="submit"][value="Save"]');

        //------Investmnets------//
        this.openInvestmnent = page.locator(InvestmentInquiryquiryLocators.openInvestmnent);
        // Nafith Number
        this.nafithNumInvestment = page.locator(InvestmentInquiryquiryLocators.nafithNumInvestment);
        // Message UID
        this.msgUIDInvestment = page.locator(InvestmentInquiryquiryLocators.msgUIDInvestment);
        // Change State as Completed
        this.InvestmentState = page.locator(InvestmentInquiryquiryLocators.InvestmentState);
        // Save Inquiry Data
        this.saveInquiryDataInvestment = page.locator(InvestmentInquiryquiryLocators.saveInquiryDataInvestment);

        // ------ Commandments -------//
        this.openCommandments = page.locator(CommandmentsInquiryLocators.openCommandments);
        this.nafithNumCommandments = page.locator(CommandmentsInquiryLocators.nafithNumCommandments);
        this.msgUIDommandments = page.locator(CommandmentsInquiryLocators.msgUIDommandments);
        // Change State as Completed
        this.commandmentsState = page.locator(CommandmentsInquiryLocators.commandmentsState);
        // Save Inquiry Data
        this.saveInquiryCommandments = page.locator(CommandmentsInquiryLocators.saveInquiryCommandments);

        // ------ Commercial Records -------//
        this.openCommercialRecords = page.locator(CommercialRecordInquiryLocators.openCommercialRecords);
        this.nafithNumCommericalRecords = page.locator(CommercialRecordInquiryLocators.nafithNumCommericalRecords);
        this.msgUIDCommercialrecords = page.locator(CommercialRecordInquiryLocators.msgUIDCommercialrecords);
        // Change State as Completed
        this.commercialRecordsState = page.locator(CommercialRecordInquiryLocators.commercialRecordsState);
        // Save Inquiry Data
        this.saveInquiryCommercialRecord = page.locator(CommercialRecordInquiryLocators.saveInquiryCommercialRecord);

        //------ Heir Inquiry Object ------//
        this.heirInquiryId = page.locator("//th[@class='field-heir_id']/a");
        this.nafithNumberHeir = page.locator("//input[@id='id_srn']");

        // Distribution inquiry
        this.openDistributionInquiryRecords = page.locator("//tbody/tr/th/a");
        this.nafithNumDistributionInquiry = page.locator("//input[@id='id_srn']");
    }

    async openDjango(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/login/?next=/admin/");
    }


    async djangoLogin(page: Page): Promise<void> {

        // Viewport is automatically maximized via global configuration

        const adminCredentials = credentials.DJango;

        // Fill in the username and password fields using global locators
        await page.fill(DJangoLoginLocators.username, adminCredentials.username);
        await page.fill(DJangoLoginLocators.password, adminCredentials.password);

        // Click the login button
        await page.click(DJangoLoginLocators.clickLogin);

        // Wait for the page to fully load
        // await page.waitForTimeout(1500);
        await page.waitForLoadState('load');
    }

    // Django: Open Estate List Page
    async openEstateList(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/estates_list/estateslist/");
    }

    // Django: Open Inheritance Page
    async openInheritances(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/inheritance/inheritance/");
        console.log('Navigated to Inheritances page.');
    }
    // Search Inheritances for the specific inheritance ID
    async searchInheritanceForInheritances(page: Page): Promise<void> {
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/inheritance/inheritance/?id=${inheritanceId}`;
        await page.goto(url);
        console.log(`Navigated to Inheritances page with ID: ${inheritanceId}`);
        await page.waitForLoadState('networkidle');
    }
    // Update Auditor ID
    async updateAuditorId(page: Page): Promise<void> {
        // Ensure the "openInheritanceRecord" button is visible and click it
        await expect(this.openInheritanceRecord).toBeVisible();
        await this.openInheritanceRecord.click();
        console.log('Clicked on the openInheritanceRecord button.');

        // Ensure the auditor ID input field is visible
        const auditorIdInput = await this.page.locator("//input[@id='id_auditor_id']");
        await expect(auditorIdInput).toBeVisible();
        await auditorIdInput.click();
        console.log('Clicked on the Auditor ID input field.');

        // Fill the auditor ID input field
        await auditorIdInput.fill("485c5d5b-e747-0e01-7234-3a1836309323");
        console.log('Filled auditor ID with: "485c5d5b-e747-0e01-7234-3a1836309323"');

        // Log the filled value to verify
        const filledValue = await auditorIdInput.inputValue();
        console.log(`Auditor ID input value: ${filledValue}`);

        // Save the Inheritance Data
        await expect(this.saveInquiryData).toBeVisible();
        await this.saveInquiryData.click();
        await this.page.waitForTimeout(5000);
    }

    // Django: Search Inheritance for Estate List
    async searchInheritanceForEstateList(page: Page): Promise<void> {
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/estates_list/estateslist/?inheritance__id__exact=${inheritanceId}`;
        await page.goto(url);
        await page.waitForLoadState('networkidle');
    }
    // Copy the estated list ID
    async extractEstateListID(page: Page): Promise<void> {
        // Locate the unique ID in the table
        const estateListIdLocator = page.locator('td.field-id');
        const estateListId = await estateListIdLocator.textContent();
        if (!estateListId) {
            throw new Error('Failed to retrieve the unique ID from the page.');
        }

        // Trim and log the unique ID
        const trimmedEstateListId = estateListId.trim();
        console.log(`Retrieved unique ID: ${trimmedEstateListId}`);

        // Store the unique ID in the credentials file
        credentials.EstateListIDs = { estateListId: trimmedEstateListId };
        // Stored in Data JSON
        update("EstateListIDs", { estateListId: trimmedEstateListId });

        console.log('Unique ID stored in credentials file.');

        // Optionally copy the unique ID to clipboard (if necessary in your workflow)
        await page.evaluate((id) => navigator.clipboard.writeText(id), trimmedEstateListId);
        console.log('Unique ID copied to clipboard.');
    }

    // Django: Open HeirsList Page
    async openHeirsList(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/heirs_list/heirslist/");
        console.log('Navigated to Heirs List page.');
    }
    // Search Heirs List for the specific inheritance ID
    async searchHeirsListForInheritances(page: Page): Promise<void> {
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/heirs_list/heirslist/?inheritance=${inheritanceId}`;
        await page.goto(url);
        console.log(`Navigated to Heirs List page with ID: ${inheritanceId}`);
        // await page.waitForLoadState('networkidle');
    }

    // Copy the Heirs list ID
    async extractHeirsListID(page: Page): Promise<void> {
        // Locate the unique ID in the table
        const heirListIdLocator = page.locator('td.field-id');
        const heirListId = await heirListIdLocator.textContent();
        if (!heirListId) {
            throw new Error('Failed to retrieve the unique ID from the page.');
        }

        // Trim and log the unique ID
        const trimmedHeirListId = heirListId.trim();
        console.log(`Retrieved unique ID: ${trimmedHeirListId}`);

        // Store the unique ID in the credentials file
        credentials.HeirList = { heirID: trimmedHeirListId };
        // Stored in Data JSON
        update("HeirList", { heirID: trimmedHeirListId });

        console.log('Unique ID stored in credentials file.');

        // Optionally copy the unique ID to clipboard (if necessary in your workflow)
        await page.evaluate((id) => navigator.clipboard.writeText(id), trimmedHeirListId);
        console.log('Unique ID copied to clipboard.');
    }
    // Django: Open Heirs Page
    async openHeirs(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/heirs_list/heir/");
        console.log('Navigated to Heirs page.');
    }
    // Search Heirs for the specific Heirs List ID
    async searchHeirsForHeirsList(page: Page): Promise<void> {
        const heirsListId = credentials.HeirList.heirID;
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/heirs_list/heir/?heirs_list=${heirsListId}`;
        await page.goto(url);
        console.log(`Navigated to Heirs page with ID: ${heirsListId}`);
        await page.waitForLoadState('networkidle');
    }
    // Copy the Heirs ID
    async extractHeirsID(page: Page): Promise<Heirs[]> {
        const heirs: Heirs[] = [];

        // Locate the unique ID in the table
        const heirIdLocator = await this.page.locator('th.field-id');
        // await expect(heirIdLocator).toBeVisible();
        // const heirId = await heirIdLocator.textContent();
        const heirCount = await heirIdLocator.count();
        console.log(`Number of heirs found: ${heirCount}`);

        await page.waitForTimeout(1500);
        if (heirCount === 0) {
            console.log('No Heirs found.');
            return []
        }

        for (let i = 0; i < heirCount; i++) {
            // Get the heir ID for each heir
            const heirIdText = await this.page.locator('th.field-id').nth(i).textContent();
            if (heirIdText) {
                heirs.push({ id: heirIdText.trim() });
                console.log(`Heir ${i + 1} ID: ${heirIdText.trim()}`);
            } else {
                console.warn(`Heir ${i + 1} ID not found.`);
            }
        }
        return heirs;
    }

    // Django: Open Heir Inquiries Page
    async openHeirInquiries(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/heirs_list/heirinquiry/");
        console.log('Navigated to Heirs Inquiries page.');
    }

    // Search Heir Inquiries for the specific Heir ID
    async searchHeirInquiriesForHeir(page: Page, heirId: String): Promise<void> {
        // const heirId = credentials.Heirs.heirID;
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/heirs_list/heirinquiry/?heir_id=${heirId}&category_id=6`;
        await page.goto(url);
        console.log(`Navigated to Heir Inquiries page with ID: ${heirId}`);
        await page.waitForLoadState('networkidle');
    }
    async openHeirInquiryObject(page: Page): Promise<void> {
        await expect(this.heirInquiryId).toBeVisible();
        await this.heirInquiryId.click();
        console.log('Clicked on the Heir Inquiry ID button.');

        // Copy the Nafith Number of Heir
        await expect(this.nafithNumberHeir).toBeVisible();
        console.log('SRN input field is visible.');

        // Retrieve the value of the SRN input field
        const srnValue = await this.nafithNumberHeir.inputValue();
        console.log(`Retrieved SRN value: ${srnValue}`);

        // Store the value in the credentials as Nafith Number of Heir
        credentials.NafithDetailsInvestmenet = { nafithNumInvestment: srnValue };
        // Store the Nafith Number of Heir in Data JSON
        update("NafithDetailsInvestmenet", { nafithNumInvestment: srnValue });
        console.log('SRN value stored in credentials as nafithNumInvestment.');

        // Save the Heir Inquiry Data
        await expect(this.saveInquiryData).toBeVisible();
        await this.saveInquiryData.click();
        await this.page.waitForTimeout(2000);
    }

    // Open Inquiries Page
    async openInquiry(page: Page): Promise<void> {
        const estateListId = credentials.EstateListIDs.estateListId;
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/estates_list/inquiry/?estates_list__id__exact=${estateListId}`;
        await page.goto(url);

        await page.waitForLoadState('networkidle');
        console.log(`Navigated to Inquiries page for Estate List ID: ${estateListId}`);
    }

    /// ----- Deposits -----///
    async openDepositInquiry(): Promise<void> {
        // Ensure the "openDeposit" button is visible and click it
        await expect(this.openDeposit).toBeVisible();
        await this.openDeposit.click();
        console.log('Clicked on the openDeposit button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNum).toBeVisible();
        await this.nafithNum.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Fill the Nafith number input field with the generated value
        await this.nafithNum.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Change State to Completed
        await expect(this.depositState).toBeVisible();
        await this.depositState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Select Today's Date and Time for Completed At
        await expect(this.calendarDate).toBeVisible();
        await this.calendarDate.click();
        await expect(this.todayDate).toBeVisible();
        await this.todayDate.click();
        await expect(this.calendarTime).toBeVisible();
        await this.calendarTime.click();
        await expect(this.todayTime).toBeVisible();
        await this.todayTime.click();
        console.log('Selected today\'s date and time for the deposit inquiry.');

        // Save the Deposit Data
        await expect(this.saveInquiryData).toBeVisible();
        await this.saveInquiryData.click();
        await this.page.waitForTimeout(5000);

    }

    /// ----- Deeds -----///
    async openDeedsInquiry(): Promise<void> {
        // Ensure the "openDeposit" button is visible and click it
        await expect(this.openDeeds).toBeVisible();
        await this.openDeeds.click();
        console.log('Clicked on the openDeposit button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNumDeeds).toBeVisible();
        await this.nafithNumDeeds.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Fill the Nafith number input field with the generated value
        await this.nafithNumDeeds.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Change State to Completed
        await expect(this.deedsState).toBeVisible();
        await this.deedsState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Select Today's Date and Time for Completed At
        await expect(this.calendarDate).toBeVisible();
        await this.calendarDate.click();
        await expect(this.todayDate).toBeVisible();
        await this.todayDate.click();
        await expect(this.calendarTime).toBeVisible();
        await this.calendarTime.click();
        await expect(this.todayTime).toBeVisible();
        await this.todayTime.click();
        console.log('Selected today\'s date and time for the deposit inquiry.');

        // Save the Data
        await expect(this.saveInquiryDataDeeds).toBeVisible();
        await this.saveInquiryDataDeeds.click();
        await this.page.waitForTimeout(5000);
    }

    /// ----- Deeds Registry -----///
    async openDeedsRegistryInquiry(): Promise<void> {
        // Ensure the "openDeposit" button is visible and click it
        await expect(this.openDebts).toBeVisible();
        await this.openDebts.click();
        console.log('Clicked on the openDeposit button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNumDebts).toBeVisible();
        await this.nafithNumDebts.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Fill the Nafith number input field with the generated value
        await this.nafithNumDebts.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Change State to Completed
        await expect(this.debtState).toBeVisible();
        await this.debtState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Save the Data
        await expect(this.saveInquiryDataDebts).toBeVisible();
        await this.saveInquiryDataDebts.click();
        await this.page.waitForTimeout(5000);

    }

    /// ----- Debts -----///
    async openDebtsInquiry(): Promise<void> {
        // Ensure the "openDeposit" button is visible and click it
        await expect(this.openDeedRegistry).toBeVisible();
        await this.openDeedRegistry.click();
        console.log('Clicked on the openDeposit button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNumDeedRegistry).toBeVisible();
        await this.nafithNumDeedRegistry.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Fill the Nafith number input field with the generated value
        await this.nafithNumDeedRegistry.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Change State to Completed
        await expect(this.deedRegistryState).toBeVisible();
        await this.deedRegistryState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Save the Data
        await expect(this.saveInquiryDataDeedRegistry).toBeVisible();
        await this.saveInquiryDataDeedRegistry.click();
        await this.page.waitForTimeout(5000);

    }

    /// ----- Bank -----///
    async openBankInquiry(): Promise<void> {
        // Ensure the "openBank" button is visible and click it
        await expect(this.openBank).toBeVisible();
        await this.openBank.click();
        console.log('Clicked on the openBank button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNumBank).toBeVisible();
        await this.nafithNumBank.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Store the Nafith number in credentials
        credentials.NafithDetails = { nafithNumBank: randomNafithNumber };
        // Store the Nafith number in Data JSON
        update("NafithDetails", { nafithNumBank: randomNafithNumber });
        console.log(`Stored Nafith number in credentials: ${randomNafithNumber}`);

        // Fill the Nafith number input field with the generated value
        await this.nafithNumBank.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Copy the Message UID
        await expect(this.msgUID).toBeVisible();
        console.log('Msg UID input field is visible.');

        // Retrieve the value of the msgUID input field
        const msgUidValue = await this.msgUID.inputValue();
        console.log(`Retrieved Msg UID value: ${msgUidValue}`);

        // Store the value in the credentials as Bank message uid
        credentials.BankMessageDetails = { msgUID: msgUidValue };
        // Store the Bank Message UID in Data JSON
        update("BankMessageDetails", { msgUID: msgUidValue });
        console.log('Msg UID value stored in credentials as Bank message uid.');


        // Change State to Completed
        // await expect(this.BankState).toBeVisible();
        // await this.BankState.click();
        // console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        // const searchInput = this.page.locator('input.select2-search__field');
        // await expect(searchInput).toBeVisible();
        // console.log('Search input field is visible.');

        // Save the Bank Data
        await expect(this.saveInquiryDataBank).toBeVisible();
        await this.saveInquiryDataBank.click();
        console.log('Clicked on the save button for bank inquiry.');
        await this.page.waitForTimeout(5000);
    }

    /// ----- Investments -----///
    async openInvestmentInquiry(): Promise<void> {
        // Ensure the "Investmenet" button is visible and click it
        await expect(this.openInvestmnent).toBeVisible();
        await this.openInvestmnent.click();
        console.log('Clicked on the Investmenet button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNumInvestment).toBeVisible();
        await this.nafithNumInvestment.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Store the Nafith number in credentials
        credentials.NafithDetailsInvestmenet = { nafithNumInvestment: randomNafithNumber };
        // Store the Nafith number in Data JSON
        update("NafithDetailsInvestmenet", { nafithNumInvestment: randomNafithNumber });
        console.log(`Stored Nafith number in credentials: ${randomNafithNumber}`);

        // Fill the Nafith number input field with the generated value
        await this.nafithNumInvestment.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Copy the Message UID
        await expect(this.msgUIDInvestment).toBeVisible();
        console.log('Msg UID input field is visible.');

        // Retrieve the value of the msgUID input field
        const msgUidValue = await this.msgUIDInvestment.inputValue();
        console.log(`Retrieved Msg UID value: ${msgUidValue}`);

        // Store the value in the credentials as Investment message uid
        credentials.InvestmenetMessageDetails = { msgUIDInvestment: msgUidValue };
        // Store the Bank Message UID in Data JSON
        update("InvestmenetMessageDetails", { msgUIDInvestment: msgUidValue });
        console.log('Msg UID value stored in credentials as Investment message uid.');


        // Change State to Completed
        // await expect(this.InvestmentState).toBeVisible();
        // await this.InvestmentState.click();
        // console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        // const searchInput = this.page.locator('input.select2-search__field');
        // await expect(searchInput).toBeVisible();
        // console.log('Search input field is visible.');

        // Save the Investment Data
        await expect(this.saveInquiryDataInvestment).toBeVisible();
        await this.saveInquiryDataInvestment.click();
        console.log('Clicked on the save button for Investment Inquiry.');
        // await this.page.waitForTimeout(5000);
    }

    //--------- Commandments -------//
    async openCommandmentsInquiry(): Promise<void> {
        // Ensure the "Commandments" button is visible and click it
        await expect(this.openCommandments).toBeVisible();
        await this.openCommandments.click();
        console.log('Clicked on the Commandments button.');

        // Change State to Completed
        await expect(this.commandmentsState).toBeVisible();
        await this.commandmentsState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Save the Investment Data
        await expect(this.saveInquiryCommandments).toBeVisible();
        await this.saveInquiryCommandments.click();
        console.log('Clicked on the save button for bank inquiry.');
        await this.page.waitForTimeout(5000);
    }

    // Commercial Records
    async openCommercialInquiry(): Promise<void> {
        // Ensure the "Commandments" button is visible and click it
        await expect(this.openCommercialRecords).toBeVisible();
        await this.openCommercialRecords.click();
        console.log('Clicked on the Commercial Records button.');

        // Change State to Completed
        await expect(this.commercialRecordsState).toBeVisible();
        await this.commercialRecordsState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Save the Investment Data
        await expect(this.saveInquiryCommercialRecord).toBeVisible();
        await this.saveInquiryCommercialRecord.click();
        console.log('Clicked on the save button for commercial record inquiry.');
        await this.page.waitForTimeout(5000);
    }
    // Django: Search Distribution Inquiry
    async searchDistributionInquiry(page: Page): Promise<void> {
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/inheritance/distributioninquiry/?inheritance_id=${inheritanceId}`;
        await page.goto(url);
        await page.waitForLoadState('networkidle');
    }

    async openDistributionInquiry(page: Page): Promise<void> {
        // Ensure the "Distribution Inquiry Records" button is visible and click it
        await expect(this.openDistributionInquiryRecords).toBeVisible();
        await this.openDistributionInquiryRecords.click();
        console.log('Clicked on the Distribution Inquiry Records button.');

        await expect(this.nafithNumDistributionInquiry).toBeVisible();
        const nafithNum = await this.nafithNumDistributionInquiry.inputValue();
        console.log(`Retrieved Nafith Number for Distribution Inquiry: ${nafithNum}`);
        credentials.DistributionInquiry.nafithNum = nafithNum;
    }
}
