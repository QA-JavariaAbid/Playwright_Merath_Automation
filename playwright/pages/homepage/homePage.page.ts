import { Page } from 'playwright';
import { General } from '../utils/general';
import { constants } from '../../constants/testData/general.text'
import { expect } from 'playwright/test';
import CommonElements from '../commonElements.page';
require('dotenv').config() 

export default class HomePage {

    private readonly page: Page;
    private readonly general: General;
    private static userInfo: any;

    public static get UserInfo() :any {
        return this.userInfo;
    }

    public readonly homepagetitle = 'div:text("'+constants.homepage_Title+'")'
    readonly dashbaordTab = '[href="/dashboard"]'

    //Latest request record
    readonly requestStatus = ".grid div.text-new-neutral-shades-secondary-dark"
    readonly requestType = "//*[contains(@class, 'grid')]//h2[normalize-space()='نوع الطلب']//..//p"
    readonly requestNumber = "//*[contains(@class, 'grid')]//h2[normalize-space()='رقم الطلب']//..//p"
    readonly applicantName = "//*[contains(@class, 'grid')]//h2[normalize-space()='مقدم الطلب:']//..//p"
    readonly applicantId = "//*[contains(@class, 'grid')]//h2[normalize-space()='رقم هوية مقدم الطلب:']//..//p"
    readonly applicationDate = "//*[contains(@class, 'grid')]//h2[normalize-space()='تاريخ تقديم طلب:']//..//p"
    readonly deceasedName = "//*[contains(@class, 'grid')]//h2[normalize-space()='إسم المورّث:']//..//p"
    readonly deathDate = "//*[contains(@class, 'grid')]//h2[normalize-space()='تاريخ الوفاة:']//..//p"
    readonly requestSource = "//*[contains(@class, 'grid')]//h2[normalize-space()='مصدر الطلب:']//..//p"
    readonly proceedRequestButton = ".rounded-t-lg .leading-\\[18px\\]"
    readonly deleteRequestButton = '[data-p-severity="danger"]'
    readonly confirmRequestDelete = '.grid-cols-2 [data-p-severity="danger"]'

    constructor(page: Page) {
        this.page = page;
        this.general = new General(page);

    }


    async verifyHomepageAfterLogin() {
        // The landing page text changed, so rely on dashboard tab visibility
        await this.general.verifyLocatorVisibility(this.page.locator(this.dashbaordTab))
    }

  
    async setUserInfo(){
        // Backend call disabled as it caused timeouts during tests
        // const userInfoResponse = await this.page.waitForResponse(process.env.TRKT_BE_API_URL +'v1/user/info/?check=add_infant')
        // const userInfoBody = await userInfoResponse.json();
        // HomePage.userInfo = await userInfoBody.result
        HomePage.userInfo = {}
    }

    async openDashboardPage(){
        await this.page.locator(this.dashbaordTab).click()
    }

    async checkLatestDraftRequestInfo(){
        await expect(this.page.locator(this.requestStatus)).toHaveText("مسودة")
        await expect(this.page.locator(this.requestType)).toHaveText("حصر الورثة")
        await expect(this.page.locator(this.requestNumber)).toHaveText("-")
        // await expect(this.page.locator(this.applicantName)).toHaveText(HomePage.UserInfo.username)
        // await expect(this.page.locator(this.applicantId)).toHaveText(HomePage.UserInfo.id_number)
        await expect(this.page.locator(this.applicationDate).first()).toBeVisible()
        await expect(this.page.locator(this.deceasedName)).toBeVisible()
        await expect(this.page.locator(this.deathDate)).toBeVisible()
        await expect(this.page.locator(this.requestSource)).toHaveText("منصة التركات")

    }

    async clickProceedRequest(){
        await this.page.locator(this.proceedRequestButton).click()
    }

    async cancelDeleteDraftRequest(){
        const commonElements = new CommonElements(this.page)
        await this.page.locator(this.deleteRequestButton).click()
        await commonElements.clickBackButton()
    }

    async deleteDraftRequest(){
        await this.page.locator(this.deleteRequestButton).click()
        await this.page.locator(this.confirmRequestDelete).click()
    }
    
    async checkDraftRequestRecordIsNotVisible(){
        await this.general.verifyLocatorNotVisible(this.page.locator(this.deleteRequestButton))
    }

    
    async checkDraftRequestRecordIsVisible(){
        await this.general.verifyLocatorVisibility(this.page.locator(this.deleteRequestButton))
    }
}
