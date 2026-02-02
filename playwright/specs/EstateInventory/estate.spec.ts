import { test } from '../../../fixtures/heirRequest.fixture';
import { expect, request } from '@playwright/test';
import HomePage from '../../../pages/homepage/homePage.page';
import HeirRequest from '../../../pages/electronicServices/heirRequest.page';
import CommonElements from '../../../pages/commonElements.page';
import { heirConstants } from '../../../constants/testData/heirRequest.text';
import { heirQuestions } from '../../../constants/testData/heirsQuestions.text';
import { constants } from '../../../constants/testData/general.text';
import { deceasedInfo } from '../../../constants/testData/deceasedInfo.text';
import { listOfHeirs, heirsInfo, deadHeirInfo } from '../../../constants/testData/step4-HiersInfo.text';
import { DataGenerator } from '../../../pages/utils/random.data';
import { firstWitneesInfo, invalidWitneesInfo, secondWitneesInfo } from '../../../constants/testData/WitnessesInfo.text';
import WitnessApproval from '../../../pages/ApprovalWorkflows/WitnessApproval.page';
import { credentials } from '../../../constants/credentails';
import LandingPage from '../../../pages/landingPage.page';
import NafithLoginPage from '../../../pages/utils/nafithLogin.page';
import EstateInventory from '../../../pages/EstateInventory/EstateInventory.page';

test.describe('Heir Request Creation', () => {
    test.beforeEach(async ({ startHeirRequestService, page }) => {
        await startHeirRequestService();
    });

    test('Step 1: Start Heir Request Service', async ({ page }) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page);
        
        await heirRequest.verifyHeirServiceDetailsOpened();
        await heirRequest.clickOnStartServiceButton();
        await commonElements.clickOnAgreeButton();
        await heirRequest.verifyHeirStep1PageOpened();
    });

    test('Step 2: Fill User Info', async ({ page }) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page);
        
        // await heirRequest.verifyUserInfo(HomePage.UserInfo);
        await heirRequest.fillMobileNumber('0519098767');
        await heirRequest.selectByHimselfRelationToInheritor();
        await commonElements.clickSaveAndContinue();
    });

    test('Step 3: Fill Deceased Info', async ({ page }) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page);
        
        await heirRequest.clickFillDeceasedInfoButton();
        await heirRequest.fillValidDeceasedInfo();
        await heirRequest.clickCheckAndGetDeceasedInfo();
        await heirRequest.selectInheritorOptionyByText(heirConstants.relationToInheritor);
        await commonElements.clickSaveAndContinue();
    });

    test('Step 4: Answer Heirs Questions', async ({ page }) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page);
        
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveFather);
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMother);
        await heirRequest.checkYesAnswerForQuestion(heirQuestions.wasMarried);
        await heirRequest.clickCaluclateHeirButton();
        await commonElements.clickSaveAndContinue();
    });

    test('Step 5: Fill Heirs Info', async ({ page }) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page);
        
        await heirRequest.clickFillHeirsInfoButton();
        await heirRequest.clickAddHeirButton();
        await heirRequest.fillHeirDOB(heirsInfo[2].hijriDOB);
        await heirRequest.selectHeirIDType(heirsInfo[2].idType);
        await heirRequest.fillIdNumber(heirsInfo[2].id);
        await heirRequest.clickCheckAndGetHeirInfo();
        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber());
        await commonElements.clickAddButton();
        await commonElements.clickSaveAndContinue();
    });

    test('Step 6: Fill Witness Info', async ({ page }) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page);
        
        await heirRequest.fillWitnessDOB(firstWitneesInfo.hijriDOB);
        await heirRequest.selectIDType(firstWitneesInfo.idType);
        await heirRequest.fillWitnessIdNumber(firstWitneesInfo.id);
        await commonElements.clickSaveAndContinue();
    });

    test('Step 7: Review and Submit', async ({ page }) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page);
        
        await heirRequest.verifyReviewRequestStepOpened();
        await commonElements.clickSaveAndContinue();
        await commonElements.fillOTP('123456');
        await commonElements.clickCheckButton();
        await heirRequest.getRequestTawtheeqID();
    });
});
