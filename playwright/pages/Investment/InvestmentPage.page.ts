import { Page, Locator} from "playwright";
import { expect } from "playwright/test";
import { generalLocatorsConstants } from "../../constants/locatorData/generalLocator.text";
import { credentials } from "../../constants/credentails"

const fs = require('fs');

export default class RequestPage {
    private readonly page: Page;
    public readonly logOut: Locator;

    constructor(page: Page) {
        this.page = page;
        this.logOut = page.locator('div.font-bold.text-new-primary-80.cursor-pointer:text("خروج")');

    }

    // Logout Functionality 
    async logout(){
        await expect(this.logOut).toBeVisible();
        await this.logOut.click();
    }

    async gotoRequestPage() {
        const requestTab = await this.page.locator(generalLocatorsConstants.requestPage);

        await requestTab.waitFor({ state: 'visible', timeout: 5000 });
    
        if (await requestTab.isVisible()) {
            await requestTab.first().click();
            await this.page.waitForLoadState('domcontentloaded'); // Ensure page loads
            console.log("Successfully navigated to Request Page");
        } else {
            console.log("Request tab is not visible");
            throw new Error("Request tab is not visible, test failed.");
        }
    }
    

    async searchForRequest(requestNumber: string) {
        await this.page.waitForSelector(generalLocatorsConstants.searchInput, { state: 'attached', timeout: 10000 });

        if (await this.page.locator(generalLocatorsConstants.searchInput).isVisible()) {
            await this.page.locator(generalLocatorsConstants.searchInput).fill(requestNumber);
            await this.page.waitForTimeout(1000)
            await expect(this.page.locator(generalLocatorsConstants.requestID).nth(0)).toHaveText(requestNumber);
            console.log("Request Number: ", await this.page.locator(generalLocatorsConstants.requestID).first().innerText())
        } else {
            console.log("Search field is not visible")
        }
    }

    async viewRequestDetails() {
        await this.page.waitForSelector(generalLocatorsConstants.requestDetailsButton);
        // await this.page.locator(generalLocatorsConstants.requestDetailsButton).first().click();
        await this.page.locator(generalLocatorsConstants.requestDetailsButton).click();
        console.log("Clicked on View Request Details Button");
    }

    async verifyRequestPageTitle() {
        await expect(this.page.locator(generalLocatorsConstants.requestDetailsPageTitle)).toHaveText("تفاصيل الطلب");
    }

    async goToInheritanceInventory() {
        const inheritanceInventoryTab = await this.page.locator(generalLocatorsConstants.inheritanceInventoryTab)
        await inheritanceInventoryTab.click()
    }

    async goToEstateInventory() {
        const estateInventoryTab = await this.page.locator(generalLocatorsConstants.estateInventoryTab)
        await estateInventoryTab.click()
    }
    
    async goToDivisionEstate() {
        const divisionEstateTab = await this.page.locator(generalLocatorsConstants.estateDivisionTab)
        await divisionEstateTab.click()
    }
    async verifyRequestDetails() {
        const deceasedNameParentDiv = await this.page.locator('body > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1)')
        deceasedNameParentDiv.isVisible()
        const deceasedName = await deceasedNameParentDiv.locator('.text-xs.font-bold.text-new-primary-shades.truncate')
    }

}






