import { test, Page, expect } from '@playwright/test';
import LandingPage from '../pages/landingPage.page';
import NafithLoginPage from '../pages/utils/nafithLogin.page';
import HomePage from '../pages/homepage/homePage.page';
import { credentials } from '../constants/credentails';
//import { credentials,  } from '../constants/credentials';  // Ensure both are imported correctly
import RequestPage from '../pages/RequestPage.page';

test.describe('Request Details & Estate List Test Cases ', () => {
    test('TRKT-TC-4: Successful Sign-In and Retrieval of Inheritance Collection Request', async ({ page }: { page: Page }) => {
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const requestPage = new RequestPage(page);

        // Viewport is automatically maximized via global configuration

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Heir1.username, credentials.Heir1.password);
        await homePage.verifyHomepageAfterLogin();
        await requestPage.requestPageOpen();
        await requestPage.searchRequest();
        await page.close();
    });

    test('TRKT-TC-5: Verify system behavior on invalid credentials', async ({ page }: { page: Page }) => {
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const requestPage = new RequestPage(page);

        // Viewport is automatically maximized via global configuration

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        
        // Attempt login with invalid credentials
        await nafithLoginPage.loginWithCredentials(credentials.InvalidCredentials.username, credentials.InvalidCredentials.password);

        // Verify the error message after invalid login attempt
        const expectedErrorMessageText = "اسم المستخدم او كلمة المرور غير صحيح";
        await expect(requestPage.errorMessage).toBeVisible();
        await expect(requestPage.errorMessage).toHaveText(expectedErrorMessageText);
        await page.close();
    });

    test('TRKT-TC-10: Verify that the Electronic Services section is added to the Main Page (Dashboard) and displays the correct titles.', async ({ page }: { page: Page }) => {
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const requestPage = new RequestPage(page);

        // Viewport is automatically maximized via global configuration

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Heir1.username, credentials.Heir1.password);
        await homePage.verifyHomepageAfterLogin();
        await requestPage.verifyDashboardTexts();
        await page.close();
    });

    test('TRKT-TC-11: Verify Visibility of Inheritance Inventory Service ”اصدار حصر تركة” on Electronic Services Page', async ({ page }: { page: Page }) => {
    
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const requestPage = new RequestPage(page);
    
        // Viewport is automatically maximized via global configuration
    
        await requestPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Heir1.username, credentials.Heir1.password);
        await homePage.verifyHomepageAfterLogin();
        await requestPage.electronicService();
    
        await page.close();
    });

    test.only('TRKT-TC-12: End-to-End Flow for Initiating Estate List Request of Inheritance Inventory Service ”اصدار حصر تركة”', async ({ page }: { page: Page }) => {

        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const requestPage = new RequestPage(page);

        // Viewport is automatically maximized via global configuration

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Heir1.username, credentials.Heir1.password);
        await homePage.verifyHomepageAfterLogin();
        await requestPage.electronicService();
        await requestPage.verifyElectronicServiceDetails();
        await requestPage.getIdNumberText();
        await requestPage.estateInventoryAllocation();
        await requestPage.searchRequest();
        
           //await requestPage.electronicService();
        
        await page.close();
    });

    test('TRKT-TC-32: Verify that the user can view the deceased info section on the request details page. | TRKT-TC-34: Verify that the user can perform electronic service actions on the request details page.', async ({ page }: { page: Page }) => {

        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const requestPage = new RequestPage(page);

        // Viewport is automatically maximized via global configuration

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Heir1.username, credentials.Heir1.password);
        await homePage.verifyHomepageAfterLogin();
        await requestPage.deceasedInfoRequest();
       
        
           //await requestPage.electronicService();
        
        //await page.close();
    });

    test('TRKT-TC-33: Verify that the user can view the death certificate section on the request details page.', async ({ page }: { page: Page }) => {
        
       
        
           //await requestPage.electronicService();
        const requestPage = new RequestPage(page);
        await requestPage.deathCertifcateClick();
        page.close();
        
    });

    test('TRKT-TC-34: Verify the design for " Deceased Info " section and "death certificate" section', async ({ page }: { page: Page }) => {

        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const requestPage = new RequestPage(page);

        // Viewport is automatically maximized via global configuration

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Heir1.username, credentials.Heir1.password);
        await homePage.verifyHomepageAfterLogin();
        await requestPage.deceasedInfoRequest();
       
        
           //await requestPage.electronicService();
        
        //await page.close();
    });

     
 });

