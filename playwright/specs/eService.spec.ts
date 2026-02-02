import { test } from '@playwright/test';
import { expect, request } from '@playwright/test';
import HomePage from '../pages/homepage/homePage.page';
import CommonElements from '../pages/commonElements.page';
import { HeirCredential } from '../constants/credentails';
import { constants } from '../constants/testData/general.text';
import { deceasedInfo } from '../constants/testData/deceasedInfo.text';

import { listOfHeirs } from '../constants/testData/step4-HiersInfo.text';


import { credentials } from '../constants/credentails';

import LandingPage from '../pages/landingPage.page';

import NafithLoginPage from '../pages/utils/nafithLogin.page';
import EstateInventory from '../pages/EstateInventory/EstateInventory.page';

import { Page, BrowserContext, Browser } from '@playwright/test';


test.describe('Estate Inventory End to End Flow', () => {
    test('TRKT-TC-12: End-to-End Flow for Initiating Estate List Request of Inheritance Inventory Service ”اصدار حصر تركة”', async ({ browser }) => {
        // test.setTimeout(300000); // Set a custom timeout for this test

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
        await page.waitForTimeout(10000);

        await estateInventory.electronicService();
        await estateInventory.verifyElectronicServiceDetails();
        // await estateInventory.deceasedInformation(page);
        // await estateInventory.startestateInventory();
        // await estateInventory.copyIDNumber();

        // // // Open any request via Request No 
        // await estateInventory.openSubmittedRequest(page)
        // await estateInventory.EstateInventoryAssets();
        await estateInventory.PhoneNumber(page);
        await estateInventory.DropDown(page);
        await page.waitForTimeout(1000);
        

        

    });
});