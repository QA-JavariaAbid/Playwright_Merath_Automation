import { test, expect, BrowserContext, Page } from "@playwright/test";
import LandingPage from "../../pages/landingPage.page";
import NafithLoginPage from "../../pages/utils/nafithLogin.page";
import HomePage from "../../pages/homepage/homePage.page";
import RequestPage from "../../pages/Investment/InvestmentPage.page";
import EstateInventoryPage from "../../pages/Investment/estateInventoryPage.page";
import DivisionEstatePage from "../../pages/Investment/DivisionEstatePage.page";
import InvestmentAssetsPage from "../../pages/Investment/investmentAssetsPage.page";
import { DjangoPage } from "../../pages/Investment/DjangoActionnsPage.page";
import { Callback } from "../../pages/Call-Backs /Callbacks.page";
import { credentials } from "../../constants/credentails";

const requestNumber = process.env.REQUEST_NUMBER || "4692";

// test.describe.configure({ retries: 2 });

test.describe("Heirs Request Details Test Cases", () => {
  let landingPage: LandingPage;
  let nafithLoginPage: NafithLoginPage;
  let homePage: HomePage;
  let requestPage: RequestPage;
  let estateInventoryPage: EstateInventoryPage;
  let divisionPage: DivisionEstatePage;
  let investmentAssetsPage: InvestmentAssetsPage;
  let callbackApis: Callback;
  let django: DjangoPage;
  let context: BrowserContext;
  let page: Page;
  let djangoPage: Page;

  // Helper: Initialize all page objects
  async function initPages(pageInstance: Page) {
    landingPage = new LandingPage(pageInstance);
    nafithLoginPage = new NafithLoginPage(pageInstance);
    homePage = new HomePage(pageInstance);
    requestPage = new RequestPage(pageInstance);
    estateInventoryPage = new EstateInventoryPage(pageInstance);
    divisionPage = new DivisionEstatePage(pageInstance);
    investmentAssetsPage = new InvestmentAssetsPage(pageInstance);
    callbackApis = new Callback();
  }

  // Helper: Login as any user
  async function login(pageInstance: Page, username: string, password: string) {
    // await landingPage.open();
    await page.goto(process.env.TRKT_QA_FE_URL!);
    await landingPage.clickLoginbuttonLandingPage();
    await expect(pageInstance).toHaveURL("https://qa-merath.web.azm-dev.com/login");
    await nafithLoginPage.clickNafathLoginButton();
    await nafithLoginPage.loginWithCredentials(username, password);
    await homePage.verifyHomepageAfterLogin();
  }

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    await initPages(page);
  });

  test("Login and Navigate to Request Page", async () => {
    await login(page, credentials.Najiz03.id, credentials.Najiz03.password);
  });

  test("Search and Navigate to Request Details", async () => {
    await requestPage.gotoRequestPage();
    await requestPage.searchForRequest(requestNumber);
    await requestPage.viewRequestDetails();
    await requestPage.verifyRequestPageTitle();
  });

  test("Navigate to Inheritance Inventory", async () => {
    await requestPage.goToInheritanceInventory();
  });

  test("Navigate to Estate Inventory", async () => {
    await requestPage.goToEstateInventory();
    await estateInventoryPage.estateInventoryInquiry();
    await estateInventoryPage.ExtractInheritance(page);
  });

  test("Verify Inheritance ID Extraction", async () => {
    const inheritanceId = credentials.InheritanceDetails.inheritanceId;
    if (!inheritanceId) {
      console.error("Inheritance ID is not available. Test cannot proceed.");
      await page.close();
      return;
    }
  });

  test("Handle Django Portal Setup and Callbacks", async () => {
    djangoPage = await context.newPage();
    django = new DjangoPage(djangoPage);

    await django.openDjango(djangoPage);
    await django.djangoLogin(djangoPage);
    await django.openEstateList(djangoPage);
    await django.searchInheritanceForEstateList(djangoPage);
    await django.extractEstateListID(djangoPage);
    await django.openInquiry(djangoPage);
    await page.waitForTimeout(2000);
    await django.openBankInquiry();
    await callbackApis.BankAccountCallBack();
    await django.openDepositInquiry();
    await django.openInvestmentInquiry();
    await callbackApis.InvestmentAccountCallBack();
    await django.openInheritances(djangoPage);
    await django.searchInheritanceForInheritances(djangoPage);
    await django.updateAuditorId(djangoPage);
    await callbackApis.UpdateAuditorStatusCallBack();
  });

  test("Navigate to Investment Assets", async () => {
    await page.bringToFront();
    await page.reload();
    await investmentAssetsPage.navigateToAssets();
    await investmentAssetsPage.saveResponse();
    await investmentAssetsPage.goBackToEstateInventoryPage();
  });

  test("Approve Division and Loop Over Heirs", async () => {
    // await page.bringToFront();
    // await page.reload();
    await requestPage.goToDivisionEstate();
    await divisionPage.startInvestmentDivision();
    await divisionPage.approveDivision();

    const remainingHeir = await divisionPage.remainingHeirs(page);
    console.log("Remaining Heirs: ", remainingHeir);

    await requestPage.logout();
    await divisionPage.clearCookiesAndCache(page);

    const normalizeArabic = (str = "") =>
      str.replace(/\s+/g, "").trim();

    if (Array.isArray(remainingHeir) && remainingHeir.length > 0) {
      for (const heir of remainingHeir) {
        const matchingHeir = Object.values(credentials).find((cred: any) =>
          normalizeArabic(cred?.name) === normalizeArabic(heir.name)
        );

        console.log("Heir Name:", heir.name);
        console.log("Matching Heir: ", matchingHeir);
        if (matchingHeir) {
          const username = (matchingHeir as any).username,
            password = (matchingHeir as any).password;

          // Login as the heir
          await landingPage.open();

          await landingPage.clickLoginbuttonLandingPage();
          await expect(page).toHaveTitle("منصة التركات");
          await nafithLoginPage.clickNafathLoginButton();
          await nafithLoginPage.loginWithCredentials(username, password);
          await homePage.verifyHomepageAfterLogin();
          await divisionPage.heirApproval(page, requestNumber);
          await requestPage.logout();
          await divisionPage.clearCookiesAndCache(page);
        } else {
          console.warn(`No matching credentials found for heir: ${heir.name}`);
        }
      }
    } else {
      console.warn("No remaining heirs to process.");
    }
  });

  test("Reopen Django Portal and Process Heirs Inquiries", async () => {
    // Reopen Django portal in a new tab
    await djangoPage.bringToFront();
    await djangoPage.reload();
    await django.djangoLogin(djangoPage);
    await django.openHeirsList(djangoPage);
    await django.searchHeirsListForInheritances(djangoPage);
    await django.extractHeirsListID(djangoPage);
    await django.openHeirs(djangoPage);
    await django.searchHeirsForHeirsList(djangoPage);
    const heirId = await django.extractHeirsID(djangoPage);
    await django.openHeirInquiries(djangoPage);
    for (const heir of heirId) {
      console.log(`Heir ID: ${heir.id}`);
      await django.searchHeirInquiriesForHeir(djangoPage, heir.id);
      await django.openHeirInquiryObject(djangoPage);
      await callbackApis.InvestmentAccountCallBack();
    }
  });

  test("Portfolio Selection of Heirs", async () => {
    await page.bringToFront();
    await page.reload();

    const processedHeir = await divisionPage.processedHeirs(page);
    console.log("Processed Heirs: ", processedHeir);

    await requestPage.logout();
    await divisionPage.clearCookiesAndCache(page);

    const normalizeArabic = (str = "") =>
      str.replace(/\s+/g, "").trim();

    if (Array.isArray(processedHeir) && processedHeir.length > 0) {
      for (const heir of processedHeir) {
        const matchingHeir = Object.values(credentials).find((cred: any) =>
          normalizeArabic(cred?.name) === normalizeArabic(heir.name)
        );

        console.log("Heir Name:", heir.name);
        console.log("Matching Heir: ", matchingHeir);
        if (matchingHeir) {
          const username = (matchingHeir as any).username,
            password = (matchingHeir as any).password;

          // Login as the heir
          await landingPage.open();

          await landingPage.clickLoginbuttonLandingPage();
          await expect(page).toHaveTitle("منصة التركات");
          await nafithLoginPage.clickNafathLoginButton();
          await nafithLoginPage.loginWithCredentials(username, password);
          await homePage.verifyHomepageAfterLogin();
          await divisionPage.portfolioSelection(page);
        }else {
          console.warn(`No matching credentials found for heir: ${heir.name}`);
        }
      }
    } else {
      console.warn("No remaining heirs to process.");
    }
  });

  test("CMA Heir Transfer", async () => { 
    await djangoPage.bringToFront();
    await djangoPage.reload();

    await django.searchDistributionInquiry(djangoPage);
    await django.openDistributionInquiry(djangoPage);

    await callbackApis.CmaHeirTransferCallBack();
  });

  test("Navigate to Distribution Status", async () => {
    await page.bringToFront();
    await page.reload();
    await divisionPage.goToDistributionStatus(page);
    await page.pause();
  });

  test.afterAll(async () => {
    await page.close();
    await djangoPage.close();
    await context?.close();
  });
});
