import { test, Page, expect } from '@playwright/test';
import LandingPage from '../pages/landingPage.page';
import NafithLoginPage from '../pages/utils/nafithLogin.page';
import HomePage from '../pages/homepage/homePage.page';
import { credentials } from '../constants/credentails';
import { InvalidCredentials } from '../constants/credentails';
//import { credentials,  } from '../constants/credentials';  // Ensure both are imported correctly
import RequestPage from '../pages/RequestPage.page';
import TextualReplacement from '../pages/TextualReplacement.page';

test('TRKT-TC-17: Verify Replacement of "ميراث" with "منصة التركات" on login page', async ({ page }: { page: Page }) => {

    const landingPage = new LandingPage(page);
    const textualReplacement = new TextualReplacement(page);


    await textualReplacement.open();
    await landingPage.clickLoginbuttonLandingPage();
    await textualReplacement.loginTextVerification();

    await page.close();
});

test('TRKT-TC-16: Verify Replacement of "ميراث" with "منصة التركات" across the system', async ({ page }: { page: Page }) => {

    const landingPage = new LandingPage(page);
    const nafithLoginPage = new NafithLoginPage(page);
    const homePage = new HomePage(page);
    const requestPage = new RequestPage(page);
    const textualReplacement = new TextualReplacement(page);

    // Viewport is automatically maximized via global configuration

    await textualReplacement.open();
    await landingPage.clickLoginbuttonLandingPage();
    await nafithLoginPage.clickNafathLoginButton();
    await nafithLoginPage.loginWithCredentials(credentials.Heir1.username, credentials.Heir1.password);
    await homePage.verifyHomepageAfterLogin();
    await textualReplacement.loginTextVerification();
    await page.close();
});
//Test
