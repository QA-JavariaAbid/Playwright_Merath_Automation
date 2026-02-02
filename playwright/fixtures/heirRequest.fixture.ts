import { test as base } from '@playwright/test';
import HeirRequest from '../pages/electronicServices/heirRequest.page';
import LandingPage from '../pages/landingPage.page';
import NafithLoginPage from '../pages/utils/nafithLogin.page';
import HomePage from '../pages/homepage/homePage.page';
import ElectronicServices from '../pages/electronicServices/electronicServices.page';
import { credentials } from '../constants/credentails';
import CommonElements from '../pages/commonElements.page';
import { DataGenerator } from '../pages/utils/random.data';
import { heirConstants } from '../constants/testData/heirRequest.text';
import { heirQuestions } from '../constants/testData/heirsQuestions.text';
import { heirsInfo } from '../constants/testData/step4-HiersInfo.text';
import { firstWitneesInfo, secondWitneesInfo } from '../constants/testData/WitnessesInfo.text';
import { agency_HeirsInfo, agencyInfo } from '../constants/testData/agencyInfo.text';

type MyFixtures = {
    loginAsHeir: any
    startHeirRequestService: HeirRequest,
    agreeHeirRequestAcknowledgment: HeirRequest,
    completeHeirRequestStep1: any
    completeHeirRequestStep2: any
    completeHeirRequestStep3: any
    saveRequestAsDraft:  any
    proceedWithDraftRequest: any
    deleteDraftRequest: any
    completeHeirRequestStep4: any
    completeHeirRequestStep5: any
    loginAsAgency: any
    asAgencyStartHeirRequest: any
    asAgencyCompleteHeirRequestStep1: any
    asAgencyCompleteHeirRequestStep2: any
    asAgencyCompleteHeirRequestStep4: any
    
  };


export const test = base.extend<MyFixtures>({
  loginAsHeir:  async ({ page }, use) => {
    const landingPage = new LandingPage(page);
    const nafithLoginPage = new NafithLoginPage(page);
    const homePage = new HomePage(page);

    await landingPage.open();
    await landingPage.clickLoginbuttonLandingPage();
    await nafithLoginPage.clickNafathLoginButton();
    await nafithLoginPage.loginWithCredentials(credentials.Najiz03.username,credentials.Najiz03.password)
    // await homePage.setUserInfo(); // Disabled to avoid waitForResponse timeout
    await homePage.verifyHomepageAfterLogin();

    await use();
  }, 
  startHeirRequestService:  async ({ page }, use) => {
  
        const heirRequest: HeirRequest = new HeirRequest(page);
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const eservices = new ElectronicServices(page);

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Najiz03.username,credentials.Najiz03.password)
        // await homePage.setUserInfo(); // Disabled to avoid waitForResponse timeout
        await homePage.verifyHomepageAfterLogin();
    
        await eservices.openElectronicServicesPage();
        await eservices.openHeirServiceDetails();
        await use(heirRequest);
        
    },

    agreeHeirRequestAcknowledgment: async ({ page }, use) => {
        const heirRequest: HeirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page)

        await heirRequest.clickOnStartServiceButton()
        await heirRequest.clickOnProceedToHeirRequest()
        await commonElements.clickOnAgreeButton()
        await heirRequest.verifyHeirStep1PageOpened()
        await use(heirRequest);
    },
    completeHeirRequestStep1: async ({ page }, use) => {
      const heirRequest: HeirRequest = new HeirRequest(page);
      const commonElements = new CommonElements(page)
 
      await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
      await heirRequest.selectByHimselfRelationToInheritor()
      await commonElements.clickSaveAndContinue()
      await heirRequest.verifyStep1SummeryPageOpened()
      await commonElements.clickSaveAndContinue()
      await use('');
    },
    completeHeirRequestStep2: async ({ page }, use) => {
      const heirRequest: HeirRequest = new HeirRequest(page);
      const commonElements = new CommonElements(page)
 
      await heirRequest.clickFillDeceasedInfoButton()
      await heirRequest.fillValidDeceasedInfo()
      await heirRequest.clickCheckAndGetDeceasedInfo()
      await heirRequest.selectInheritorOptionyByText(heirConstants.relationToInheritor)
      await commonElements.clickSaveAndContinue()
      await page.waitForTimeout(1000);
      await commonElements.clickSaveAndContinue()
      await use(heirRequest);
    },
    completeHeirRequestStep3: async ({ page }, use) => {
      const heirRequest: HeirRequest = new HeirRequest(page);
      const commonElements = new CommonElements(page)
 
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
      await heirRequest.fillNumberOfHeir(heirRequest.numberOfWifes, "1")
      await heirRequest.fillNumberOfHeir(heirRequest.numberOfSons,"1")
      await heirRequest.fillNumberOfHeir(heirRequest.numberOfDaughters, "1")
      await heirRequest.checkNoAnswerForQuestion(heirQuestions.hasPregnantWife)
      await heirRequest.checkNoAnswerForQuestion(heirQuestions.divorcedpregnantWife)

      
      await heirRequest.clickCaluclateHeirButton()
      await commonElements.clickSaveAndContinue()
      await use('');
    },
    saveRequestAsDraft: async ({ page }, use) => {
      const heirRequest: HeirRequest = new HeirRequest(page);
      await heirRequest.clickSaveAsDraft()
      await use('');
    },
    proceedWithDraftRequest: async ({ page }, use) => {
      const homePage = new HomePage(page)
      await homePage.clickProceedRequest()
      await use('');
    },
    deleteDraftRequest: async ({ page }, use) => {
      const homePage = new HomePage(page)
      const commonElements = new CommonElements(page)

      await homePage.deleteDraftRequest()
      await commonElements.fillOTP("123456")
      await commonElements.clickCheckButton()
      await commonElements.clickBackButton()
      await use('');
    },
    completeHeirRequestStep4: async ({ page }, use) => {
      const heirRequest: HeirRequest = new HeirRequest(page);
      const commonElements = new CommonElements(page)
      
      
      await heirRequest.clickFillHeirsInfoButton()
      
      for (const heir of heirsInfo) {

        await heirRequest.clickAddHeirButton()
        
        await heirRequest.selectHeirIDType(heir.idType)
        await heirRequest.fillIdNumber(heir.id)
        await heirRequest.fillHeirDOB(heir.hijriDOB)
        await commonElements.clickCheckAndContinueButton()

        await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
        await heirRequest.selectRelationToDeceased(heir.relation)
        await heirRequest.checkWifeExtraField(heir)

        await commonElements.clickAddButton()
        await page.waitForTimeout(200)
      }

      await heirRequest.checkNumberOfAddedHeirs(heirsInfo.length + 1)
      await commonElements.clickSaveAndContinue()
    
      await use('');
    },
    completeHeirRequestStep5: async ({ page }, use) => {
      const heirRequest: HeirRequest = new HeirRequest(page);
      const commonElements = new CommonElements(page)
      
      await heirRequest.waitUntilCheckButtonVisible()

        await heirRequest.fillWitnessDOB(firstWitneesInfo.hijriDOB)
        await heirRequest.selectIDType(firstWitneesInfo.idType)
        await heirRequest.fillWitnessIdNumber(firstWitneesInfo.id)
        await heirRequest.selectInheritorOptionyByText("العم الشقيق")    
        await heirRequest.fillMobileNumber("0512121200")
        await heirRequest.clickCheckButton()
        await heirRequest.getWitnessInfo()
        commonElements.verifySuccessMessage("تم التحقق من البيانات بنجاح")

        //************************************************************/
        await heirRequest.fillWitnessDOB(secondWitneesInfo.hijriDOB)
        await heirRequest.clickonMobileField()
        await heirRequest.fillMobileNumber("0512121210")
        await heirRequest.selectIDType(secondWitneesInfo.idType)
        await heirRequest.fillWitnessIdNumber(secondWitneesInfo.id)
        await heirRequest.selectInheritorOptionyByText("الخال لأم")    
        await heirRequest.clickCheckButton()
        await heirRequest.getWitnessInfo()
        commonElements.verifySuccessMessage("تم التحقق من البيانات بنجاح")

        await commonElements.clickSaveAndContinue()
      await use('');
    },
    loginAsAgency:  async ({ page }, use) => {
      const heirRequest: HeirRequest = new HeirRequest(page);
        const landingPage = new LandingPage(page);
        const nafithLoginPage = new NafithLoginPage(page);
        const homePage = new HomePage(page);
        const eservices = new ElectronicServices(page);

        await landingPage.open();
        await landingPage.clickLoginbuttonLandingPage();
        await nafithLoginPage.clickNafathLoginButton();
        await nafithLoginPage.loginWithCredentials(credentials.Najiz08.username,credentials.Najiz08.password)
        // await homePage.setUserInfo(); // Disabled to avoid waitForResponse timeout
        await homePage.verifyHomepageAfterLogin();
    
        await eservices.openElectronicServicesPage();
        await eservices.openHeirServiceDetails();
        await use(heirRequest);
    },
    asAgencyStartHeirRequest:  async ({ page }, use) => {
      const eservices = new ElectronicServices(page);

      await eservices.openElectronicServicesPage();
      await eservices.openHeirServiceDetails();
      await use('');
  },
    asAgencyCompleteHeirRequestStep1: async ({ page }, use) => {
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
      await heirRequest.fillAgencyNumber(agencyInfo.agencyNumber)
      await commonElements.clickCheckButton()
      await heirRequest.getAgencyInfo()
      await heirRequest.verifyAgencySuccessMessage()
      await commonElements.clickSaveAndContinue()
      
    await use('');
  },
  asAgencyCompleteHeirRequestStep2: async ({ page }, use) => {
    const heirRequest: HeirRequest = new HeirRequest(page);
    const commonElements = new CommonElements(page)

    await heirRequest.clickFillDeceasedInfoButton()
    await heirRequest.fillValidDeceasedInfo()
    await heirRequest.clickCheckAndGetDeceasedInfo()
    await heirRequest.selectAgentRelationToInheritor(agencyInfo.agentRelationToInheritor)
    await heirRequest.selectHeirRelationToInheritor(agencyInfo.heirRelationToInheritor)

    await commonElements.clickSaveAndContinue()
    await page.waitForTimeout(1000);
    await commonElements.clickSaveAndContinue()
    await use('');
  },
  asAgencyCompleteHeirRequestStep4: async ({ page }, use) => {
    const heirRequest: HeirRequest = new HeirRequest(page);
    const commonElements = new CommonElements(page)
    
    await heirRequest.clickFillHeirsInfoButton()
    
    for (const heir of agency_HeirsInfo) {

      await heirRequest.clickAddHeirButton()
      
      await heirRequest.selectHeirIDType(heir.idType)
      await heirRequest.fillIdNumber(heir.id)
      await heirRequest.fillHeirDOB(heir.hijriDOB)
      await commonElements.clickCheckAndContinueButton()

      await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
      await heirRequest.selectRelationToDeceased(heir.relation)
      await heirRequest.checkWifeExtraField(heir)

      await commonElements.clickAddButton()
      await page.waitForTimeout(200)
    }

    await heirRequest.checkNumberOfAddedHeirs(agency_HeirsInfo.length + 1)
    await commonElements.clickSaveAndContinue()
  
    await use('');
  },
  });