import { Page } from 'playwright';
import { generalLocatorsConstants } from '../constants/locatorData/generalLocator.text';
import { General } from './utils/general';

export default class CommonElements {

    private readonly page: Page;
    private readonly general: General;


    public readonly saveAndContinue = 'button[aria-label="'+ generalLocatorsConstants.saveAndContinue +'"]'
    readonly backButton = "button[aria-label='" + generalLocatorsConstants.back+"']"
    readonly popupBackButton = ".p-dialog-content button[aria-label='" + generalLocatorsConstants.back+"']"
    readonly popupMessage = '.p-dialog-content p'
    readonly successMessage = '.text-dialog-green'
    readonly confirmButton = 'button[aria-label="'+ generalLocatorsConstants.confirm+'"]'
    readonly spinner = '.p-progress-spinner-svg'
    readonly agreeButton = 'button[aria-label="'+ generalLocatorsConstants.agree +'"]'
    readonly disAgreeButton = '.p-button-danger'
    readonly checkAndContinueButton = "button[aria-label='" + generalLocatorsConstants.checkAndContinue+"']"
    readonly checkButton = "button[aria-label='" + generalLocatorsConstants.check+"']"
    readonly addButton = 'button[aria-label="'+ generalLocatorsConstants.add +'"]'
    readonly otpFields = '.p-inputotp-input'
    readonly yesButton = 'button[aria-label="'+ generalLocatorsConstants.yes +'"]'
    readonly cancelButton = 'button[aria-label="'+ generalLocatorsConstants.cancel +'"]'
    readonly continueButton = 'button[aria-label="'+ generalLocatorsConstants.continue +'"]'
    readonly iqrarnamaCheckbox = generalLocatorsConstants.iqrarnamaCheckbox

    constructor(page: Page) {
        this.page = page;
        this.general = new General(page)

    }

    async clickCancelButton() {
        await this.page.locator(this.cancelButton).click()
    }
    
    async clickSaveAndContinue(){
        // Wait for the button to become visible before clicking
        const button = this.page.locator(this.saveAndContinue);
        await button.waitFor({ state: 'visible' });

        // Click the button and wait for any potential navigation
        await Promise.all([
            button.click(),
            this.page.waitForLoadState('networkidle').catch(() => {})
        ]);

        // Ensure loading indicators are gone
        await this.waitUntilSpinnerIsInvisible();

    }


    async clickBackButton() {
        await this.page.locator(this.backButton).waitFor({state: 'attached'})
        await this.page.locator(this.backButton).click({force: true})    
    }

    async clickConfirmButton() {
        await this.page.locator(this.confirmButton).waitFor({state: 'attached'})
        await this.page.locator(this.confirmButton).click({force: true})    
    }

    
    async clickOnAgreeButton(){
        await this.page.locator(this.agreeButton).waitFor({state: 'attached'})
        await this.page.locator(this.agreeButton).click({force: true})
    }

    async clickOnDisAgreeButton(){
        await this.page.locator(this.disAgreeButton).waitFor({state: 'attached'})
        await this.page.locator(this.disAgreeButton).click({force: true})
    }
    
    async clickPopupBackButton() {
        await this.page.locator(this.popupBackButton).waitFor({state: 'attached'})
        await this.page.locator(this.popupBackButton).click({force: true})    
    }
    
    async verifySaveAndContinueButtonIsDisabled(){
        await this.general.verifyLocatorIsDisabled(this.saveAndContinue)

    }

    async waitUntilSpinnerIsInvisible(){
        await this.page.locator(this.spinner).waitFor({state:'hidden'})
    }

    async verifyPopupMessage(msg: string){
        await this.general.verifyLocatorVisibilityAndContainTextContent(this.page.locator(this.popupMessage), msg)
    }

    async clickOutSideField(){
        await this.page.click('body');
    }

    async clickCheckAndContinueButton() {
        await this.page.locator(this.checkAndContinueButton).click()
    }
    
    async clickAddButton() {
        await this.page.locator(this.addButton).click()
    }

    async clickIqrarnamaCheckbox() {
        const checkbox = this.page.locator(this.iqrarnamaCheckbox);
        await checkbox.waitFor({ state: 'visible' });
        await checkbox.click();
    }

    async clickCheckButton() {
        await this.page.locator(this.checkButton).click()
    }

    async fillOTP(otp: string){
        const otpInputs = await this.page.locator(this.otpFields);
        for (let i = 0; i < otp.length; i++) {
            await otpInputs.nth(i).fill(otp[i]);
        }
    }

    async clickYesButton() {
        await this.page.locator(this.yesButton).click()
 
    }
    
    async verifySuccessMessage(msg: string){
        await this.general.verifyLocatorVisibilityAndContainTextContent(this.page.locator(this.successMessage), msg)
    }

    async clickContinueButton() {
        await this.page.locator(this.continueButton).click()
    }
}