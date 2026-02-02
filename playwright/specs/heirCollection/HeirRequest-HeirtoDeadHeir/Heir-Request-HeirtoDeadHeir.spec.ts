import { test } from '../../../fixtures/heirRequest.fixture';
import { expect, request } from '@playwright/test';
import HomePage from '../../../pages/homepage/homePage.page';
import HeirRequest from '../../../pages/electronicServices/heirRequest.page';
import CommonElements from '../../../pages/commonElements.page';
import { heirConstants } from '../../../constants/testData/heirRequest.text';
import { heirQuestions } from '../../../constants/testData/heirsQuestions.text';
import {  heirsInfo, deadHeirInfo } from '../../../constants/testData/step4-HiersInfo.text';
import { DataGenerator } from '../../../pages/utils/random.data';
import { firstWitneesInfo, invalidWitneesInfo, secondWitneesInfo } from '../../../constants/testData/WitnessesInfo.text';
import WitnessApproval from '../../../pages/ApprovalWorkflows/WitnessApproval.page';
import { credentials } from '../../../constants/credentails';



// import DJango from '../../pages/DJango.page';


test.describe('Heirs Request Creation - By Heir to Dead Heir', () => {

    test('Verify Request Creation via DeadHeir', async ({ startHeirRequestService, page }) => {
        const heirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page)
        const witnessApproval = new WitnessApproval(page);
        
        // Step - 0 
        console.log('Step - 0 - Start Heir Service Details');
        await heirRequest.verifyHeirServiceDetailsOpened()
        await heirRequest.clickOnStartServiceButton()
        // await heirRequest.verifyHeirAcknowledgmentPageOpened(HomePage.UserInfo.username)
        await commonElements.clickOnAgreeButton()
        await heirRequest.verifyHeirStep1PageOpened()
        console.log('Step - 0 - Completed.');

        // Step - 1
        console.log('Step - 1 - Enter Applicant Information');
        // await heirRequest.verifyUserInfo(HomePage.UserInfo)
        await commonElements.clickSaveAndContinue()
        await heirRequest.verifyStep1RequiredFields()
        await heirRequest.fillMobileNumber('0519098767')
        await heirRequest.selectByHeirtoDeadHeirRelationToInheritor()
        await commonElements.clickCheckButton()
        await heirRequest.verifyDeadHeirStep1RequiredFields()
        await heirRequest.fillValidPrimaryHeirInfo()
        await commonElements.clickCheckButton()
        await commonElements.clickSaveAndContinue()
      await heirRequest.uploadprimaryHeirDeathCertificate()

        console.log('Step - 1 - Completed');

         // Step -2 
                console.log('Step - 2 - Inheritors Information');
                await heirRequest.fillValidDeceasedInfo()
                await heirRequest.clickCheckAndGetDeceasedInfo()
                await heirRequest.selectInheritorOptionyByText(heirConstants.relationToInheritor)
                await page.waitForTimeout(1000)
                await commonElements.clickSaveAndContinue()
                await page.waitForTimeout(1000)
                await commonElements.clickSaveAndContinue()
                console.log('Step - 2 - Completed');
        
                // Step -3 
                console.log('Step - 3 - Answer Heirs Questions to determine heirs');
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
                await heirRequest.clickCaluclateHeirButton()
                await page.waitForTimeout(1000)
                await commonElements.clickSaveAndContinue()
                console.log('Step - 3 - Completed');
        
                // Step - 4
                console.log('Step - 4 - Add Heirs Information');
                await heirRequest.clickAddHeirButton()
                await heirRequest.fillHeirDOB(heirsInfo[2].hijriDOB)
                await heirRequest.selectHeirIDType(heirsInfo[2].idType)
                await heirRequest.fillIdNumber(heirsInfo[2].id)
                await heirRequest.clickCheckAndGetHeirInfo()
                await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
                await heirRequest.selectRelationToDeceased(heirsInfo[2].relation)
                await commonElements.clickAddButton()
                await commonElements.clickSaveAndContinue()
                console.log('Step - 4 - Completed');
        
                // Step - 5
                console.log('Step - 5 - Add Witness Information');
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
                console.log('Step - 5 - Completed');
        
                // Step - 6
                console.log('Step - 6 - Review and Submit');
                await heirRequest.verifyReviewRequestStepOpened()
                await commonElements.clickSaveAndContinue()
                await commonElements.fillOTP("123456")
                await commonElements.clickCheckButton()
                await heirRequest.getRequestTawtheeqID()
                await heirRequest.clickShowDetailsButton()
                await heirRequest.verifyRequestDetails()
                await heirRequest.logoutUser(page)
                console.log('Step - 6 - Completed');
            })
        
            test.afterEach(async ({ page }) => {
                await page.close()
            })
        
        });
        
        // test('Supervisor Approval', async ({ }) => {
        //     // Create a request context
        //     const apiRequest = await request.newContext();
        
        //     // Send the POST request
        //     const response = await apiRequest.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/inheritance-webhook/', {
        //         headers: {
        //             'Content-Type': 'application/json',
        //             'Cookie': 'MOJi=1090691594.6007.0000'
        //         },
        //         data: {
        //             request_number: Number(credentials.tawtheeqRequestID.tawthereqID),
        //             identity_id: Number(deadHeirInfo.id),
        //             action_id: 3
        //         }
        //     });
        
        //     // Log the response status and body
        //     console.log(`Response Status: ${response.status()}`);
        //     console.log(`Response Body: ${await response.text()}`);
        
        //     // Optional: Assert the response status
        //     expect(response.status()).toBe(200); // Change based on expected status
        // });
        
        
        
        // test('Witness Approval', async ({ page }) => {
        
        //     const witnessApproval = new WitnessApproval(page);
        //     // await witnessApproval.sendInheritanceWebhook();
        //     await witnessApproval.witnessApproval(page);
        //     await page.waitForTimeout(300000);
        // });
        
        // test('Qatibul-Al-Adal Approval', async ({ }) => {
        //     // Create a request context
        //     const apiRequest = await request.newContext();
        
        //     // Send the POST request
        //     const response = await apiRequest.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/inheritance-webhook/', {
        //         headers: {
        //             'Content-Type': 'application/json',
        //             'Cookie': 'MOJi=1090691594.6007.0000'
        //         },
        //         data: {
        //             request_number: Number(credentials.tawtheeqRequestID.tawthereqID),
        //             identity_id: Number(deadHeirInfo.id),
        //             action_id: 5
        //         }
        //     });
        
        //     // Log the response status and body
        //     console.log(`Response Status: ${response.status()}`);
        //     console.log(`Response Body: ${await response.text()}`);
        
        //     // Optional: Assert the response status
        //     expect(response.status()).toBe(200); // Change based on expected status
        // });
        
        // test.describe('Estate Inventory End to End Flow', () => {
        //     test('TRKT-TC-12: End-to-End Flow for Initiating Estate List Request of Inheritance Inventory Service ”اصدار حصر تركة”', async ({ browser }) => {
        
        //         // Create a new browser context
        //         const context = await browser.newContext();
        //         const page = await context.newPage();
        
        //         //Instantiate necessary page objects
        //         const landingPage = new LandingPage(page);
        //         const nafithLoginPage = new NafithLoginPage(page);
        //         const homePage = new HomePage(page);
        //         const estateInventory = new EstateInventory(page);
        
        //         // Viewport is automatically maximized via global configuration
        
        //         // Steps for Inheritance Inventory Service
        //         await landingPage.open();
        //         await landingPage.clickLoginbuttonLandingPage();
        //         await nafithLoginPage.clickNafathLoginButton();
        //         await nafithLoginPage.loginWithCredentials(credentials.Najiz03.username, credentials.Najiz03.password);
        //         await homePage.verifyHomepageAfterLogin();
        //         await page.waitForTimeout(10000);
        
        //         await estateInventory.electronicService();
        //         await estateInventory.verifyElectronicServiceDetails();
        //         await estateInventory.deceasedInformation(page);
        //         await estateInventory.startestateInventory();
        //         await estateInventory.copyIDNumber();
        
        //         // // Open any request via Request No 
        //         await estateInventory.openSubmittedRequest(page)
        
        
        //         await estateInventory.EstateInventoryAssets();
        //         // Auditor Status
        //         const apiRequestContext = await request.newContext();
        //         await estateInventory.updateAuditorStatus(apiRequestContext, deceasedInfo);
        //         // Auditor Status
        //         await page.waitForTimeout(5000);
        
        //         // Extract the inheritance ID
        //         await estateInventory.ExtractInheritance(page);
        
        //         // Retrieve the extracted inheritance ID
        //         const inheritanceId = credentials.InheritanceDetails.inheritanceId;
        
        //         if (!inheritanceId) {
        //             console.error('Inheritance ID is not available. Test cannot proceed.');
        //             await page.close();
        //             return;
        //         }
        
        //         // Django portal handling in a new tab
        //         const djangoPage = await context.newPage();
        
        //         //Open a new page for Django
        //         const django = new EstateInventory(djangoPage);
        //         await django.openDjango(djangoPage); // Call openDjango
        //         await django.djangoLogin(djangoPage);
        //         await django.openEstateList(djangoPage);
        //         await django.searchInheritance(djangoPage);
        //         await django.extractEstateListID(djangoPage);
        //         await django.openHeirList(djangoPage);
        //         await django.searchInheritance(djangoPage);
        //         await django.extractHeirListID(djangoPage);
        //         await django.openInquiry(djangoPage);
        //         await django.openDepositInquiry();
        //         await django.openBankInquiry();
        //         await django.openInvestmentInquiry();
        //         // await django.openCommandmentsInquiry();
        //         await django.openCommercialInquiry();
        //         await estateInventory.BankAccountCallBack();
        //         await estateInventory.InvestmentAccountCallBack();
        //         await estateInventory.initiateEstateDivision();
        //         await estateInventory.returnToMerathPortal(page);
        //         await estateInventory.startCashDivision(page);
        //         await estateInventory.approveCashDivision(page);
        
        //         const processedHeirIds = new Set<string>(["1059608891"]);
        //         const matchedHeirs = getHeirCredentials(processedHeirIds); // Returns properly typed credentials
        //         for (const heir of matchedHeirs) {
        //             console.log(`Logging in as heir: ${heir.name}`);
        //             await landingPage.open();
        //             await landingPage.clickLoginbuttonLandingPage();
        //             await nafithLoginPage.clickNafathLoginButton();
        //             await nafithLoginPage.loginWithCredentials(heir.username, heir.password);
        //             await homePage.verifyHomepageAfterLogin();
        //             console.log(`Login successful for heir: ${heir.name}`);
        //             await page.waitForTimeout(10000);
        //         }
        //         await estateInventory.heirApproval(page);
        //     });
        
        //     test('TRKT-TC-13: Heir Inquiries Test Case', async ({ page, browser }) => {
        //         // Open a new page for Django
        //         const djangoPage = await browser.newPage();
        
        //         // Instantiate necessary page objects
        //         const landingPage = new LandingPage(page);
        //         const nafithLoginPage = new NafithLoginPage(page);
        //         const homePage = new HomePage(page);
        //         const estateInventory = new EstateInventory(page);
        //         const django = new EstateInventory(djangoPage);
        
        //         // Execute test steps
        //         await estateInventory.heirInquiries();
        //         await django.openDjango(djangoPage);
        //         await django.djangoLogin(djangoPage);
        //         await django.openHeirInquiries(djangoPage);
        //         await django.extractEstateDisvionID(djangoPage);
        //         await estateInventory.HeirBankRetrieving();
        
        //         // Close the Django page
        //         await djangoPage.close();
        //     });
        
        //     test('TRKT-TC-14 Verify that Heir can choose there bank accounts as primary.', async ({ page, browser }) => {
        
        //         const witnessApproval = new WitnessApproval(page);
        //         await witnessApproval.chooseHeirBank(page);
        //         await page.waitForTimeout(3000);
        
        //     });
        
        //     test('Verify EJada Billings API', async ({ page }) => {
        
        //         // Create a new browser context
        //         const estateInventory = new EstateInventory(page);
                
        //         // Get the EJada Billings Token
        //         await estateInventory.fetchBillingToken();
        
        //         // Tarika Fund Transfer Bank
        //         await estateInventory.sendTarikaFundTransferStatusBank();
        
        //         // Tarika Fund Transfer Investment
        //         await estateInventory.sendTarikaFundTransferStatusInvestment();
        
        //         // // Tarika Distribution Request
        //         // await estateInventory.sendTarikaDistributeRequest();
        
        //         // // Transfer Heir Result
        //         // await estateInventory.sendTransferHeirResult();
        
        //     });
        // });


