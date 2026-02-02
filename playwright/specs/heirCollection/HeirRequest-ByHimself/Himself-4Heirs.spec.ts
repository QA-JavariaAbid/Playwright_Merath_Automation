import { test, expect, request, Page, BrowserContext } from '@playwright/test';
import HomePage from '../../../pages/homepage/homePage.page';
import HeirRequest from '../../../pages/electronicServices/heirRequest.page';
import CommonElements from '../../../pages/commonElements.page';
import LandingPage from '../../../pages/landingPage.page';
import NafithLoginPage from '../../../pages/utils/nafithLogin.page';
import ElectronicServices from '../../../pages/electronicServices/electronicServices.page';
import { heirConstants } from '../../../constants/testData/heirRequest.text';
import { heirQuestions } from '../../../constants/testData/heirsQuestions.text';
import { constants } from '../../../constants/testData/general.text';
import { deceasedInfo } from '../../../constants/testData/deceasedInfo.text';
import { listOfHeirs, heirsInfo, deadHeirInfo } from '../../../constants/testData/step4-HiersInfo.text';
import { DataGenerator } from '../../../pages/utils/random.data';
import { firstWitneesInfo, secondWitneesInfo } from '../../../constants/testData/WitnessesInfo.text';
import WitnessApproval from '../../../pages/ApprovalWorkflows/WitnessApproval.page';
import { credentials } from '../../../constants/credentails';

test.describe.serial.only('Heirs Request Creation - By Himself', () => {
    let context: BrowserContext;
    let page: Page;
    let heirRequest: HeirRequest;
    let commonElements: CommonElements;

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext();
        page = await context.newPage();
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const eservices = new ElectronicServices(page);

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(
            credentials.Najiz03.username,
            credentials.Najiz03.password
        );
        // await homePage.setUserInfo(); // Disabled to avoid waitForResponse timeout
        await homePage.verifyHomepageAfterLogin();

        await eservices.openElectronicServicesPage();
        await eservices.openHeirServiceDetails();

        heirRequest = new HeirRequest(page);
        commonElements = new CommonElements(page);
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('Step 0 - Start Heir Service', async () => {
        await heirRequest.verifyHeirServiceDetailsOpened();
        await heirRequest.clickOnStartServiceButton();
        await heirRequest.clickOnProceedToHeirRequest();
        // await heirRequest.verifyHeirAcknowledgmentPageOpened(HomePage.UserInfo.username);
        await commonElements.clickOnAgreeButton();
        await heirRequest.verifyHeirStep1PageOpened();
    });

    test('Step 1 - Applicant Information', async () => {
        // await heirRequest.verifyUserInfo(HomePage.UserInfo);
        await commonElements.clickSaveAndContinue();
        await heirRequest.verifyStep1RequiredFields();
        await heirRequest.fillMobileNumber('0519098767');
        await heirRequest.selectByHimselfRelationToInheritor();
        await commonElements.clickSaveAndContinue();
        await commonElements.clickSaveAndContinue();
        console.log('Step - 1 - Completed');
    });

    test('Step - 2 - Inheritors Information', async () => {
        await heirRequest.fillValidDeceasedInfo();
        await heirRequest.clickCheckAndGetDeceasedInfo();
        await heirRequest.selectInheritorOptionyByText(heirConstants.relationToInheritor);
        await commonElements.clickSaveAndContinue();
        console.log('Step - 2 - Required Fields Completed');
        await page.waitForTimeout(2000);
        await commonElements.clickSaveAndContinue();
        console.log('Step - 2 - Required Fields Completed');
        await page.waitForTimeout(2000);
        console.log('Step - 2 - Completed');
    });

    test('Step 3 - Answer Heirs Questions', async () => {
        await commonElements.clickSaveAndContinue();
        console.log('Step - 2 - Required Fields Completed');
        await page.waitForTimeout(2000);
        console.log('Step - 2 - Completed');

        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveFather);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveFatherOfFather);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveFatherOfFatherOfFather);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMother);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfMother);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfFather);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfMotherOfMother);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfMotherOfFather);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfFatherOfFather);
        await heirRequest.checkYesAnswerForQuestion(heirQuestions.wasMarried);
        await heirRequest.fillNumberOfHeir(heirRequest.numberOfWifes, heirRequest.thirdApplication[0].value);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.divorcedpregnantWife);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.hasPregnantWife);
        await heirRequest.fillNumberOfHeir(heirRequest.numberOfSons, heirRequest.thirdApplication[1].value);
        await heirRequest.fillNumberOfHeir(heirRequest.numberOfDaughters, heirRequest.thirdApplication[2].value);
        await heirRequest.clickCaluclateHeirButton();
        await page.waitForTimeout(1000);
        await commonElements.clickSaveAndContinue();
    });

    test('Step 4 - Add Heirs Information', async () => {
        // Second Heir Added
        await heirRequest.clickAddHeirButton();
        await heirRequest.fillHeirDOB(heirsInfo[2].hijriDOB);
        await heirRequest.selectHeirIDType(heirsInfo[2].idType);
        await heirRequest.fillIdNumber(heirsInfo[2].id);
        await heirRequest.clickCheckAndGetHeirInfo();
        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber());
        await heirRequest.selectRelationToDeceased(heirsInfo[2].relation);
        await commonElements.clickAddButton();

        // Third Heir Added
        await heirRequest.clickAddHeirButton();
        await heirRequest.selectHeirIDType(heirsInfo[1].idType);
        await heirRequest.fillIdNumber(heirsInfo[1].id);
        await heirRequest.fillHeirDOB(heirsInfo[1].hijriDOB);
        await heirRequest.pressEnter();
        await heirRequest.clickCheckAndGetHeirInfo();
        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber());
        await heirRequest.selectRelationToDeceased(heirsInfo[1].relation);
        await commonElements.clickAddButton();

        // Fourth Heir Added
        await heirRequest.clickAddHeirButton();
        await heirRequest.selectHeirIDType(heirsInfo[0].idType);
        await heirRequest.fillIdNumber(heirsInfo[0].id);
        await heirRequest.fillHeirDOB(heirsInfo[0].hijriDOB);
        await heirRequest.pressEnter();
        await heirRequest.clickCheckAndGetHeirInfo();
        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber());
        await heirRequest.selectRelationToDeceased(heirsInfo[0].relation);
        await commonElements.clickAddButton();

        await commonElements.clickSaveAndContinue();
    });

    test('Step 5 - Add Witness Information', async () => {
        await heirRequest.fillWitnessDOB(firstWitneesInfo.hijriDOB);
        await heirRequest.selectIDType(firstWitneesInfo.idType);
        await heirRequest.fillWitnessIdNumber(firstWitneesInfo.id);
        await heirRequest.selectInheritorOptionyByText('العم الشقيق');
        await heirRequest.clickonMobileField();
        await heirRequest.fillMobileNumber('0512121200');
        await heirRequest.clickCheckButton();
        await heirRequest.getWitnessInfo();
        await heirRequest.fillWitnessDOB(secondWitneesInfo.hijriDOB);
        await heirRequest.clickonMobileField();
        await heirRequest.fillMobileNumber('0512121210');
        await heirRequest.selectIDType(secondWitneesInfo.idType);
        await heirRequest.fillWitnessIdNumber(secondWitneesInfo.id);
        await heirRequest.selectInheritorOptionyByText('الخال لأم');
        await heirRequest.clickCheckButton();
        await heirRequest.getWitnessInfo();
        await commonElements.clickSaveAndContinue();
        await heirRequest.verifyReviewRequestStepOpened();
    });

    test('Step 6 - Review and Submit', async () => {
        await heirRequest.verifyReviewRequestStepOpened();
        await commonElements.clickSaveAndContinue();
        await commonElements.fillOTP('123456');
        await commonElements.clickCheckButton();
        await heirRequest.getRequestTawtheeqID();
        await heirRequest.clickShowDetailsButton();
        await heirRequest.verifyRequestDetails();
        await heirRequest.logoutUser(page);
    });
});

test('Supervisor Approval', async ({ }) => {
    // Create a request context
    const apiRequest = await request.newContext();

    // Send the POST request
    const response = await apiRequest.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/inheritance-webhook/', {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=1090691594.6007.0000'
        },
        data: {
            request_number: Number(credentials.tawtheeqRequestID.tawthereqID),
            identity_id: Number(deadHeirInfo.id),
            action_id: 3
        }
    });

    // Log the response status and body
    console.log(`Response Status: ${response.status()}`);
    console.log(`Response Body: ${await response.text()}`);

    // Optional: Assert the response status
    expect(response.status()).toBe(200); // Change based on expected status
});

test('Witness Approval', async ({ page }) => {
    const witnessApproval = new WitnessApproval(page);
    // await witnessApproval.sendInheritanceWebhook();
    await witnessApproval.witnessApproval(page);
    await page.waitForTimeout(1000);
});

test('Qatibul-Al-Adal Approval', async ({ }) => {
    // Create a request context
    const apiRequest = await request.newContext();

    // Send the POST request
    const response = await apiRequest.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/inheritance-webhook/', {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=1090691594.6007.0000'
        },
        data: {
            request_number: Number(credentials.tawtheeqRequestID.tawthereqID),
            identity_id: Number(deadHeirInfo.id),
            action_id: 5
        }
    });

    // Log the response status and body
    console.log(`Response Status: ${response.status()}`);
    console.log(`Response Body: ${await response.text()}`);

    // Optional: Assert the response status
    expect(response.status()).toBe(200); // Change based on expected status
});

