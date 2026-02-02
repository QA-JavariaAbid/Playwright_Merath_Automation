import { test, Page, BrowserContext, expect } from '@playwright/test';
import LandingPage from '../../pages/landingPage.page';
import NafithLoginPage from '../../pages/utils/nafithLogin.page';
import HomePage from '../../pages/homepage/homePage.page';
import { credentials } from '../../constants/credentails';
import ElectronicServices from '../../pages/electronicServices/electronicServices.page';
import CommonElements from '../../pages/commonElements.page';
import { documentValidationHeirsInfo, documentvalidation } from '../../constants/testData/documentvalidation.text.ts';
import fs from 'fs';

test.describe.serial('Estate Certificate Validation Workflow', () => {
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

  // Helper to enter certificate details
  const enterCertificateDetails = async () => {
    await electronicServices.openElectronicServicesPage();
    await electronicServices.openCertificateValidationPage();
    await electronicServices.openEstateCertificateTab();
    await electronicServices.fillRequestNumber(documentvalidation.requestnumber);
    await electronicServices.fillSocialId(documentvalidation.socialid);
    await commonElements.clickCheckButton();
    console.log('Entered certificate details');
  };

  test.describe('Estate Inventory Actions', () => {
    test('Open estate inventory tab and fetch division data', async () => {
      await electronicServices.openMyOrdersPage();
      await electronicServices.searchRequestAndOpen(documentvalidation.requestnumber);
      await electronicServices.openEstateDivisionTab();
      await electronicServices.getEstateDivisionData();
      console.log('Estate division data fetched and saved');
    });
  });

  test.describe('Certificate Details Validation', () => {
    test('Validate estate certificate rows and asset counts', async () => {
      await enterCertificateDetails();
      const saved = JSON.parse(fs.readFileSync('estateDivisionRows.json', 'utf-8'));
      const rowCount = await electronicServices.getCertificateEstateRowCount();
      const cashCount = await electronicServices.getCertificateCashAssetsCount();
      const investmentCount = await electronicServices.getCertificateInvestmentAssetsCount();

      if (saved.status === 'غير سارية') {
        expect(rowCount).toBe(0);
        expect(cashCount).toBe(0);
        expect(investmentCount).toBe(0);
        console.log('Certificate is inactive, all counts are zero');
      } else {
        expect(rowCount).toBe(saved.rowCount);
        expect(cashCount).toBe(saved.assetCounts.cash);
        expect(investmentCount).toBe(saved.assetCounts.investment);
        console.log('Certificate is active, counts match saved data');
      }
    });

    test('Validate certificate version number', async () => {
      const version = await electronicServices.getCertificateVersion();
      expect(version).toBe(documentvalidation.versionNumber);
      console.log(`Certificate version "${version}" matches expected "${documentvalidation.versionNumber}"`);
    });

    test('Validate document status', async () => {
      const status = await electronicServices.getDocumentStatus();
      const saved = JSON.parse(fs.readFileSync('estateDivisionRows.json', 'utf-8'));
      expect(status).toBe(saved.status);
      console.log(`Document status "${status}" matches saved status`);
    });
  });
});
//
