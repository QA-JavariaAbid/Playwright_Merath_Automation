// import {test} from '@playwright/test';
// import LandingPage from '../pages/landingPage.page';
// import NafithLoginPage from '../pages/utils/nafithLogin.page';
// import HomePage from '../pages/homepage/homePage.page';
// import {Page} from 'playwright';
// import { credentials } from '../constants/credentails';
// import { getHeirCredentials } from '../pages/utils/getHeirCredentials';

// test.describe('Nafith Login', () => {
//     test('TAT-TC-3 : Verify that the beneficiary can successfully log in via the Nafath platform', async ({page}: {
//         page: Page
//     }) => {
//         const landingPage = new LandingPage(page);
//         const nafithLoginPage = new NafithLoginPage(page);
//         const homePage = new HomePage(page);

//         await landingPage.open();
//         await landingPage.clickLoginbuttonLandingPage();
//         await nafithLoginPage.clickNafathLoginButton();
//         await nafithLoginPage.loginWithCredentials(credentials.ElmSa10.username,credentials.ElmSa10.password)
//         await homePage.verifyHomepageAfterLogin();

//         await page.close();
//     });

//     test('AT-TC-4 : Successful Sign-In and Retrieval of Inheritance Collection Request', async ({page}: {
//         page: Page
//     }) => {
//         const landingPage = new LandingPage(page);
//         const nafithLoginPage = new NafithLoginPage(page);
//         const homePage = new HomePage(page);

//         await landingPage.open();
//         await landingPage.clickLoginbuttonLandingPage();
//         await nafithLoginPage.clickNafathLoginButton();
//         await nafithLoginPage.loginWithCredentials(credentials.ElmSa10.username,credentials.ElmSa10.password)
//         await homePage.verifyHomepageAfterLogin();

//         await page.close();
//     });

//     test('AT-TC-5 : Verify the systems behavior when a beneficiary enters invalid credentials.', async ({page}: {
//         page: Page
//     }) => {
//         const landingPage = new LandingPage(page);
//         const nafithLoginPage = new NafithLoginPage(page);
//         const homePage = new HomePage(page);

//         await landingPage.open();
//         await landingPage.clickLoginbuttonLandingPage();
//         await nafithLoginPage.clickNafathLoginButton();
//         await nafithLoginPage.loginWithCredentials(credentials.InvalidCredentials.username,credentials.InvalidCredentials.password)
//         await homePage.verifyHomepageAfterLogin();

//         await page.close();
//     });

//     test('AT-TC-6 : Verify that unauthorized users cannot access the Inheritance Collection Request page.', async ({page}: {
//         page: Page
//     }) => {
//         const landingPage = new LandingPage(page);
//         const nafithLoginPage = new NafithLoginPage(page);
//         const homePage = new HomePage(page);

//         await landingPage.open();
//         await landingPage.clickLoginbuttonLandingPage();
//         await nafithLoginPage.clickNafathLoginButton();
//         await nafithLoginPage.loginWithCredentials(credentials.InvalidCredentials.username,credentials.InvalidCredentials.password)
//         await homePage.verifyHomepageAfterLogin();

//         await page.close();
//     });



//         test('TRKT-TC-2: Login as Heir', async ({page}: {
//             page: Page
//         }) => {
//             const landingPage = new LandingPage(page);
//             const nafithLoginPage = new NafithLoginPage(page);
//             const homePage = new HomePage(page);
    
//             await landingPage.open();
//             await landingPage.clickLoginbuttonLandingPage();
//             await nafithLoginPage.clickNafathLoginButton();
//             await nafithLoginPage.loginWithCredentials(credentials.Najiz03.username,credentials.Najiz03.password)
//             await homePage.verifyHomepageAfterLogin();
    
//             await page.close();
//         });

//         test('TRKT-TC-3: Login as Heir', async ({ page }: { page: Page }) => {
//             const landingPage = new LandingPage(page);
//             const nafithLoginPage = new NafithLoginPage(page);
//             const homePage = new HomePage(page);
    
//             // Get heir credentials from your utility function
//             // const matchedHeirs = getHeirCredentials(); // Assuming this returns an array of heir credentials
    
//             for (const heir of matchedHeirs) {
//                 console.log(`Logging in as heir: ${heir.name}`);
    
//                 await landingPage.open();
//                 await landingPage.clickLoginbuttonLandingPage();
//                 await nafithLoginPage.clickNafathLoginButton();
//                 await nafithLoginPage.loginWithCredentials(heir.username, heir.password);
//                 await homePage.verifyHomepageAfterLogin();
    
//                 console.log(`Login successful for heir: ${heir.name}`);
//             }
    
//             await page.close();
//         });



        
// });