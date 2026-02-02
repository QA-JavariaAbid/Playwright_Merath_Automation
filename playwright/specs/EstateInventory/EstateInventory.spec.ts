import { test, Page, BrowserContext } from '@playwright/test';
import NafithLoginPage from '../../pages/utils/nafithLogin.page';
import HomePage from '../../pages/homepage/homePage.page';
import { credentials } from '../../constants/credentails';
import EstateInventory from '../../pages/EstateInventory/EstateInventory.page';
import LandingPage from '../../pages/landingPage.page';
import { getHeirCredentials } from '../../pages/utils/getHeirCredentials';

import { request } from '@playwright/test';
// import DJango from '../../pages/DJango.page';

test.describe('Estate Inventory End to End Flow', () => {
    test('TRKT-TC-11: Verify Visibility of Inheritance Inventory Service ”اصدار حصر تركة” on Electronic Services Page', async ({ page }: { page: Page }) => {

        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const estateInventory = new EstateInventory(page);
        

        // Viewport is automatically maximized via global configuration

        // Test steps
        await estateInventory.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Najiz03.username, credentials.Najiz03.password);
        await homePage.verifyHomepageAfterLogin();
        await estateInventory.electronicService();

        // Close page
        await page.close();
    });

    test.only('TRKT-TC-12: End-to-End Flow for Initiating Estate List Request of Inheritance Inventory Service ”اصدار حصر تركة”', async ({ browser }) => {

        // Create a new browser context
        const context = await browser.newContext();
        const page = await context.newPage();

        //Instantiate necessary page objects
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const estateInventory = new EstateInventory(page);
        

        // Viewport is automatically maximized via global configuration

        // Steps for Inheritance Inventory Service
        
        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Najiz03.username, credentials.Najiz03.password);
        await homePage.verifyHomepageAfterLogin();
        await estateInventory.electronicService();
        await estateInventory.verifyElectronicServiceDetails();
        await estateInventory.deceasedInformation(page);
        await estateInventory.startestateInventory();
        await estateInventory.copyIDNumber();
        await estateInventory.EstateInventoryAssets();
        await page.waitForTimeout(3000);

        // // Extract the inheritance ID
        await estateInventory.ExtractInheritance(page);

        // // Retrieve the extracted inheritance ID
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;

        if (!inheritanceId) {
            console.error('Inheritance ID is not available. Test cannot proceed.');
            await page.close();
            return;
        }

        // Django portal handling in a new tab
        const djangoPage = await context.newPage(); 
        
        // // Open a new page for Django
        
        const django = new EstateInventory(djangoPage);

        await django.openDjango(djangoPage); // Call openDjango
        await django.djangoLogin(djangoPage);
        await django.openEstateList(djangoPage);
        await django.searchInheritance(djangoPage);
        await django.extractAndStoreUniqueId(djangoPage);
        await django.openInquiry(djangoPage);
        await django.openDepositInquiry();
        await django.openBankInquiry();
        await django.openInvestmentInquiry();
        //await django.openCommandmentsInquiry();
        await estateInventory.BankAccountCallBack();
        await estateInventory.InvestmentAccountCallBack();
        await estateInventory.initiateEstateDivision();
        await estateInventory.returnToMerathPortal(page);
        await estateInventory.startCashDivision(page);
        await estateInventory.approveCashDivision(page);
       
     

        const processedHeirIds = new Set<string>(["1059608891"]);
        const matchedHeirs = getHeirCredentials(processedHeirIds); // Returns properly typed credentials

        for (const heir of matchedHeirs) {
            console.log(`Logging in as heir: ${heir.name}`);

            await landingPage.open();
            await landingPage.clickLoginbuttonLandingPage();
            await nafithLoginPage.clickNafathLoginButton();
            await nafithLoginPage.loginWithCredentials(heir.username, heir.password);
            await homePage.verifyHomepageAfterLogin();

            console.log(`Login successful for heir: ${heir.name}`);
            await page.waitForTimeout(10000);

            
            
        }

        await estateInventory.heirApproval(page);
        await estateInventory.heirInquiries();

        const djangoPage1 = await context.newPage(); // Open
        await django.openDjango(djangoPage); // Call openDjango
        await django.djangoLogin(djangoPage);
        await django.openHeirInquiries(djangoPage);


    
        // await estateInventory.loginWithMatchedHeirs(page);
        // await estateInventory.decceasedPDFDownload(page);
        // await estateInventory.viewAssets(page);

        // Perform search for the estate
        // await django.openInheritanceDetails(djangoPage);
        // await django.extractEstatesListID(djangoPage);

        // Close pages and context
        await page.close();
        await djangoPage.close();
        await context?.close();
    });
});
