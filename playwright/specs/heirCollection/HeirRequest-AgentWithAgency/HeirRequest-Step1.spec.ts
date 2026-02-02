import { test } from '../../../fixtures/heirRequest.fixture';
import HomePage from '../../../pages/homepage/homePage.page';
import HeirRequest from '../../../pages/electronicServices/heirRequest.page';
import CommonElements from '../../../pages/commonElements.page';
import {DataGenerator} from '../../../pages/utils/random.data'
import {agencyInfo, externalAgencyInfo } from '../../../constants/testData/agencyInfo.text';
import ElectronicServices from '../../../pages/electronicServices/electronicServices.page';
import LandingPage from '../../../pages/landingPage.page';
import NafithLoginPage from '../../../pages/utils/nafithLogin.page';

test.describe('Agent - Heirs application Step 1', () => {
   
    test('QA-TC-827:[Heirs application-Agency- step 1] - Verify Navigation to Main Applicant Information Page and the displayed client fields and validations', async ({loginAsAgency, asAgencyStartHeirRequest, agreeHeirRequestAcknowledgment, page}) => {
        const heirRequest = new HeirRequest(page)
        const commonElements = new CommonElements(page)
        let heirMobileNumber = await DataGenerator.testgetNumber()
        await heirRequest.fillMobileNumber(heirMobileNumber)
        await heirRequest.selectAgencyRelationToInheritor()

        await commonElements.clickCheckButton()
        await heirRequest.verifyAgentRequiredFields()

        await heirRequest.verifyAgentIdValidation()

        await heirRequest.fillAgentMobileNumber(heirMobileNumber)
        await commonElements.clickCheckButton()
        await heirRequest.verifyAgentInvalidMobileValidation("عذرًا، رقم الجوال المدخل غير صحيح يجب ألا يطابق رقم جوال مقدم الطلب")

    })


    test('QA-TC-828: [Heirs application-Agency- step 1] - Add client info and check the application summary page, and check the back action', async ({loginAsAgency, asAgencyStartHeirRequest, agreeHeirRequestAcknowledgment, page}) => {
        const heirRequest = new HeirRequest(page)
        const commonElements = new CommonElements(page)
         
        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
        await heirRequest.selectAgencyRelationToInheritor()

        await heirRequest.fillAgentID(agencyInfo.idType,agencyInfo.id)
        await heirRequest.fillAgentDOB(agencyInfo.hijriDOB)
        await heirRequest.fillAgentMobileNumber('0512312312')
        await commonElements.clickCheckButton()
        await heirRequest.getClientInfo(agencyInfo.id)
        
        // await heirRequest.verifyStep1SummeryPage(HomePage.UserInfo)
        await heirRequest.verifyStep1AgnetInfo(HeirRequest.clientInfo)

        await heirRequest.clickStep1BackArrow()
        await heirRequest.verifyBackConfirmationPopup()
        await commonElements.clickConfirmButton()
        // await heirRequest.verifyHeirAcknowledgmentPageOpened(HomePage.UserInfo.username)

    })

    
    test('QA-TC-829: [Heirs application-Agency- step 1]: Verify Internal Agency number validation and complete the application step', async ({loginAsAgency, asAgencyStartHeirRequest, agreeHeirRequestAcknowledgment, page}) => {
        const heirRequest = new HeirRequest(page)
        const commonElements = new CommonElements(page)
         
        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
        await heirRequest.selectAgencyRelationToInheritor()

        await heirRequest.fillAgentID(agencyInfo.idType,agencyInfo.id)
        await heirRequest.fillAgentDOB(agencyInfo.hijriDOB)
        await heirRequest.fillAgentMobileNumber('0512312312')
        await commonElements.clickCheckButton()
        await heirRequest.getClientInfo(agencyInfo.id)
        
        await heirRequest.selectAgencyType(agencyInfo.agencyType)
        await heirRequest.fillAgencyNumber("111")
        await commonElements.clickCheckButton()
        await commonElements.verifyPopupMessage("عفوا , لا يوجد وكالة بهذا الرقم")
        await commonElements.clickPopupBackButton()

        await heirRequest.fillAgencyNumber(agencyInfo.agencyNumber)
        await commonElements.clickCheckButton()
        await heirRequest.getAgencyInfo()
        await heirRequest.verifyAgencySuccessMessage()

        await heirRequest.verifyAgencyInfo(HeirRequest.agencyData)
        await commonElements.clickSaveAndContinue()

    })


    //This test skipped as we don't have External Agency data
    test.skip('QA-TC-830: [Heirs application-Agency- step 1] - Verify External Agency number validation', async ({page}) => {
        const heirRequest = new HeirRequest(page)
        const commonElements = new CommonElements(page)
        const eservices = new ElectronicServices(page);
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
  
        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(externalAgencyInfo.agentUsername, externalAgencyInfo.agentPassword)
        // await homePage.setUserInfo(); // Disabled to avoid waitForResponse timeout
        await homePage.verifyHomepageAfterLogin();

        await eservices.openElectronicServicesPage();
        await eservices.openHeirServiceDetails();
        await heirRequest.clickOnStartServiceButton()        
        await commonElements.clickOnAgreeButton()
        await heirRequest.verifyHeirStep1PageOpened()


        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
        await heirRequest.selectAgencyRelationToInheritor()

        await heirRequest.fillAgentID(externalAgencyInfo.idType,externalAgencyInfo.id)
        await heirRequest.fillAgentDOB(externalAgencyInfo.hijriDOB)
        await heirRequest.fillAgentMobileNumber('0512312312')
        await commonElements.clickCheckButton()
        await heirRequest.getClientInfo(externalAgencyInfo.id)
        
        await heirRequest.selectAgencyType(externalAgencyInfo.agencyType)
        await heirRequest.fillAgencyNumber(externalAgencyInfo.agencyNumber)
        await commonElements.clickCheckButton()
        await heirRequest.getAgencyInfo()
        await heirRequest.verifyExternalAgencySuccessMessage()

        await heirRequest.verifyAgencyInfo(HeirRequest.agencyData)

    })


    test.afterEach(async ({ page }) => {
        await page.close()
    })

})