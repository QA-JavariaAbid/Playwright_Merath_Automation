import { Page, Locator, expect, BrowserContext } from '@playwright/test';
import { deceasedInfo } from '../../constants/testData/deceasedInfo.text';
import { credentials } from '../../constants/credentails';
import { requestDetailsLocators } from '../../constants/locatorData/requestDetailslocator.text.ts';
import fs from 'fs';
import { request } from '@playwright/test';
import { firstWitneesInfo, secondWitneesInfo } from '../../constants/testData/WitnessesInfo.text';
import LandingPage from '../landingPage.page';
import NafithLoginPage from '../utils/nafithLogin.page';
import HomePage from '../homepage/homePage.page';
import { readJson as Read, updateJson as update } from '../../constants/credentails';

export default class WitnessApproval {


    private readonly page: Page;

    public readonly clickVerifyOTP: Locator;
    public readonly logOut: Locator;
    // Estate Division Text
    public readonly estateDivisionText: Locator;
    public readonly showDivisionButton: Locator;

    // Heir Bank Selection 
    public readonly heirBankTab: Locator;
    public readonly heirBankPopupDetail: Locator;
    public readonly heirBankPopup: Locator;
    public readonly startSelectionProcess: Locator;
    public readonly selectAccountButton: Locator;
    public readonly selectPrimary: Locator;
    public readonly saveprimary: Locator;
    public readonly confirmSavePrimary: Locator;
    public readonly saveIBAN : Locator;

    constructor(page: Page) {
        this.page = page;

        this.clickVerifyOTP = page.locator('span.p-button-label[data-pc-section="label"]:has-text("تحقق")');
        // Logout Functionality 
        this.logOut = page.locator('div.font-bold.text-new-primary-80.cursor-pointer:text("خروج")');

        // Initiate Estate Divsion
        this.estateDivisionText = page.locator('span.p-button-label[data-pc-section="label"]:text("عرض قسمة التركة")');
        this.showDivisionButton = page.locator('span.font-bold.inline-block.mr-\\[6px\\]:has-text("عرض القسمة")').nth(0);

        // Heir Bank Selection 
        this.heirBankTab = page.locator('div.text-lg.font-bold:has-text("الحساب البنكي")');
        this.heirBankPopupDetail = page.locator('text=تم استرجاع المعلومات بنجاح');
        this.heirBankPopup = page.locator('text=الرجاء استكمال عملية الاختيار.');
        this.startSelectionProcess = page.locator('.p-button-label');
        this.selectAccountButton = page.locator('span.font-bold:has-text("اختيار الحساب")');
        this.selectPrimary = page.locator('.border-green-500.bg-white.w-6.h-6.rounded-full.border-2.flex.items-center.justify-center').nth(1);
        this.saveprimary = page.locator('span.p-button-label:has-text("حفظ")');
        this.confirmSavePrimary = page.locator('.p-button-label[data-pc-section="label"]').nth(1);
        this.saveIBAN = page.locator('p.font-bold.text-sm').nth(1);

    }



    async sendInheritanceWebhook(): Promise<void> {
        // Create an API context using Playwright's request module
        const apiContext = await request.newContext();

        // Request headers (ensuring they match Postman)
        const headers = {
            'Content-Type': 'application/json',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Accept': 'application/json, text/plain, */*',
            'Referer': 'https://merathdcstgadmin.moj.gov.sa/',
            'Origin': 'https://merathdcstgadmin.moj.gov.sa',
            'Cookie': 'MOJi=1090691594.6007.0000', // Ensure this is still valid
        };

        // Request body
        const body = {
            request_number: deceasedInfo.id,
            identity_id: credentials.tawtheeqRequestID.tawthereqID,
            action_id: 3,
        };

        // Perform API request
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/inheritance-webhook/', {
            headers,
            data: body,
            timeout: 30000, // Increase timeout to handle potential delays
        });

        // Log response for debugging
        console.log('Status Code:', response.status());
        console.log('Response Headers:', response.headers());

        try {
            const responseBody = await response.json();
            console.log('Response:', responseBody);
        } catch (error) {
            console.error('Failed to parse JSON response:', await response.text());
        }
    }
    // Function for Witness Approval
    async witnessApproval(page: Page): Promise<void> {
        const witnessIds = [firstWitneesInfo.id, secondWitneesInfo.id];

        // Find matching Najiz users
        const matchingUsers = Object.values(credentials)
            .filter((user: any) => witnessIds.includes(user.id)) as { username: string; password: string; id: string }[];

        if (matchingUsers.length === 0) {
            console.warn("No matching witness found in credentials.");
            return;
        }

        for (const user of matchingUsers) {
            console.log(`Logging in as: ${user.username}`);

            const landingPage = new LandingPage(this.page);
            const nafithLoginPage = new NafithLoginPage(this.page);
            const homePage = new HomePage(this.page);

            // Step 1: Witness logs in
            await landingPage.open();
            await landingPage.clickLoginbuttonLandingPage();
            await nafithLoginPage.clickNafathLoginButton();
            await nafithLoginPage.loginWithCredentials(user.username, user.password);
            await homePage.verifyHomepageAfterLogin();

            console.log(`Successfully logged in as: ${user.username}`);

            await page.waitForTimeout(2000); // Wait for page to load

            // Step 2: Navigate to the witness testimonial page
            console.log(`Opening witness testimonial page for: ${user.username}`);
            await this.page.goto('https://merathdcstg.moj.gov.sa/witness-testimonial');
            await this.page.waitForLoadState('networkidle'); // Ensure page is fully loaded

            console.log(`Witness testimonial page opened for: ${user.username}`);

            // Step 3: Find search input and enter the witness ID
            console.log(`Searching for witness ID: ${user.id}`);

            const searchInput = this.page.locator('input.p-inputtext.p-component.w-full.text-base.font-bold.text-new-neutral-shades-primary.font-Almarai.px-2');
            await searchInput.waitFor({ state: 'visible' });
            await searchInput.fill(credentials.tawtheeqRequestID.tawthereqID); // Fill in witness ID
            await this.page.keyboard.press('Enter');
            await this.page.waitForTimeout(5000); // Wait for search results to load

            // Step 4: Click "تفاصيل الطلب" (Request Details)
            const requestDetailsButton = this.page.locator('div.px-1', { hasText: 'تفاصيل الطلب' });
            await requestDetailsButton.waitFor({ state: 'visible' });
            await requestDetailsButton.click();

            // Step 5: Click "قبول المصادقة" (Accept Authentication)
            const acceptAuthenticationButton = this.page.locator('span.p-button-label[data-pc-section="label"]', { hasText: 'قبول المصادقة' });
            await acceptAuthenticationButton.waitFor({ state: 'visible' });
            await acceptAuthenticationButton.click();

            // Step 6: Click "موافق" (Confirm Authentication)
            const agreeButton = this.page.locator('span.p-button-label', { hasText: 'موافق' }).nth(1);
            await expect(agreeButton).toBeVisible();
            await page.waitForTimeout(2000);
            // await agreeButton.waitFor({ state: 'visible' });
            await agreeButton.click();

            // Step 7: Enter OTP
            console.log('Entering OTP for verification...');
            const pinInputs = this.page.locator('input.p-inputtext.p-component.p-inputotp-input[data-pc-name="input"][data-pc-section="root"]');

            // Ensure there are 6 input fields
            const inputCount = await pinInputs.count();
            if (inputCount !== 6) {
                console.log(`Expected 6 input fields, but found ${inputCount}`);
                throw new Error('Invalid number of input fields for PIN');
            }

            const pin = '123456';
            for (let i = 0; i < 6; i++) {
                await pinInputs.nth(i).fill(pin[i]); // Fill each input field with the corresponding digit
            }
            console.log('Successfully entered the 6-digit PIN');

            // Click Verify OTP
            const verifyOTPButton = this.page.locator('button', { hasText: 'تحقق' }); // Update this if there's a different selector
            await verifyOTPButton.waitFor({ state: 'visible' });
            await verifyOTPButton.click();

            console.log(`Witness ID ${user.id} authentication process completed.`);

            const backButton = this.page.locator('span.p-button-label[data-pc-section="label"]', { hasText: 'العودة' });
            await backButton.waitFor({ state: 'visible' });
            await backButton.click();


            // Logout Functionality
            await page.waitForTimeout(5000);
            await expect(this.logOut).toBeVisible();
            await this.logOut.click();

            // Clear Local Storage, Cookies, and Cache
            await page.evaluate(() => localStorage.clear());
            console.log('Local storage cleared.');

            const context = page.context();
            await context.clearCookies();
            console.log('Cookies cleared.');
            await context.clearPermissions(); // Clears granted permissions
            console.log('Cache and permissions cleared.');

            console.log('All storage, cache, and cookies cleared after logout.');
        }
    }
    
    // Function to choose Heir Bank
    async chooseHeirBank(page: Page): Promise<void> {
        const data = JSON.parse(fs.readFileSync('./DeceasedAndHeirs.json', 'utf-8'));
        if (!data.heirs || data.heirs.length === 0) {
          console.error("No heirs found in the JSON file!");
          return;
        }
    
        // Extract heir IDs
        const heirIds = data.heirs.map((heir: { id: string }) => heir.id);
    
        // Find matching users from credentials
        const matchingUsers = Object.values(credentials)
          .filter((user: any) => heirIds.includes(user.id)) as { username: string; password: string; id: string }[];
    
        if (matchingUsers.length === 0) {
          console.warn("No matching heirs found in credentials.");
          return;
        }
    
        for (const user of matchingUsers) {
          console.log(`Logging in as: ${user.username}`);
    
          const landingPage = new LandingPage(page);
          const nafithLoginPage = new NafithLoginPage(page);
          const homePage = new HomePage(page);
    
          // Step 1: Heir logs in
          await landingPage.open();
          await landingPage.clickLoginbuttonLandingPage();
          await nafithLoginPage.clickNafathLoginButton();
          await nafithLoginPage.loginWithCredentials(user.username, user.password);
          await homePage.verifyHomepageAfterLogin();
          console.log(`Successfully logged in as: ${user.username}`);
          await page.waitForTimeout(2000);
    
          // Step 2: Navigate to the Order Details Page
          await page.goto('https://merathdcstg.moj.gov.sa/my-orders');
          await page.waitForTimeout(3000);
          await expect(this.page.locator(requestDetailsLocators.searchRequest)).toBeVisible();
          await this.page.waitForTimeout(1000);

          const reqno = credentials.RequestNumber.reqno || Read()?.RequestNumber?.reqno;
          if (reqno) {
            await this.page.locator(requestDetailsLocators.searchRequest).fill(reqno);
          }
    
          await this.page.waitForTimeout(5000);
          await expect(this.page.locator(requestDetailsLocators.viewDetailsButton).nth(1)).toBeVisible();
          await this.page.locator(requestDetailsLocators.viewDetailsButton).nth(1).click();
          await this.page.waitForTimeout(5000);
    
          await expect(this.estateDivisionText).toBeVisible();
          await this.estateDivisionText.click();
          await page.waitForTimeout(1500);
    
          await this.showDivisionButton.click();
          await page.waitForTimeout(1000);
          await this.heirBankTab.click();
          await page.waitForTimeout(1000);
    
          await expect(this.startSelectionProcess).toBeVisible();
          await this.startSelectionProcess.click();
    
          await this.selectAccountButton.click();
          await page.waitForTimeout(2000);
    
          await this.selectPrimary.click();
          await page.waitForTimeout(2000);
    
          await this.saveprimary.click();
          await page.waitForTimeout(2000);
    
          await page.getByRole('dialog').getByRole('button', { name: 'حفظ' }).click();
          await page.waitForTimeout(2000);
    
        //   // ✅ Extract IBAN dynamically
        //   const extractedIban = await this.saveIBAN.innerText();
        //   console.log(`Extracted IBAN: ${extractedIban}`);

          
    
        //   // ✅ Update IBAN in `data.json`
        //   const storedData = Read();
        //   let warithList = storedData.WarithList || [];
    
        //   // ✅ Find and update the heir in WarithList
        //   warithList = warithList.map(warith => {
        //     if (warith.id === user.id) {
        //       return { ...warith, iban: extractedIban }; // Update IBAN for matched ID
        //     }
        //     return warith;
        //   });
    
        //   update('WarithList', warithList);
        //   console.log(`Updated IBAN for heir ID: ${user.id} in data.json`);
    
          // ✅ Logout and clear storage
          await page.waitForTimeout(5000);
          await expect(this.logOut).toBeVisible();
          await this.logOut.click();
    
          await page.evaluate(() => localStorage.clear());
          console.log('Local storage cleared.');
    
          const context = page.context();
          await context.clearCookies();
          console.log('Cookies cleared.');
          await context.clearPermissions();
          console.log('Cache and permissions cleared.');
        }
      }

    // Function to See Distribution Status
    async distributionStatus(page: Page): Promise<void> {
        const data = JSON.parse(fs.readFileSync('./DeceasedAndHeirs.json', 'utf-8'));
        if (!data.heirs || data.heirs.length === 0) {
            console.error("No heirs found in the JSON file!");
            return;
        }

        // Extract heir IDs
        const heirIds = data.heirs.map((heir: { id: string }) => heir.id);

        // Find matching users from credentials
        const matchingUsers = Object.values(credentials)
            .filter((user: any) => heirIds.includes(user.id)) as { username: string; password: string; id: string }[];

        if (matchingUsers.length === 0) {
            console.warn("No matching heirs found in credentials.");
            return;
        }

        for (const user of matchingUsers) {
            console.log(`Logging in as: ${user.username}`);

            const landingPage = new LandingPage(page);
            const nafithLoginPage = new NafithLoginPage(page);
            const homePage = new HomePage(page);

            // Step 1: Heir logs in
            await landingPage.open();
            await landingPage.clickLoginbuttonLandingPage();
            await nafithLoginPage.clickNafathLoginButton();
            await nafithLoginPage.loginWithCredentials(user.username, user.password);
            await homePage.verifyHomepageAfterLogin();
            console.log(`Successfully logged in as: ${user.username}`);
            await page.waitForTimeout(2000);

            // Step 2: Naviagte to the Order Details Page 
            // Open URL
            await page.goto('https://merathdcstg.moj.gov.sa/my-orders');

            // Wait for the page to load
            await page.waitForTimeout(3000);

            // Ensure searchRequest is visible before interacting
            await expect(this.page.locator(requestDetailsLocators.searchRequest)).toBeVisible();

            // Wait before filling the 'searchRequest' input field
            await this.page.waitForTimeout(1000);

            // Retrieve stored reqno from credentials
            const reqno = credentials.RequestNumber.reqno;
            if (reqno) {
                await this.page.locator(requestDetailsLocators.searchRequest).fill(reqno);  // Fill the stored reqno into the 'searchRequest' input field
            }

            await this.page.waitForTimeout(5000);  // Wait for the search to complete

            // Proceed with Estate Inventory Details interaction
            await expect(this.page.locator(requestDetailsLocators.viewDetailsButton).nth(1)).toBeVisible();
            await this.page.locator(requestDetailsLocators.viewDetailsButton).nth(1).click();
            await this.page.waitForTimeout(5000);

            await expect(this.estateDivisionText).toBeVisible();
            await this.estateDivisionText.click();
            await page.waitForTimeout(1500);

            await this.showDivisionButton.click();
            await page.waitForTimeout(1000);

            
            // Logout Functionality
            await page.waitForTimeout(5000);
            await expect(this.logOut).toBeVisible();
            await this.logOut.click();

            // Clear Local Storage, Cookies, and Cache
            await page.evaluate(() => localStorage.clear());
            console.log('Local storage cleared.');

            const context = page.context();
            await context.clearCookies();
            console.log('Cookies cleared.');
            await context.clearPermissions();
            console.log('Cache and permissions cleared.');
            page.close();
        }
    }


}