import { test } from '../../../fixtures/heirRequest.fixture';
import HeirRequest from '../../../pages/electronicServices/heirRequest.page';
import CommonElements from '../../../pages/commonElements.page';

test.describe('Agent - Heirs application Step 6', () => {
   
    test('QA-TC-833: [Heirs application-Agency- step 6] - Review agent info section and submit the heir request form, then cancel the request', async ({page, loginAsAgency, asAgencyStartHeirRequest, agreeHeirRequestAcknowledgment,asAgencyCompleteHeirRequestStep1, asAgencyCompleteHeirRequestStep2, completeHeirRequestStep3, asAgencyCompleteHeirRequestStep4, completeHeirRequestStep5}) => {
        const heirRequest = new HeirRequest(page)
        const commonElements = new CommonElements(page)

        await heirRequest.verifyReviewRequestStepOpened()
        await heirRequest.reviewApplicantInfoSection()
        await heirRequest.reviewAgentInfoSection()

        await commonElements.clickSaveAndContinue()
        await commonElements.fillOTP("123456")
        await commonElements.clickCheckButton()
        await commonElements.verifyPopupMessage(" تم تقديم طلب حصر الورثة رقم: ")
        await heirRequest.getRequestTawtheeqID()
        await heirRequest.clickShowDetailsButton()
        await heirRequest.verifyRequestDetails()
        await heirRequest.cancelHeirRequest()
    })
  

    test.afterEach(async ({ page }) => {
        await page.close()
    })

})