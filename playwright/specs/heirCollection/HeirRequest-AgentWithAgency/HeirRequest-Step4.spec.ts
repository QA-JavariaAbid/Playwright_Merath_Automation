import { test } from '../../../fixtures/heirRequest.fixture';
import HomePage from '../../../pages/homepage/homePage.page';
import HeirRequest from '../../../pages/electronicServices/heirRequest.page';
import CommonElements from '../../../pages/commonElements.page';
import {DataGenerator} from '../../../pages/utils/random.data'
import { agency_HeirsInfo } from '../../../constants/testData/agencyInfo.text';
import { heirQuestions } from '../../../constants/testData/heirsQuestions.text';

test.describe('Agent - Heirs application Step 4', () => {
   
    test('QA-TC-832: [Heirs application-Agency- step 4] - Add all heirs manually and check the heirs list', async ({page, loginAsAgency, asAgencyStartHeirRequest, agreeHeirRequestAcknowledgment,asAgencyCompleteHeirRequestStep1, asAgencyCompleteHeirRequestStep2, completeHeirRequestStep3}) => {
        const heirRequest: HeirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page)
    
        await heirRequest.clickFillHeirsInfoButton()
        await heirRequest.checkNumberOfAddedHeirs(1)

        for (const heir of agency_HeirsInfo) {
            await heirRequest.clickAddHeirButton()
            
            await heirRequest.selectHeirIDType(heir.idType)
            await heirRequest.fillIdNumber(heir.id)
            await heirRequest.fillHeirDOB(heir.hijriDOB)
            await commonElements.clickCheckAndContinueButton()

            await heirRequest.validateHeirInfo(heir)
            await heirRequest.fillMobileNumber(await DataGenerator.testgetNumber())
            await heirRequest.selectRelationToDeceased(heir.relation)
            await heirRequest.checkWifeExtraField(heir)

            await commonElements.clickAddButton()
            await page.waitForTimeout(500)
            await heirRequest.checkNewHeirRecord()
        }

        await heirRequest.checkNumberOfAddedHeirs(agency_HeirsInfo.length + 1)
        await commonElements.clickSaveAndContinue()
        await heirRequest.verifyStep5PageOpened()

    })


    test('QA-TC-834: Check the information of the heir/client and the info of the applicant when he is also an heir', async({page, loginAsAgency, asAgencyStartHeirRequest, agreeHeirRequestAcknowledgment,asAgencyCompleteHeirRequestStep1}) => {
        const heirRequest = new HeirRequest(page)
        const commonElements = new CommonElements(page)

        //Complete Step 2 and make sure the applicant is an heir
        await heirRequest.clickFillDeceasedInfoButton()
        await heirRequest.fillValidDeceasedInfo()
        await heirRequest.clickCheckAndGetDeceasedInfo()
        await heirRequest.selectAgentRelationToInheritor("ابن")
        await heirRequest.selectHeirRelationToInheritor("ابن")

        await commonElements.clickSaveAndContinue()
        await page.waitForTimeout(1000)
        await commonElements.clickSaveAndContinue()


        //Complete Step 3 and make sure the applicant is an heir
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
        await heirRequest.fillNumberOfHeir(heirRequest.numberOfSons,"2")
        await heirRequest.fillNumberOfHeir(heirRequest.numberOfDaughters, "1")
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.hasPregnantWife)
        await heirRequest.checkNoAnswerForQuestion(heirQuestions.divorcedpregnantWife)
  
        await heirRequest.clickCaluclateHeirButton()
        await commonElements.clickSaveAndContinue()

        //Check Step 4
        await heirRequest.clickFillHeirsInfoButton()
        await heirRequest.checkNumberOfAddedHeirs(2)
        // await heirRequest.checkHeirAgentRecord(HomePage.UserInfo)
        await heirRequest.checkHeirClientRecord(HeirRequest.clientInfo)
      
    })


    test.afterEach(async ({ page }) => {
        await page.close()
    })

})