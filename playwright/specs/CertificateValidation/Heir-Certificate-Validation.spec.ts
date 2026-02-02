import { test, Page, BrowserContext, expect } from '@playwright/test';
import LandingPage from '../../pages/landingPage.page';
import NafithLoginPage from '../../pages/utils/nafithLogin.page';
import HomePage from '../../pages/homepage/homePage.page';
import { credentials } from '../../constants/credentails';
import ElectronicServices from '../../pages/electronicServices/electronicServices.page';
import CommonElements from '../../pages/commonElements.page';
import { documentValidationHeirsInfo, documentvalidation } from '../../constants/testData/documentvalidation.text.ts';

// Heir Certificate Validation Test Suite
test.describe.serial('Heir Certificate Validation Workflow', () => {
  let context: BrowserContext;
  let page: Page;
  let electronicServices: ElectronicServices;
  let commonElements: CommonElements;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();

    // Login once before running all tests
    const landingPage = new LandingPage(page);
    const nafithLoginPage = new NafithLoginPage(page);

    await landingPage.open();
    await landingPage.clickLoginbuttonLandingPage();
    await nafithLoginPage.clickNafathLoginButton();
    await nafithLoginPage.loginWithCredentials(
      credentials.Najiz03.username,
      credentials.Najiz03.password
    );

    electronicServices = new ElectronicServices(page);
    commonElements = new CommonElements(page);
    console.log('Logged in and initialized page objects');
  });

  test.afterAll(async () => {
    await context.close();
    console.log('Browser context closed');
  });

  // Helper: Fill and submit certificate details
  const submitCertificateDetails = async () => {
    await electronicServices.openElectronicServicesPage();
    await electronicServices.openCertificateValidationPage();
    await electronicServices.fillRequestNumber(documentvalidation.requestnumber);
    await electronicServices.fillSocialId(documentvalidation.socialid);
    await commonElements.clickCheckButton();
    await page.waitForTimeout(1000);
    console.log('Certificate details submitted');
  };

  test('Should display heirs review table after submitting details', async () => {
    await submitCertificateDetails();
    const rowsCount = await electronicServices.getHeirsReviewRowsCount();
    expect(rowsCount).toBeGreaterThan(0);
    console.log(`Heirs review table displayed with ${rowsCount} row(s)`);
  });

  test('Should show correct heirs information in review table', async () => {
    await submitCertificateDetails();
    await electronicServices.verifyHeirsReviewRowsData(documentValidationHeirsInfo, true);
    console.log('Heirs information validated');
  });

  test('Should download heir certificate successfully', async () => {
    await submitCertificateDetails();
    await electronicServices.downloadCertificate();
    console.log('Heir certificate downloaded');
  });

  test('Should clear review table after clicking "Check Again"', async () => {
    await submitCertificateDetails();
    await electronicServices.checkAgainAndVerifyRowsCleared();
    console.log('Review table cleared after "Check Again"');
  });
});
