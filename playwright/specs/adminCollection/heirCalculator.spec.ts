import test from '@playwright/test';
import HeirCalculator from '../../pages/admin/heirCalculator.page';
import { deceasedData, heirInfo } from '../../constants/testData/heirCalculatorData.text';
import { credentials } from '../../constants/credentails';
import NafithLoginPage from '../../pages/utils/nafithLogin.page';

let inheritanceId: string
let submittedId: string
let heirListId: string

test.describe.skip('Admin - Heirs calculator API testing', () => {

    test('Setting the objects for heirs calculator API and checking the Request Logger data', async ({ page }) => {
        const heirCalculator = new HeirCalculator(page)
        const nafithLoginPage = new NafithLoginPage(page)

        await page.goto(`${process.env.TRKT_BE_ADMIN_URL}`);
        await nafithLoginPage.loginAsAdminWithCredentials(credentials.Admin.username,credentials.Admin.password)
 
        inheritanceId = await heirCalculator.addNewInheritance(deceasedData);
        submittedId = await heirCalculator.addSubmittedRequest()
        heirListId = await heirCalculator.addHierList()
      
        console.log('inheritanceId: ' + inheritanceId)
        console.log('heirListId: ' + heirListId)
        console.log('submittedId: ' + submittedId)

        for (const item of heirInfo){
            const id = await heirCalculator.addNewHeir(item.relation, item.is_wife_pregnant)
            item.heirId = id
        };
          
        await heirCalculator.setIsMockFlagToFalse()
        await heirCalculator.approveInheritanceAPI()

        await heirCalculator.checkInheritanceStatusIs(heirCalculator.approvedStatus)
        await heirCalculator.checkSubmittedRequestStatusIs(heirCalculator.approvedStatus)
        
        await heirCalculator.checkRequestLogger(heirInfo)  
        await heirCalculator.checkHeirsShare(heirInfo)
      });

        
    test.afterEach(async ({ page }) => {
      await page.close()
  })
})

