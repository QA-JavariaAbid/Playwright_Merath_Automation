import { test } from '../../../fixtures/heirRequest.fixture';
import { request, APIRequestContext } from 'playwright';
import { expect } from 'playwright/test';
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
import {agencyInfo, externalAgencyInfo } from '../../../constants/testData/agencyInfo.text';
import ElectronicServices from '../../../pages/electronicServices/electronicServices.page';
import LandingPage from '../../../pages/landingPage.page';
import NafithLoginPage from '../../../pages/utils/nafithLogin.page';
import WitnessApproval from '../../../pages/ApprovalWorkflows/WitnessApproval.page';
import { credentials } from '../../../constants/credentails';


test.describe('Heirs Request Creation', () => {

    test('Heir Request Creation By Himself E2E', async ({loginAsAgency  , page}) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page)
        let heirMobileNumber = await DataGenerator.testgetNumber()


        // Step - 0 
        await heirRequest.verifyHeirServiceDetailsOpened()
        await heirRequest.clickOnStartServiceButton()
        // await heirRequest.verifyHeirAcknowledgmentPageOpened(HomePage.UserInfo.username)
        await commonElements.clickOnAgreeButton()
        await heirRequest.verifyHeirStep1PageOpened()

        // Step - 1
        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
        await heirRequest.selectAgencyRelationToInheritor()
        await heirRequest.fillAgentIDUpdated(agencyInfo.idType,agencyInfo.id)
        await heirRequest.fillAgentDOB(agencyInfo.hijriDOB)
        await heirRequest.fillAgentMobileNumber('0512312312')
        await commonElements.clickCheckButton()
        await heirRequest.getClientInfo(agencyInfo.id)
        await heirRequest.selectAgencyType(agencyInfo.agencyType)
        await heirRequest.fillAgencyNumber(agencyInfo.agencyNumber)
        await commonElements.clickCheckButton()
        await heirRequest.verifyAgencySuccessMessage()
        await commonElements.clickSaveAndContinue()
        
        // Step -2 
        await heirRequest.clickFillDeceasedInfoButton()
        await heirRequest.fillValidDeceasedInfo()
        await heirRequest.clickCheckAndGetDeceasedInfo()
        await heirRequest.selectAgentRelationToInheritor(agencyInfo.agentRelationToInheritor)
        await heirRequest.selectHeirRelationToInheritor(agencyInfo.heirRelationToInheritor)
        await page.waitForTimeout(3000)
        await commonElements.clickSaveAndContinue()
        await heirRequest.verifyStep2AgentAndAgencySummery()
        await commonElements.clickSaveAndContinue()
        await heirRequest.selectInheritorOptionyByText(heirConstants.relationToInheritor)
        await page.waitForTimeout(1000)
        await commonElements.clickSaveAndContinue()
        await page.waitForTimeout(1000)
        await commonElements.clickSaveAndContinue()

        
        // Step -3 
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveFather)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveFatherOfFather)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveFatherOfFatherOfFather)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMother)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfMother)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfFather)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfMotherOfMother)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfMotherOfFather)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.aliveMotherOfFatherOfFather)
        await heirRequest.checkYesAnswerForQuestion(heirQuestions.wasMarried)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.divorcedpregnantWife)
        await heirRequest.fillNumberOfHeir(heirRequest.numberOfWifes, heirRequest.firstHeirList[3].value)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.hasPregnantWife)
        await heirRequest.fillNumberOfHeir(heirRequest.numberOfSons, heirRequest.firstHeirList[4].value)
        await heirRequest.fillNumberOfHeir(heirRequest.numberOfDaughters, heirRequest.firstHeirList[5].value)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.hasPregnantWife)
        await heirRequest.clickCaluclateHeirButton()
        await page.waitForTimeout(1000)
        await commonElements.clickSaveAndContinue()

        // Step - 4
        await heirRequest.clickAddHeirButton()
        await heirRequest.selectHeirIDType(heirsInfo[2].idType)
        await heirRequest.fillHeirDOB(heirsInfo[2].hijriDOB)
        await heirRequest.fillIdNumber(heirsInfo[2].id)
        await heirRequest.clickCheckAndGetHeirInfo()
        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
        await heirRequest.selectRelationToDeceased(heirsInfo[2].relation)
        await commonElements.clickAddButton()
        await commonElements.clickSaveAndContinue()

      // Step - 5
      await heirRequest.fillWitnessDOB(firstWitneesInfo.hijriDOB)
      await heirRequest.selectIDType(firstWitneesInfo.idType)
      await heirRequest.fillWitnessIdNumber(firstWitneesInfo.id)
      await heirRequest.selectInheritorOptionyByText("العم الشقيق")
      await heirRequest.clickonMobileField()
      await heirRequest.fillMobileNumber("0512121200")
      await heirRequest.clickCheckButton()
      await heirRequest.getWitnessInfo()
      await heirRequest.fillWitnessDOB(secondWitneesInfo.hijriDOB)
      await heirRequest.clickonMobileField()
      await heirRequest.fillMobileNumber("0512121210")
      await heirRequest.selectIDType(secondWitneesInfo.idType)
      await heirRequest.fillWitnessIdNumber(secondWitneesInfo.id)
      await heirRequest.selectInheritorOptionyByText("الخال لأم")
      await heirRequest.clickCheckButton()
      await heirRequest.getWitnessInfo()
      await commonElements.clickSaveAndContinue()
      await heirRequest.verifyReviewRequestStepOpened()

      // Step - 6
      await heirRequest.verifyReviewRequestStepOpened()
      await commonElements.clickSaveAndContinue()
      await commonElements.fillOTP("123456")
      await commonElements.clickCheckButton()
      await heirRequest.getRequestTawtheeqID()
      await heirRequest.clickShowDetailsButton()
      await heirRequest.verifyRequestDetails()
      await heirRequest.logoutUser(page)
    })

    test.afterEach(async ({ page }) => {
        await page.close()
    })

});

test('Supervisor Approval', async ({ }) => {
    // Create a request context
    const apiRequest: APIRequestContext = await request.newContext();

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
    await page.waitForTimeout(300000);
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



// test('Auditor Approval', async ({ request }) => {
//     const deceasedInfoId = Number(deceasedInfo.id);
//     const apiUrl = `https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/update_auditor_status/${deceasedInfoId}/`;

//     console.log(`Making request to: ${apiUrl}`);

//     const response = await request.post(apiUrl, {
//         headers: {
//             'source-key': '9223d30d41a94d15a02b5506441e8d03',
//             'Content-Type': 'application/json',
//             'Cookie': 'MOJi=1107468810.6007.0000'
//         },
//         data: { status: 'approved' }
//     });

//     console.log(`Response Status: ${response.status()}`);
//     console.log(`Response Body: ${await response.text()}`);

//     // Fail the test if response is not 200
//     expect(response.status(), `API returned error: ${await response.text()}`).toBe(200);
// });







