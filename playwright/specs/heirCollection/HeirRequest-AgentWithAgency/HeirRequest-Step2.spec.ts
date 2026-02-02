import { test } from '../../../fixtures/heirRequest.fixture';
import HeirRequest from '../../../pages/electronicServices/heirRequest.page';
import CommonElements from '../../../pages/commonElements.page';
import {agencyInfo } from '../../../constants/testData/agencyInfo.text';

test.describe('Agent - Heirs application Step 2', () => {
    
    test('QA-TC-831: [Heirs application-Agency- step 2] - Complete deceased Information step and select agent and client relation with the inheritor', async ({page, loginAsAgency, asAgencyStartHeirRequest, agreeHeirRequestAcknowledgment,asAgencyCompleteHeirRequestStep1}) => {
        const heirRequest: HeirRequest = new HeirRequest(page);
        const commonElements = new CommonElements(page)
    
        await heirRequest.clickFillDeceasedInfoButton()
        await heirRequest.fillValidDeceasedInfo()
        await heirRequest.clickCheckAndGetDeceasedInfo()
        await heirRequest.selectAgentRelationToInheritor(agencyInfo.agentRelationToInheritor)
        await heirRequest.selectHeirRelationToInheritor(agencyInfo.heirRelationToInheritor)

        await commonElements.clickSaveAndContinue()
        await heirRequest.verifyStep2AgentAndAgencySummery()
        await commonElements.clickSaveAndContinue()

    })


     test('QA-TC-835: Validate Inheritor and Agent Relationship with Deceased',  async ({page, loginAsAgency, asAgencyStartHeirRequest, agreeHeirRequestAcknowledgment,asAgencyCompleteHeirRequestStep1}) => {
            const heirRequest = new HeirRequest(page)
            const commonElements = new CommonElements(page)
    
            await heirRequest.clickFillDeceasedInfoButton()
            await heirRequest.fillValidDeceasedInfo()
            await heirRequest.clickCheckAndGetDeceasedInfo()
            
            await commonElements.verifySaveAndContinueButtonIsDisabled()
            await heirRequest.verifyAgentHeirasSameRelationToInheritorValidation()
            await heirRequest.verifyAgentRelationToInheritorAgeValidation()
            await heirRequest.verifyHeirRelationToInheritorAgeValidation()    
        })
    

    test.afterEach(async ({ page }) => {
        await page.close()
    })

})