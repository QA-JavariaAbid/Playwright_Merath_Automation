import { timeLog } from "node:console";
import exp from "node:constants";
import { TIMEOUT } from "node:dns";
import { expect, Page } from "playwright/test";
import { formData, formConfig, userOtp } from "../constants/testData/complaintForm.text.ts";
import { constants } from "../constants/testData/general.text.ts";
import { execPath } from "node:process";
import { LargeNumberLike } from "node:crypto";
import { credentials } from "../constants/credentails.ts";
import { requestDetailsLocators } from "../constants/locatorData/requestDetailslocator.text";
import { crmLocatorData } from "../constants/locatorData/crmLocators.text.ts";
import { DJangoLoginLocators } from "../constants/locatorData/DJangoLocators/DJangoLoginLocator.text";

export default class Helppage {
    page: any;
    // deceasedIdLocator = "//div[contains(@class,'bg-new-green-5 w-full rounded-lg shadow mb-6')]//h2[contains(text(),'رقم هوية المورّث')]/following-sibling::p"
    // reqNoLocator = "//div[contains(@class,'bg-new-green-5 w-full rounded-lg shadow mb-6')]//h2[contains(text(),'رقم الطلب')]/following-sibling::p"
    // helpTabLocator = 'a[href="/help"]:has-text("المساعدة")'
    // helpPageTitle = 'h1:has-text("مركز المساعدة")'
    // helpPageDesc = 'p:has-text("تحتاج إلى مساعدة؟ يمكنك تصفح الأسئلة الشائعة أو تقديم تذكرة عبر مركز المساعدة لدينا للحصول على الدعم الذي تحتاجه")'
    // complaintPageTitle = '//div[contains(text(),"تقديم تذكرة")]'
    // complaintButton = 'button.cursor-pointer'
    // createComplaintButton = 'button:has-text("إنشاء تذكرة")'
    // applicantNameField = '#complainant-name'
    // applicantIdType = '#id-type'
    // applicantIdNo = '#id-number'
    // applicantMobNo = '#mobile-number'
    // applicantType = '#relation-to-complainant'
    // Error = '.text-new-distructive-error'
    // invalidMobNoErrorText = "يحب ان يبدا الرقم ب (05) وان يكون 10 ارقام"
    // requiredMobNoErrorText = "هذا الحقل مطلوب"
    // verifyMobButton = "#verify-button"
    // invalidOTPError = "//span[text()='الرقم المدخل غير صحيح']"
    // cancelOtpButton = "//button[@aria-label='إلغاء']"
    // otpDialogBox = '.p-dialog'
    // backButton = 'svg.cursor-pointer.cursor-pointer.flex-shrink-0'

    // nextTabButton = 'button:has-text("حفظ ومتابعة")'
    // secondStepText = "//span[text()='بيانات التذكرة']"
    // activeTabClassName = 'w-1/3 pb-[14px] border-b-8 border-new-neutral-shades-primary'
    // secondStepTitleText = 'h2:has-text("نوع التذكرة")'
    // complaintRadioButton = 'input.p-checkbox-input'
    // formTitleText = 'h2:has-text("التصنيف")'
    // categoryDropdown = '#category'
    // categorySelected = '//div[@id="category"]//span'
    // subCategoryDropdown = '#subCategory'
    // subCategorySelected = '//div[@id="subCategory"]//span'
    // detailInputField = 'ادخل تفاصيل المشكلة'
    // ticketTypeTitle = 'p:has-text("نوع التذكرة")'
    // sibling = 'xpath=following-sibling::div//p'
    // siblingFields = 'xpath=following-sibling::div[@id="wrapped-input"]//textarea'
    // attachmentLocator = "//span[contains(text(),'ملف')]"
    // ticketTypeLocator = 'p:has-text("نوع التذكرة")'
    // categoryValueLocator = 'p:has-text("التصنيف الرئيسي")'
    // subCategoryValueLocator = 'p:has-text("التصنيف الفرعي")'
    // ticketTypeText = "شكوى"
    // createButtonLocator = 'button:has-text("تقديم التذكرة")'
    // confirmTicketCreateButton = "//button[@aria-label='تقديم التذكرة']"
    // confirmationDialogHeadingLocator = '//div[@class="p-dialog-content rounded-2xl"]//h2'
    // confirmationDialogDescLocator = '//div[@class="p-dialog-content rounded-2xl"]//p'
    // dialogCloseButton = "//button[@aria-label='العودة الى قائمة التذاكر']"
    // attachmentLimitErrorLocaterForm = 'p.text-new-distructive-error'


    viewDetailsButton = requestDetailsLocators.viewDetailsButton
    addNoteButton = "//button//span[text()='إضافة ملاحظة']"
    addNoteDialog = '.p-dialog'
    addNoteDialogHeadingTextLocator = "//div[@class='p-dialog-content']//h1"
    addNoteDialogDescTextLocator = "//div[@class='p-dialog-content']//h2"
    inputConstraint = "small.text-new-neutral-shades-primary"
    inputValidationErrorText = ' الرجاء تعبئة الملاحظة بحد أدنى 50 حرف '
    attachmentConstraint = "div[class='text-new-neutral-shades-primary text-xs'] div"
    addNoteInputFieldLocator = ".p-inputtextarea"
    addNoteFileUploadField = '#fileUploader'
    attachmentLimitErrorText = 'حجم الملف كبير جدًا. يجب أن يكون الحجم أقل من 5MB.'
    attachmentLimitErrorLocator = "//div[@class='flex gap-2 !flex-col']//p"
    attachmentBase64ErrorText = 'حجم الملف اكبر من المسموح'
    attachmentBase64ErrorLocator = '.text-red-500'
    attachmetInvalidFileErrorText = 'نوع الملف غير مقبول. الرجاء تحميل ملف PDF أو JPG أو JPEG أو PNG أو BMP.'


    categoryValue: string
    subCategoryValue: string
    userInfo: any




    constructor(page) {
        this.page = page;


    }


    async navigateToOrdersPage() {

        await this.page.goto(process.env.TRKT_FE_URL + 'my-orders');

    }


    async fetchReqNoAndDeceased() {

        var id = await this.page.locator(crmLocatorData.deceasedIdLocator).first()
        console.log('Deceased ID:', await id.textContent())
        formData["رقم هوية المتوفي"] = await id.textContent()
        var reqNo = await this.page.locator(crmLocatorData.reqNoLocator).first()
        formData["رقم وثيقة حصر الورثة"] = await reqNo.textContent()
        console.log('Request No:', await reqNo.textContent())
    }



    async navigateToHelpTab() {


        await this.page.waitForTimeout(2000)

        if (await this.page.locator(crmLocatorData.helpTabLocator).isVisible()) {

            await this.page.locator(crmLocatorData.helpTabLocator).click()

        }

    }

    async verifyNavigationtoHelpTab() {

        await expect(this.page).toHaveURL(process.env.TRKT_FE_URL + 'help')
    }

    async verifyTitleOnHelpTab() {

        await expect(this.page.locator(crmLocatorData.helpPageTitle)).toBeVisible()
        await expect(this.page.locator(crmLocatorData.helpPageTitle)).toHaveText('مركز المساعدة')
    }

    async verifyDescOnHelpTab() {

        await expect(this.page.locator(crmLocatorData.helpPageDesc)).toBeVisible()
        await expect(this.page.locator(crmLocatorData.helpPageDesc)).toHaveText('تحتاج إلى مساعدة؟ يمكنك تصفح الأسئلة الشائعة أو تقديم تذكرة عبر مركز المساعدة لدينا للحصول على الدعم الذي تحتاجه')
    }

    async navigateToComplaintPage() {

        if (await this.page.locator(crmLocatorData.complaintButton).nth(2).isVisible()) {

            await this.page.locator(crmLocatorData.complaintButton).nth(2).click()

        }

    }

    async verifyTitleOnComplaintPage() {

        await expect(this.page.locator(crmLocatorData.complaintPageTitle)).toBeVisible()

    }

    async verifyURLOnComplaintPage() {

        await expect(this.page).toHaveURL(process.env.TRKT_FE_URL + 'help/complaints')

    }

    async navigateToComplaintForm() {

        // await this.page.locator(this.createComplaintButton).click()
        const [userInfoResponse] = await Promise.all([
            this.page.waitForResponse(process.env.TRKT_BE_API_URL + 'v1/ticketing/verify-applicant/', { timeout: 60000 }),
            this.page.locator(crmLocatorData.createComplaintButton).click()
        ]);
        await this.setCRMUserInfo(userInfoResponse);


        // let userInfoBody = await userInfoResponse.json();
        // this.userInfo = userInfoBody.result;
        // console.log(this.userInfo);



    }

    async verifyURLOnComplaintForm() {

        await expect(this.page).toHaveURL(process.env.TRKT_FE_URL + 'help/complaints/create')


    }


    async verifyButtonIsVisible(buttonLocator) {

        await expect(this.page.locator(buttonLocator)).toBeVisible()
    }


    async setCRMUserInfo(userInfoResponse) {

        let userInfoBody = await userInfoResponse.json();
        this.userInfo = userInfoBody.result;
        console.log(this.userInfo.user_details.id_number);
    }

    async verifyUserInfo(data) {

        await expect(this.page.locator(crmLocatorData.applicantNameField)).toHaveValue(data.user_details.name)
        await expect(this.page.locator(crmLocatorData.applicantNameField)).toBeDisabled()
        await expect(this.page.locator(crmLocatorData.applicantIdNo)).toHaveValue(data.user_details.id_number)
        await expect(this.page.locator(crmLocatorData.applicantIdNo)).toBeDisabled()
        await expect(this.page.locator(crmLocatorData.applicantIdType)).toBeDisabled()

        const mobNo = await this.page.locator(crmLocatorData.applicantMobNo).inputValue()

        if (mobNo.trim() != '')
            await expect(this.page.locator(crmLocatorData.applicantMobNo)).toHaveValue(data.user_details.mobile_number)

        console.log('verifie the user ')
    }

    async verifyApplicantTypeSelection() {

        await expect(this.page.locator(crmLocatorData.applicantType)).toBeDisabled()

        const type = await this.page.locator(crmLocatorData.applicantType).inputValue()
        await expect(this.page.locator(crmLocatorData.applicantType)).toHaveValue('أصالة عن نفسه')

        console.log('verifie USER TYPE SELECTION ')
    }

    async fillMobileNumber(number) {

        await this.page.locator(crmLocatorData.applicantMobNo).clear()
        await this.page.locator(crmLocatorData.applicantMobNo).fill(number)
    }


    async verifyRequiredField(fieldLocator, fieldErrorText) {

        await this.page.locator(fieldLocator).dispatchEvent('blur')
        if (await this.page.locator(fieldLocator).locator('..').locator(crmLocatorData.Error).isVisible()) {

            await expect(this.page.locator(fieldLocator).locator('..').locator('.text-new-distructive-error')).toHaveText(fieldErrorText)

            if (await this.page.$(crmLocatorData.verifyMobButton)) {


                await expect(this.page.locator(crmLocatorData.verifyMobButton)).toBeDisabled()

            }


        }

    }


    async verifyInvalidMobNoError() {


        await this.page.locator(crmLocatorData.applicantMobNo).dispatchEvent('blur')
        if (await this.page.locator(crmLocatorData.applicantMobNo).locator('..').locator(crmLocatorData.Error).isVisible()) {

            await expect(this.page.locator(crmLocatorData.applicantMobNo).locator('..').locator('.text-new-distructive-error')).toHaveText(crmLocatorData.invalidMobNoErrorText)
            await expect(this.page.locator(crmLocatorData.verifyMobButton)).toBeDisabled()

        }


    }

    async generateOtp() {

        if (this.userInfo.is_verified_by_najiz == false) {
            await this.page.locator(crmLocatorData.verifyMobButton).click()
        }
    }





    async enterOTP(otp) {
        const otpInputs = await this.page.locator('input.p-inputotp-input');

        for (let i = 0; i < otp.length; i++) {
            await otpInputs.nth(i).fill(otp[i]);
        }


    }

    async enterInvalidOTP(otp) {
        const otpInputs = await this.page.locator('input.p-inputotp-input');

        for (let i = 0; i < otp.length; i++) {
            await otpInputs.nth(i).fill(otp[i]);
        }


    }


    async verifyInvalidOtpError() {

        await expect(this.page.locator(crmLocatorData.invalidOTPError)).toBeVisible()

    }



    async clickVerifyButton() {

        this.page.locator('//div[@class="p-dialog-content"]//button[@aria-label="تحقق"]').click()
    }


    async verifyOtpDialogClosed() {

        await expect(this.page.locator(crmLocatorData.otpDialogBox)).toBeHidden()

    }



    async navigateToNextStep() {

        await this.page.locator(crmLocatorData.nextTabButton).click()
    }

    async verifySecondTabIsSelected() {

        await expect(this.page.locator(crmLocatorData.secondStepText).locator('..')).toHaveClass(crmLocatorData.activeTabClassName)

    }

    async verifyTitleOnSecondStep() {

        await expect(this.page.locator(crmLocatorData.secondStepTitleText)).toBeVisible()
    }

    async selectTicketType() {

        if (this.page.locator(crmLocatorData.complaintRadioButton).isVisible()) {

            await this.page.locator('.cursor-pointer[role="radio"]').click()

        }



    }

    async verifyTicketTypeSelected() {

        await expect(this.page.locator(crmLocatorData.complaintRadioButton)).toHaveAttribute('checked')
        await expect(this.page.locator(crmLocatorData.formTitleText)).toBeVisible()


    }


    async selectMainCategory(category: string) {

        await this.page.locator(crmLocatorData.categoryDropdown).click()
        await this.page.getByText(category).click()
        this.categoryValue = category

    }


    async verifyCategorySelected() {


        await expect(this.page.locator(crmLocatorData.categorySelected)).toHaveAttribute('aria-label', this.categoryValue)

    }


    async selectSubCategory(subCategory: string) {

        await this.page.locator(crmLocatorData.subCategoryDropdown).click()
        await this.page.getByText(subCategory).click()
        this.subCategoryValue = subCategory
    }




    async verifySubCategorySelected() {

        await expect(this.page.locator(crmLocatorData.subCategorySelected)).toHaveAttribute('aria-label', this.subCategoryValue)


    }



    async fillFormData(formData) {

        const fields = formConfig[this.categoryValue]?.[this.subCategoryValue];

        for (let i = 0; i < fields.length; i++) {


            var field = fields[i];
            var value = formData[field].toString();

            if (field == 'اختار الملف المطلوب') {

                await this.uploadFile(crmLocatorData.addNoteFileUploadField, ['playwright/constants/attachments/10MB.jpg'])
                await this.verifyAttachmentError(crmLocatorData.attachmentLimitErrorLocaterForm, crmLocatorData.attachmentLimitErrorText)
                await this.uploadFile(crmLocatorData.addNoteFileUploadField, ['playwright/constants/attachments/file1MB.jpg'])
                await this.verifyAttachmentError(crmLocatorData.attachmentBase64ErrorLocator, crmLocatorData.attachmentBase64ErrorText)
                await this.uploadFile(crmLocatorData.addNoteFileUploadField, ['playwright/constants/attachments/invalidFile.txt'])
                await this.verifyAttachmentError(crmLocatorData.attachmentLimitErrorLocaterForm, crmLocatorData.attachmetInvalidFileErrorText)
                await this.uploadFile(crmLocatorData.addNoteFileUploadField, ['playwright/constants/attachments/dummy.pdf', 'playwright/constants/attachments/validjpg.jpg', 'playwright/constants/attachments/merath logo.png', 'playwright/constants/attachments/validbmp.bmp'])

                console.log("this is the upload file options")

            }

            else if (field == 'رقم هوية المتوفي' || field == 'رقم وثيقة حصر الورثة') {

                const inputId = await this.page.getByTitle(field)
                const inputField = await inputId.locator('xpath=../input');
                await inputField.fill(value)

            }


            else {

                const formField = await this.page.locator(`h2:has-text("${field}")`).locator(crmLocatorData.siblingFields)
                await formField.fill(value)

            }


        }



    }




    async verifyDetails() {


        const fields = formConfig[this.categoryValue]?.[this.subCategoryValue];
        const ticketTypeValue = this.page.locator(crmLocatorData.ticketTypeLocator).locator(crmLocatorData.sibling);
        const categoryValue = this.page.locator(crmLocatorData.categoryValueLocator).locator(crmLocatorData.sibling);
        const subCategoryValue = this.page.locator(crmLocatorData.subCategoryValueLocator).locator(crmLocatorData.sibling);

        await expect(ticketTypeValue).toHaveText(crmLocatorData.ticketTypeText);
        await expect(categoryValue).toHaveText(this.categoryValue);
        await expect(subCategoryValue).toHaveText(this.subCategoryValue);

        for (let j = 0; j < fields.length; j++) {

            var field = fields[j];
            var value = formData[field].toString();


            if (field == 'اختار الملف المطلوب') {

                const attachment = this.page.locator(crmLocatorData.attachmentLocator)
                await expect(attachment).toHaveCount(1)

            }

            else {

                const element = this.page.locator(`p:has-text("${field}")`).locator(crmLocatorData.sibling)
                await expect(element).toHaveText(value)

            }



            // const beneficiaryValue = this.page.locator('p:has-text("طلبات المستفيد")').locator(this.sibling);
            // const detailsValue =  this.page.locator('p:has-text("التفاصيل")').locator(this.sibling);



            // await expect(beneficiaryValue).toHaveText(complaintData.beneficiaryRequest.toString());
            // await expect(detailsValue).toHaveText(complaintData.details)


        }

    }


    async confirmTicketCreation() {

        await this.page.locator(crmLocatorData.confirmTicketCreateButton).click()

    }


    async verifyTicketCreatedDialog() {

        await expect(this.page.locator(crmLocatorData.confirmationDialogHeadingLocator)).toHaveText('تم تقديم رقم التذكرة بنجاح')
        await expect(this.page.locator(crmLocatorData.confirmationDialogDescLocator)).toHaveText('سيتم معالجة التذكرة في أقرب وقت')
        await expect(this.page.locator(crmLocatorData.dialogCloseButton)).toHaveText('العودة الى قائمة التذاكر')
    }

    async clickDialogCloseButton() {

        await this.page.locator(crmLocatorData.dialogCloseButton).click()
    }






    async clickViewTicketDetailsButton() {

        await this.page.locator(requestDetailsLocators.viewDetailsButton).click()

    }

    async clickButton(buttonLocator) {

        await this.page.locator(buttonLocator).click()

    }

    async verifyAddNoteDialogIsOpened() {

        await expect(this.page.locator(crmLocatorData.addNoteDialog)).toBeVisible()
    }

    async verifyArabicTextOfDialog() {

        await expect(this.page.locator(crmLocatorData.addNoteDialogHeadingTextLocator)).toHaveText('إضافة ملاحظة')
        await expect(this.page.locator(crmLocatorData.addNoteDialogDescTextLocator)).toHaveText('ادخل الملاحظة المتعلقة بالتذكرة')
        await expect(this.page.locator(crmLocatorData.inputConstraint)).toHaveText('الرجاء تعبئة الملاحظة بحد أدنى 50 حرف')
        await expect(this.page.locator(crmLocatorData.attachmentConstraint)).toHaveText('- يجب ان يكون المرفق من الانواع pdf, jpg, jpeg, png, bmp')

    }


    async verifyAddNoteInputField() {

        await expect(this.page.locator(crmLocatorData.addNoteInputFieldLocator)).toBeVisible()

    }

    async addNoteDescription(noteDesc) {

        await this.page.locator(crmLocatorData.addNoteInputFieldLocator).fill(noteDesc)


    }

    async uploadFile(attachmentFieldLocator, fileArr) {

        for (let i = 0; i < fileArr.length; i++) {

            await this.page.locator(attachmentFieldLocator).setInputFiles(fileArr[i])

        }




    }


    async verifyAttachmentError(errorLocator, errorText) {


        await expect(this.page.locator(errorLocator)).toBeVisible()
        await expect(this.page.locator(errorLocator)).toHaveText(errorText)

    }


    async openDjango(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/login/?next=/admin/");
    }

    async djangoLogin(page: Page): Promise<void> {
        const adminCredentials = credentials.DJango;

        // Fill in the username and password fields using global locators
        await page.fill(DJangoLoginLocators.username, adminCredentials.username);
        await page.fill(DJangoLoginLocators.password, adminCredentials.password);

        // Click the login button
        await page.click(DJangoLoginLocators.clickLogin);

        // Wait for the page to fully load
        await page.waitForTimeout(1500);
        await page.waitForLoadState('networkidle');
    }
    async openOTPModel(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/otp/userotpgenerator/");
    }

    async searchOtpByNationalID(idNumber) {

        const searchInput = await this.page.locator('#searchbar');
        await searchInput.fill(idNumber)
        await searchInput.press('Enter');

    }


    async saveOTP() {

        const otp = await this.page.locator('.field-otp').first(); // Locate the element
        const otpValue = await otp.textContent()// Get and trim the text content

        return otpValue
    }























    // async enterBeneficariyRequest(reqNumber){

    //     await this.page.getByPlaceholder('طلبات المستفيد').fill(reqNumber.toString())
    // }


    // async enterDetails(details) {

    //     await this.page.getByPlaceholder(formConfig["خدمة حصر التركة"]["تخطي مدة الخدمة لطلب اصدار وثيقة حصر التركة"][1]).fill(details)
    // }


    // async searchReqNo(){
    //     await this.page.waitForSelector(this.searchField)
    //     await this.page.locator(this.searchField).fill('4631483')
    // }

    // async openDivisionPage(){
    //     await this.page.locator(this.divisionTabButton).nth(3).click();

    // }






}