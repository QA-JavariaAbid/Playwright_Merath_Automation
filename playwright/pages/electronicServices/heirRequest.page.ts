import { Locator, Page, Selectors, request } from 'playwright';
import { expect } from '@playwright/test';
import { heirConstants } from '../../constants/testData/heirRequest.text';
import { constants } from '../../constants/testData/general.text';
import { General } from '../utils/general';
import { DataGenerator } from '../utils/random.data';
import {generalLocatorsConstants} from '../../constants/locatorData/generalLocator.text.ts';
import { heirLocatorsConstants } from '../../constants/locatorData/heirRequestLocator.text';
import { deceasedInfo } from '../../constants/testData/deceasedInfo.text.ts';
import CommonElements from '../commonElements.page.ts';
import { heirQuestions } from '../../constants/testData/heirsQuestions.text.ts';
import { firstWitneesInfo, secondWitneesInfo } from '../../constants/testData/WitnessesInfo.text.ts';
import HomePage from '../homepage/homePage.page.ts';
import { heirsInfo, listOfHeirs } from '../../constants/testData/step4-HiersInfo.text.ts';
import {agencyInfo} from '../../constants/testData/agencyInfo.text.ts';
import {primaryHeirinfo} from '../../constants/testData/DeadHeirInfo.text.ts';
import { maleRelationInfo } from '../../constants/testData/maleRelationInfo.text.ts';
import { femaleRelationInfo } from '../../constants/testData/femaleRelationInfo.text.ts';
import { credentials } from '../../constants/credentails.ts';
import readline from 'readline';
let heirInfo

export default class HeirRequest {

    private readonly page: Page;
    private readonly general: General;
    private readonly commonElements: CommonElements;
    public deceasedinfoResponse: any;
    public  witnessInfo: any
    public static tawtheeqRequestID
    public static clientInfo
    public static agencyData

    readonly homepageButton = 'button[aria-label="'+ generalLocatorsConstants.homepage+'"]'
    readonly acknowledgmentText = 'div:text("' + heirLocatorsConstants.acknowledgmentText
    readonly Step1Title = 'div:text("'+ heirConstants.heirApplication_Step1_Text +'")'
    readonly declinePopupTitle = 'div:text("'+ heirConstants.declineAcknowledgmentText +'")'
    readonly saveAsDraftButton = "//button//div[text()='"+ generalLocatorsConstants.saveAsDraft+ "']"
    readonly proceedToHeirRequestButton: Locator;
    
    /*********************************
    ************* Step 1 **************
    ***********************************/
    readonly initiatorName = '#initiatorName'
    readonly idType = '#idType'
    readonly idTypeList = '#idType_list'
    readonly idNumber = '#idNumber'
    readonly dateOfBirth = '#dateOfBirth'
    readonly relationToInheritor = '#relationToInheritor'
    readonly relationToInheritorlist = '#relationToInheritor_list'
    readonly mobileNumber = '#mobileNumber'
    readonly errorMsg = '.text-new-distructive-error'
    readonly step1SummeryTitle = 'div:text("'+ heirConstants.heirApplication_Step1_Summery +'")'
    readonly step2Summery = 'div:text("'+ heirConstants.heirApplication_Step2_Summery +'")'
    readonly step2SummeryTitle = 'p:text("'+ heirConstants.heirApplication_Step2_SummeryTitle +'")'
    
    
    
    readonly agent_idType = '//div[text()="'+ heirConstants.representativeInfo +'"]//parent::div//*[@id="idType"]'
    readonly agent_idNumber = '//span[@id="idNumber"]//input[@class="p-inputtext p-component p-inputnumber-input"]'
    readonly agent_dateOfBirth = '//span[@id="hijri_birthdate"]//input[@class="p-inputtext p-component"]'
    readonly agent_mobileNumber = '//input[@id="mobileNumber"]'
    readonly agencyTypes = '#agencyTypes'
    readonly agencyTypeList = '#agencyTypes_list'
    readonly agencyNumber = '#agencyNumber'
    readonly agencySuccessMessage = '.p-dialog-content .text-g-1'

    readonly primaryHeirRelation = 'span[aria-label="نوع الهوية"]'
    readonly primaryHeirPhoneNumber = 'input[placeholder="رقم الهوية"]'
    readonly primaryHeirDateofBirthValidation= '#hijri_birthdate'
    readonly primaryHeirIdTypeValidation = '#idType'
    readonly primaryHeirIDValidation = '#idNumber'
    readonly primaryHeirIdType = '//span[@aria-label="نوع الهوية" and contains(@class, "p-dropdown-label")]'
    readonly primaryHeirID = '#idType_list'
    readonly primaryheiridNumber = '//input[@placeholder="رقم الهوية" and contains(@class, "p-inputnumber-input")]'
    readonly primaryHeirDateofBirth= '//input[@placeholder="تاريخ الميلاد" and contains(@class, "p-inputtext")]'
    readonly primaryHeirDeathCertificate = '//div[text()="' + heirLocatorsConstants.deathcertificate + '"]//ancestor::div[contains(@class,"gap-1")]//*[@id="fileUploader"]';
    readonly relationshipToInheritor="//div[@id='applicantRelationToInheritor']//span[contains(@class, 'p-dropdown-label')]"
    readonly relationshipToInheritorDropdown='//span[@class="p-dropdown-label p-inputtext p-placeholder" and text()="صلة قرابة مقدم الطلب بالوارث الأساسي"]'
    readonly primaryHeirProof='//div[text()="' + heirLocatorsConstants.primaryHeirProof + '"]//ancestor::div[contains(@class,"gap-1")]//input[@type="file" and @id="fileUploader"]'
    



    /*********************************
    ************* Step 2 **************
    ***********************************/
    clicktoProceedStep2 : 'button.p-button.p-component.w-full[aria-label="حفظ ومتابعة"]'
    readonly fillDeceasedInfoButton = '.cursor-pointer .text-lg'
    readonly deceasedIdNumber = '.p-inputnumber-input'
    readonly deceasedDateOfBirth = 'input[aria-controls*="pv_id"]'
    readonly hijriDateRadioButton = '[name="birthDateType"][value="hijri"]'
    readonly gregorianDateRadioButton = '[name="birthDateType"][value="gregorian"]'
    readonly uploadDeathCertificate = '//div[text()="'+ heirLocatorsConstants.deathInfo +'"]//parent::div//*[@id="fileUploader"]'
    readonly uploadFamilyCertificate = '//div[text()="'+ heirLocatorsConstants.familyCertificate +'"]//ancestor::div[contains(@class,"gap-1")]//*[@id="fileUploader"]'
    readonly checkbutton = '.gap-7'
    readonly deceasedError= 'p.text-new-neutral-shades-primary'
    readonly editDeceasedInfoButton = '.p-card-content .cursor-pointer'
    readonly relationToInheritorErrorBorder='#relationToInheritor.p-invalid'
    readonly searchFieldRole = 'searchbox'

    readonly agentRelationToInheritor= '(//*[@id="relationToInheritor"])[1]'
    readonly heirRelationToInheritor = '(//*[@id="relationToInheritor"])[2]'
    
    /*********************************
    ************* Step 3 **************
    ***********************************/
    readonly step3Title = 'p.text-new-neutral-shades-primary'
    readonly yesRadioButton = "//parent::div//*[@type='radio'][@value='1']"
    readonly noRadioButton = "//parent::div//*[@type='radio'][@value='0']"
    readonly numberOfWifes = "//*[text()='"+ heirQuestions.numberOfWifes+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSons = "//*[text()='"+ heirQuestions.numberOfSons+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfDaughters = "//*[text()='"+ heirQuestions.numberOfDaughters+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfBrothers = "//*[text()='"+ heirQuestions.numberOfBrothers+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfBrothersFromFather = "//*[text()='"+ heirQuestions.numberOfBrothersFromFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfBrothersOfFather = "//*[text()='"+ heirQuestions.numberOfBrothersOfFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfBrothersOfMother = "//*[text()='"+ heirQuestions.numberOfBrothersOfMother+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSisters = "//*[text()='"+ heirQuestions.numberOfSisters+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSistersFromFather = "//*[text()='"+ heirQuestions.numberOfSistersFromFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSistersOfMother = "//*[text()='"+ heirQuestions.numberOfSistersOfMother+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfBrothersOfFather = "//*[text()='"+ heirQuestions.numberOfSonsOfBrothersOfFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfSon = "//*[text()='"+ heirQuestions.numberOfSonsOfSon+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfSonsOfBrothers = "//*[text()='"+ heirQuestions.numberOfSonsOfSonsOfBrothers+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfSonsOfBrothersFromFather = "//*[text()='"+ heirQuestions.numberOfSonsOfSonsOfBrothersFromFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfSonsOfSon = "//*[text()='"+ heirQuestions.numberOfSonsOfSonsOfSon+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfSonsOfUncles = "//*[text()='"+ heirQuestions.numberOfSonsOfSonsOfUncles+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfSonsOfUnclesFromFather = "//*[text()='"+ heirQuestions.numberOfSonsOfSonsOfUnclesFromFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfSonsOfUnclesOfFather = "//*[text()='"+ heirQuestions.numberOfSonsOfSonsOfUnclesOfFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfSonsOfUnclesOfFatherFromFather = "//*[text()='"+ heirQuestions.numberOfSonsOfSonsOfUnclesOfFatherFromFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfUncles = "//*[text()='"+ heirQuestions.numberOfSonsOfUncles+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfUnclesFromFather = "//*[text()='"+ heirQuestions.numberOfSonsOfUnclesFromFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfUnclesOfFather = "//*[text()='"+ heirQuestions.numberOfSonsOfUnclesOfFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfdaughtersOfSon = "//*[text()='"+ heirQuestions.numberOfdaughtersOfSon+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfdaughtersOfSonsOfSon = "//*[text()='"+ heirQuestions.numberOfdaughtersOfSonsOfSon+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfUncles = "//*[text()='"+ heirQuestions.numberOfUncles+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfUnclesFromFather = "//*[text()='"+ heirQuestions.numberOfUnclesFromFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfUnclesOfFather = "//*[text()='"+ heirQuestions.numberOfUnclesOfFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfUnclesOfFatherFromFather = "//*[text()='"+ heirQuestions.numberOfUnclesOfFatherFromFather+"']//parent::div[@id='wrapped-input']//input"
    readonly numberOfSonsOfUnclesOfFatherFromFather = "//*[text()='"+ heirQuestions.numberOfSonsOfUnclesOfFatherFromFather+"']//parent::div[@id='wrapped-input']//input"
   
    readonly calculateHeirsButton= 'button.px-\\[18px\\]'
    readonly listOfHeirs = ".rounded-md.flex .items-center .items-center"
    
    // First Application Heir's
    readonly firstApplicationFemale = [
        { label: "ابن: ", value: "1" },
        { label: "بنت:", value: "1" }
    ];

    readonly firstApplicationMale = [
        { label: "زوجة: ", value: "1" },
        { label: "ابن: ", value: "1" },
        { label: "بنت:", value: "0" },
    ];

    // Second Application Heir's
    readonly secondApplication = [
        { label: "زوجة: ", value: "1" },
        { label: "ابن: ", value: "1" },
        { label: "بنت:", value: "1" },
    ];

    // Third Application Heir's
    readonly thirdApplication = [
        { label: "زوجة: ", value: "1" },
        { label: "ابن: ", value: "2" },
        { label: "بنت:", value: "2" },
    ];

    //Calculated lists based on the answers
    readonly firstHeirList = [
        { label: "أب أب الأب: ", value: "2" },
        { label: "أم الأم: ", value: "3" },
        { label: "أم الأب: ", value: "4" },
        { label: "زوجة: ", value: "1" },
        { label: "ابن: ", value: "1" },
        { label: "ابن: ", value: "1" },
        { label: "ابن: ", value: "2" }
    ];

    readonly secondHeirList = [
        { label: "أب: ", value: "1" },
        { label: "أم: ", value: "1" },
        { label: "الأخت لأم: ", value: "2" },
        { label: "الأخ لأم: ", value: "3" },
        { label: "الأخ الشقيق: ", value: "4" },
        { label: "الأخت الشقيقة: ", value: "5" }
    ];

    readonly thirdHeirList = [
        { label: "أب: ", value: "1" },
        { label: "أم: ", value: "1" },
        { label: "الأخت لأم: ", value: "2" },
        { label: "الأخ لأم: ", value: "3" },
        { label: "ابن ابن عم الأب لأب: ", value: "4" }
    ];
        
    /*********************************
    ************* Step 4 **************
    ***********************************/
    readonly fillHeirsInfoButton= '.rounded-xl svg'
    readonly applicantAccordion ='.p-accordion-header-action';
    readonly applicantName ='.p-accordion-header-action p';
    readonly applicantInfo = "//*[contains( @class, 'p-accordion-content')]//*[contains(@class, 'font-bold')]"
    readonly heirIdType = '#heirIdType'
    readonly heirIdTypeList ='#heirIdType_list'
    readonly heirIdNumber = '#idNumber input'
    readonly heirDateOfBirth = '.p-calendar input'
    // readonly addHeirButton = 'button.mb-8'
    readonly addHeirButton = '//p[contains(text(), "إضافة بيانات وارث آخر")]'
    readonly heirDOB = '.p-calendar input'
    readonly relationToDeceased = '[aria-controls="relationToDeceased_list"]'
    readonly aliveDisabledRadio = '//*[normalize-space()="' + constants.alive+ '"]//parent::div[@data-p-disabled="true"][@data-p-highlight="true"]'
    readonly deadDisabledRadio = '//*[normalize-space()="' + constants.dead+ '"]//parent::div[@data-p-disabled="true"][@data-p-highlight="false"]'
    readonly mentallyUnderageRadio ='[name="mentallyUnderage"][value="true"]'
    readonly mentallyNotUnderageRadio ='[name="mentallyUnderage"][value="false"]'
    readonly uploadMinorFile = '#fileUploader'
    readonly notHeirMissing = '[name="isHeirMissing"][value="false"]'
    readonly isHeirMissing = '[name="isHeirMissing"][value="true"]'
    readonly missingDate = 'input[role="combobox"]'
    readonly hijriMissingRadio = '[name="missingDateType"][value="hijri"]'
    readonly gregorianMissingRadio = '[name="missingDateType"][value="gregorian"]'
    readonly isWifePregnantRadio = '[name="isWifePregnant"][disabled]'
    readonly deleteIcon = '.me-4 svg'
    readonly confirmDelete = 'button[aria-label="حذف الآن"]'
    readonly addedHeirsList = 'p:text("'+ heirConstants.addedHeirsListTitle +'")'

    
    /*********************************
    ************* Step 5 **************
    ***********************************/
    readonly witnessTitle = 'div:text("'+ heirConstants.witnessTitle +'")'
    readonly witnessIdNumber = '#idNumber input'
    readonly witnessDOB = '.p-calendar input'
    readonly witnessAccordion ='.p-accordion-tab';
    readonly witnessInfoMessage = 'p.text-new-info-informative.font-normal.text-sm'

    /*********************************
    ************* Review request (final step) **************
    ***********************************/
    readonly reviewRequestTitle = 'p:text("'+ heirConstants.reviewRequestTitle +'")'
    readonly editDeceasedInfo = "//p[text()='بيانات المورّث']/..//div"
    readonly editCalcualtedHeirs = "//p[text()='" + heirConstants.step3PageTitle+ "']/..//div"
    readonly editHeirsInfo = "//p[text()='بيانات الورثة']/..//div"
    readonly editWitnessesInfo = "//p[text()='بيانات الشهود']/..//div"
    readonly reviewSections = '.p-accordion-header-link'
    readonly sectionContent = '.p-accordion-content'
    readonly deathCertificateButton = '//*[@class="p-accordion-content"]//*[text()="شهادة الوفاة"]'
    readonly familyCertificateButton = '//*[@class="p-accordion-content"]//*[text()="سجل الأسرة"]'
    readonly showDetailsButton = 'button[aria-label="'+ heirConstants.showDetails +'"]'
    readonly requestDetailsTitle = 'div.font-bold:text("'+ heirConstants.requestDetailsTitle +'")'
    readonly requestDetailsStatus = 'p.text-new-warning-text:text("'+ heirConstants.auditStatus +'")'
    readonly requestIDValue = '.p-dialog-content p span'
    readonly cancelRequest= '[data-p-severity="danger"]'
    readonly dialogCancelbutton= '.p-dialog-content [data-p-severity="danger"]'


    constructor(page: Page) {
        this.page = page;
        this.general = new General(page);
        this.commonElements = new CommonElements(page);
        this.proceedToHeirRequestButton = page.locator("//button[contains(@class,'bg-new-primary-20') and contains(@class,'rounded-[10px]') and contains(@class,'size-[2.188rem]')]").nth(0);
    }


    async verifyHeirServiceDetailsOpened(){
        expect(await expect( this.page.getByRole('button', { name: heirLocatorsConstants.startService })).toBeVisible());
    }

    async clickOnStartServiceButton(){
        await this.page.getByRole('button', { name: heirLocatorsConstants.startService }).waitFor({state: 'attached'})
        await this.page.getByRole('button', { name: heirLocatorsConstants.startService }).click()
    }

    async clickOnProceedToHeirRequest(){
        await this.proceedToHeirRequestButton.waitFor({state: 'visible'});
        await this.proceedToHeirRequestButton.click();
    }

    async verifyHeirAcknowledgmentPageOpened(name: any){
        expect(this.page.locator(this.acknowledgmentText + name +'")')).toBeVisible()

    }

    async verifyHeirStep1PageOpened(){
        await this.page.waitForLoadState('networkidle')
        await this.general.verifyLocatorVisibility(this.page.locator(this.Step1Title))
    }

    async verifyDeclineAcknowledgmentPopup(){
        await expect(this.page.locator(this.declinePopupTitle)).toBeVisible()
     }


    async clickHomepageButton() {
        await this.page.locator(this.homepageButton).waitFor({state: 'attached'})
        await this.page.locator(this.homepageButton).click({force: true})    
    }

    async verifyUserInfo(data){
        await expect(this.page.locator(this.initiatorName)).toBeVisible();

        await expect(this.page.locator(this.initiatorName)).toHaveValue(data.username)
        await expect(this.page.locator(this.idNumber)).toHaveValue(data.id_number)
        await expect(this.page.locator(this.idType)).toHaveValue(data.id_type.name)
        await expect(this.page.locator(this.dateOfBirth).getByRole('combobox')).toHaveValue(data.dob);
    }

    async verifyStep1RequiredFields(){
        await expect(this.page.locator(this.relationToInheritor).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.mobileNumber).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)

    }
     async verifyDeadHeirStep1RequiredFields(){
        await expect(this.page.locator(this.primaryHeirIdTypeValidation).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.primaryHeirIDValidation).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.primaryHeirDateofBirthValidation).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)

    }

    async fillMobileNumber(number: string){
        await this.page.locator(this.mobileNumber).clear()
        await this.page.locator(this.mobileNumber).fill(number)
    }

    async filluserpromptMobileNumber(){
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const ask = (query: string) => new Promise<string>(resolve => rl.question(query, resolve));
        const response = (await ask('Do you want to enter user prompt number? (yes/no) ')).trim().toLowerCase();
        let number: string;

        if (response === 'yes' || response === 'y') {
            number = await ask('Please enter 10 digits saudi number starting from 051 and total 10 digits ');
        } else {
            number = '0519098767';
        }

        rl.close();
        await this.fillMobileNumber(number);
    }
    
    async clickonMobileField(){
        await this.page.locator(this.mobileNumber).click()
    }

    async verifyInvalidMobileValidation(){
        await expect(this.page.locator(this.mobileNumber).locator("..").locator(this.errorMsg)).toHaveText(heirConstants.mobile_format_error)

    }

    async selectByHimselfRelationToInheritor() {
        await this.selectRelationToInheritor(heirConstants.byHimselfRelationToInheritor)
    }
     async selectByHeirtoDeadHeirRelationToInheritor() {
        await this.selectRelationToInheritor(heirConstants.heirToDeadHeirRelationtoinheritor)
    }

    async selectRelationToInheritor(option: string) {
        await this.page.locator(this.relationToInheritor).click()
        await this.page.getByLabel(option).click()
    }

    async verifyStep1SummeryPageOpened() {
        await this.general.verifyLocatorVisibility(this.page.locator(this.step1SummeryTitle))
    }


    async verifyStep1SummeryPage(data) {
        await this.verifyStep1SummeryPageOpened()
        
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').first().locator('.p-card-content div:text-is("'+ data.username+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').first().locator('div:text-is("'+ data.id_number+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').first().locator('div:text-is("'+ data.id_type.name+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').first().locator('div:text-is("'+ data.dob+' هـ")'))
        //await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').first().locator('div:text-is("'+ DataGenerator.PhoneNumberId+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').first().locator('div:text-is("'+ data.nationality+'")'))

        let gender = this.general.getGenderByID(data.gender)
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').first().locator('div:text-is("'+ gender+'")'))
    }

    async clickStep1BackArrow() {
        await this.page.locator(this.Step1Title).locator("..").locator("a").click();
    }

    async verifyBackConfirmationPopup(){
        await this.general.verifyLocatorVisibility(this.page.locator('div:text-is("'+ heirConstants.cancelRequestConfirmationMsg+'")'))

    }
    

    async verifyCheckButtonIsVisible(){
        await this.general.verifyLocatorVisibility(this.page.locator(this.checkbutton))

    }
    
    async clickCheckButton() {
        await this.commonElements.clickCheckButton()
    }
    

    async clickFillDeceasedInfoButton() {
        await this.page.locator(this.fillDeceasedInfoButton).click();
    }

    async clickStep2Proceed() {
        await this.page.locator(this.clicktoProceedStep2).first().waitFor({ state: 'visible', timeout: 1000 });
        await this.page.locator(this.clicktoProceedStep2).first().click();
    }
    
    async verifyStep2RequiredFields(){
        await expect(this.page.locator(this.idType).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.idNumber).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await this.verifyDeathCertificateValidation(constants.required_Field_Error, 1)
        await this.verifyFamilyCertificateValidation(constants.required_Field_Error, 1)
        
    }

    async verifyDeathCertificateValidation(msg: string, index: number){
        await expect(this.page.locator(this.uploadDeathCertificate).locator("..//..").locator(this.errorMsg).nth(index)).toHaveText(msg)
    }

    async verifyFamilyCertificateValidation(msg: string, index: number){
        await expect(this.page.locator(this.uploadFamilyCertificate).locator("..//..").locator(this.errorMsg).nth(index)).toHaveText(msg)
    }

    async selectIDType(option: string) {
        await this.page.locator(this.idType).click()
        await this.page.locator(this.idTypeList).getByLabel(option).click()
    }
 async selectPrimaryHeirIDType(option: string) {
        await this.page.locator(this.primaryHeirIdType).click()
        await this.page.locator(this.primaryHeirID).getByLabel(option).click()

    }
    async selectPrimaryrelationtoinheritor(option: string) {
        await this.page.locator(this.relationToInheritor).click()
        await this.page.locator(this.relationshipToInheritorDropdown).getByLabel(option).click()
        
    }
     async selectPrimaryHeirIDNumber(number: string) {
        await this.page.locator(this.primaryheiridNumber).clear()
        await this.page.locator(this.primaryheiridNumber).fill(number)
    }
    async fillIdNumber(number: string){
        await this.page.locator(this.deceasedIdNumber).clear()
        await this.page.locator(this.deceasedIdNumber).fill(number)
    }
    

    async fillDeceasedDOB(date: string){
        await this.page.locator(this.deceasedDateOfBirth).clear()
        await this.page.locator(this.deceasedDateOfBirth).fill(date)
    }
     async fillPrimaryHeirDOB(date: string){
        await this.page.locator(this.primaryHeirDateofBirth).clear()
        await this.page.locator(this.primaryHeirDateofBirth).fill(date)
        await this.page.mouse.click(0, 0);
    }
    
    async uploadFamilyCertificateFile(path: string){
        await this.page.locator(this.uploadFamilyCertificate).setInputFiles(path)
        await this.commonElements.waitUntilSpinnerIsInvisible()
    }
      async uploadPrimaryHeirDeathCertificate(path: string){
        await this.page.locator(this.primaryHeirDeathCertificate).setInputFiles(path)
        await this.commonElements.waitUntilSpinnerIsInvisible()
    }
    
    async uploadDeathCertificateFile(path: string){
        await this.page.locator(this.uploadDeathCertificate).setInputFiles(path)
        await this.commonElements.waitUntilSpinnerIsInvisible()
    }
     async uploadDeathCertificateFilePrimaryHeir(path: string){
        await this.page.locator(this.primaryHeirDeathCertificate).setInputFiles(path)
        await this.commonElements.waitUntilSpinnerIsInvisible()
    }
     async uploadPrimaryHeirProof(path: string){
        await this.page.locator(this.primaryHeirProof).setInputFiles(path)
        await this.commonElements.waitUntilSpinnerIsInvisible()
    }
    
    async verifyInvalidIdValidation(msg : string){
        await expect(this.page.locator(this.idNumber).locator("..").locator(this.errorMsg)).toHaveText(msg)

    }

    async selectGregorianRadioButton(){
        await this.page.locator(this.gregorianDateRadioButton).click()
    }
    
    async selectHijriRadioButton(){
        await this.page.locator(this.hijriDateRadioButton).click()
    }

    async verifyDateValue(date: string){
        await expect(this.page.locator(this.deceasedDateOfBirth)).toHaveValue(date)
    }

    async fillExistedDeceasedInfo() {
       await this.selectIDType(deceasedInfo.existed_idType)
       await this.fillIdNumber(deceasedInfo.existed_id)
       await this.uploadFamilyCertificateFile(constants.validImageFilePath)
       await this.uploadDeathCertificateFile(constants.validImageFilePath)
       await this.fillDeceasedDOB(deceasedInfo.hijriDOB)
    }

    async verifyDeceasedError(msg: string){
        await expect(await this.deceasedinfoResponse.code).toEqual(400)
        await expect(this.page.locator(this.deceasedError)).toContainText(msg)

    }

    async fillAliveDeceasedInfo() {
        await this.selectIDType(deceasedInfo.alive_idType)
        await this.fillIdNumber(deceasedInfo.alive_id)
        await this.uploadFamilyCertificateFile(constants.validImageFilePath)
        await this.uploadDeathCertificateFile(constants.validImageFilePath)
        await this.fillDeceasedDOB(deceasedInfo.alive_hijriDOB)
     }

     
    async fillValidDeceasedInfo() {
        await this.selectIDType(deceasedInfo.idType)
        await this.fillIdNumber(deceasedInfo.id)
        await this.uploadFamilyCertificateFile(constants.validImageFilePath)
        await this.uploadDeathCertificateFile(constants.validImageFilePath)
        await this.fillDeceasedDOB(deceasedInfo.hijriDOB)
     }

    async userPromptDeceasedInfo() {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const ask = (query: string) => new Promise<string>(resolve => rl.question(query, resolve));
        const response = (await ask('Do you want to fill deceased information by yourself? (yes/no) ')).trim().toLowerCase();

        if (response === 'yes' || response === 'y') {
            const idTypeInput = await ask('Please enter idType (1 for هوية وطنية, 2 for إقامة): ');
            const idType = idTypeInput.trim() === '2' ? 'إقامة' : 'هوية وطنية';

            const idNumber = await ask('Please enter the deceased social id 10 digits: ');

            const dobChoice = await ask('Enter 1 to select hijriDOB:1399/01/21, Enter 2 to select gregorianDOB:1948/05/10: ');
            const dob = dobChoice.trim() === '2' ? deceasedInfo.gregorianDOB : deceasedInfo.hijriDOB;

            rl.close();
            await this.selectIDType(idType);
            await this.fillIdNumber(idNumber);
            await this.fillDeceasedDOB(dob);
        } else {
            rl.close();
            await this.selectIDType(deceasedInfo.idType);
            await this.fillIdNumber(deceasedInfo.id);
            await this.fillDeceasedDOB(deceasedInfo.hijriDOB);
        }
     }

      async fillValidPrimaryHeirInfo() {
        await this.selectPrimaryHeirIDType(primaryHeirinfo.idType)
        await this.fillIdNumber(primaryHeirinfo.id)
        await this.fillPrimaryHeirDOB(primaryHeirinfo.gregorianDOB)
     }
       async uploadprimaryHeirDeathCertificate() {
        await this.uploadDeathCertificateFilePrimaryHeir(constants.validImageFilePath)
        await this.uploadPrimaryHeirProof(constants.validImageFilePath)
        await this.selectPrimaryrelationtoinheritor(primaryHeirinfo.relation)
        

     }



    async verifyStep2SummeryPageOpened() {
        expect(await this.deceasedinfoResponse.code).toEqual(200)
        await this.general.verifyLocatorVisibility(this.page.locator(this.step2Summery))
    }

    
    async verifyStep2SummeryTitle() {
        await this.general.verifyLocatorVisibility(this.page.locator(this.step2SummeryTitle))
    }


    async verifyStep2SummeryPage() {
        const info =  this.deceasedinfoResponse.result

        await this.general.verifyLocatorVisibility(this.page.locator('p:text-is("'+ info.name+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('p:text-is("'+ info.nationality+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('p:text-is("'+ deceasedInfo.idType+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('p:text-is("'+ deceasedInfo.id+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('p:text-is("'+ deceasedInfo.hijriDOB+' هـ")'))

        const formatedDate = info.date_of_death.replace(/-/g, "/")
        await this.general.verifyLocatorVisibility(this.page.locator('p:text-is("'+ formatedDate+' هـ")'))

    
        let gender = this.general.getGenderByID(info.gender)
        await this.general.verifyLocatorVisibility(this.page.locator('p:text-is("'+ gender+'")'))
    }

 
    async clickEditDeceasedInfo(){
        await this.page.locator(this.editDeceasedInfoButton).click()
    }

    
    async verifyRelationToInheritorIsRequired() {
        console.log("Come in this function")
        await this.general.verifyLocatorVisibility(this.page.locator(this.relationToInheritorErrorBorder))
        console.log("Out From Function ")
    }

    async verifyRelationToInheritorAgeValidation() {
        await this.selectInheritorOptionyByText(heirConstants.ageValidationInheritor)
        await this.commonElements.clickSaveAndContinue()
        await this.commonElements.verifyPopupMessage(heirConstants.relationToInheritorAgeError)
    }


    async selectInheritorOptionyByText(option: string){
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.relationToInheritor).click()
        await this.page.getByRole(this.searchFieldRole).fill(option);
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.relationToInheritorlist).locator('li[aria-label="' + option + '"]').click()
    }

    async userPromptSelectInherit() {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const ask = (query: string) => new Promise<string>(resolve => rl.question(query, resolve));
        const gender = (await ask('Are you logged in as male or female? (male/female) ')).trim().toLowerCase();
        const relations = gender === 'female' ? femaleRelationInfo : maleRelationInfo;

        console.log('Available relations:');
        relations.forEach(rel => {
            console.log(`${rel.id}: ${rel.name}`);
        });

        const idInput = await ask('Please enter the relation id: ');
        rl.close();
        const relationId = parseInt(idInput.trim(), 10);
        const selected = relations.find(rel => rel.id === relationId);

        if (!selected) {
            throw new Error('Invalid relation id');
        }

        console.log(`Selected relation: ${selected.name}`);
        await this.selectInheritorOptionyByText(selected.name);
    }

    async validateInheritorReviewPage() {
        await this.verifyStep2SummeryPage()
        await this.general.verifyLocatorVisibility(this.page.locator('p:text-is("'+ heirConstants.relationToInheritor+'")'))

    }


    async verifyStep3PageOpened() {
        await this.general.verifyLocatorVisibilityAndTextContent(this.page.locator(this.step3Title), heirConstants.step3PageTitle)
    }

    async clickCaluclateHeirButton(){
        await this.page.locator(this.calculateHeirsButton).click()
    }

    
    async verifyCaluclateButtonIsDisabled(){
        await this.general.verifyLocatorIsDisabled(this.calculateHeirsButton)

    }

    async verifyCaluclateButtonIsVisible(){
        await this.general.verifyLocatorVisibility(this.page.locator(this.calculateHeirsButton))

    }

    async checkYesAnswerForQuestion(question: string){
        await this.page.locator("//div[text()='" + question + "']" + this.yesRadioButton).click()
    }


    async checkNoAnswerForQuestion(question: string){
        await this.page.locator("//div[text()='" + question + "']" + this.noRadioButton).click()
    }

    async fillNumberOfHeir(heirType: string, value:string){
        await this.page.locator(heirType).fill(value)
        await this.commonElements.clickOutSideField()
    }

    async userPromptHeirQuestion(){
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        const ask = (query: string) => new Promise<string>(resolve => rl.question(query, resolve));

        for (const [key, question] of Object.entries(heirQuestions)) {
            if (key.startsWith('numberOf')) {
                const value = (await ask(`${question}: `)).trim();
                if (value) {
                    // @ts-ignore dynamic access to locator by key name
                    await this.fillNumberOfHeir((this as any)[key], value);
                }
            } else {
                const answer = (await ask(`${question} (yes/no): `)).trim().toLowerCase();
                if (answer === 'yes') {
                    await this.checkYesAnswerForQuestion(question);
                } else {
                    await this.checkNoAnswerForQuestion(question);
                }
            }
        }

        rl.close();
        await this.clickCaluclateHeirButton();
        await this.page.waitForTimeout(1000);
        await this.commonElements.clickSaveAndContinue();
    }

    async validateTheHeirs(expectedList: any){
        for (let i = 0; i < expectedList.length; i++) {
            const items = await this.page.locator(this.listOfHeirs);
            const item = items.nth(i);
            await expect(await items.count()).toBe(expectedList.length);
            await expect(item.locator("p").nth(0)).toHaveText(expectedList[i].label);
            await expect(item.locator("p").nth(1)).toHaveText(expectedList[i].value);
        }
    }

    async verifyStep4PageOpened(){
        await expect(this.page.locator(this.fillHeirsInfoButton)).toBeVisible()
    }

    async verifyaddedHeirsListTitle(){
        await expect(this.page.locator(this.addedHeirsList)).toBeVisible()
    }

    async clickFillHeirsInfoButton(){
        await this.page.locator(this.fillHeirsInfoButton).click()
    }

    async checkApplicantInfo(data) {
        await this.page.locator(this.applicantAccordion).click()

        await expect(this.page.locator(this.applicantName)).toHaveText(data.username)
        await expect(this.page.locator(this.applicantInfo + "[text()='" + data.nationality +"']")).toBeVisible()
        await expect(this.page.locator(this.applicantInfo + "[text()='" + data.id_type.name +"']")).toBeVisible()
        await expect(this.page.locator(this.applicantInfo + "[text()='" + data.id_number +"']")).toBeVisible()
      
    }

    async checkHeirAgentRecord(data) {
        await this.page.locator(this.applicantAccordion).first().click()
        await expect(this.page.locator(this.applicantName).first()).toHaveText(data.username)  
    }

    async checkHeirClientRecord(data) {
        await this.page.locator(this.applicantAccordion).last().click()
        await expect(this.page.locator(this.applicantName).last()).toHaveText(data.full_name)    
    }

    async checkNewHeirRecord() {
        await this.page.locator(this.applicantAccordion).nth(1).click()
        await expect(this.page.locator(this.applicantName).nth(1)).toHaveText(heirInfo.full_name)
    }

    async selectHeirIDType(option: string) {
        await this.page.locator(this.heirIdType).click()
        await this.page.locator(this.heirIdTypeList).getByLabel(option).click()
    }

    async clickAddHeirButton() {
        await this.page.locator(this.addHeirButton).click()
    }

    async verifyAddAnotherHeirDateField(){
        await expect(this.page.locator(this.heirDOB).locator("..//..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
     
        await this.fillHeirDOB(deceasedInfo.hijriDOB)
        await this.selectGregorianRadioButton()
        await this.verifyDateValue(deceasedInfo.gregorianDOB)
        await this.selectHijriRadioButton()
        await this.verifyDateValue(deceasedInfo.hijriDOB)
    }

    async fillHeirDOB(date: string) {
        await this.page.locator(this.heirDOB).fill(date)
    }

    async pressEnter()
    {
        await this.page.keyboard.press('Enter')
    }
    
    async verifyInvalidHeirIdValidation(msg: string) {
        await expect(this.page.locator(this.heirIdNumber).locator("//ancestor::div[@id='wrapped-input']").locator(this.errorMsg)).toHaveText(msg)
    }


    async selectRelationToDeceased(relation: String){
        await this.page.locator(this.relationToDeceased).click()
        await this.page.locator('li[aria-label="' + relation + '"]').click()
    }

    async validateHeirInfo(heir: any) {
        heirInfo = await this.getHeirInfo()
        await expect(this.page.locator("//*[contains(@class, 'overflow-auto')]//div[text()='" + heirInfo.nationality +"']")).toBeVisible()
        await expect(this.page.locator("//*[contains(@class, 'overflow-auto')]//div[text()='" + heirInfo.full_name +"']")).toBeVisible()
        await expect(this.page.locator("//*[contains(@class, 'overflow-auto')]//div[text()='" + heir.id +"']")).toBeVisible()
        await expect(this.page.locator("//*[contains(@class, 'overflow-auto')]//div[text()='" + heir.idType +"']")).toBeVisible()
    
    }
    
    
      async getHeirInfo(){
        const userInfoResponse = await this.page.waitForResponse(process.env.TRKT_BE_API_URL +'v1/inheritance/request/validate/heirinfo/')
        const userInfoBody = await userInfoResponse.json();
        heirInfo = userInfoBody.result
        return heirInfo
      }

      async clickDeleteHeir() {
        await this.page.locator(this.deleteIcon).click()
    }

    async validateTheHeirWasDeleted() {
        await expect(this.page.locator(this.deleteIcon)).not.toBeVisible()
        await this.checkNumberOfAddedHeirs(1)
    }

    async checkNumberOfAddedHeirs(count: number){
        await expect(this.page.locator(this.applicantAccordion)).toHaveCount(count)

    }

    async checkWifeExtraField(heir: any) {
        if(heir.relation == 'زوجة'){
            await expect(this.page.locator(this.isWifePregnantRadio)).toHaveCount(2)
        }else{
            await expect(this.page.locator(this.isWifePregnantRadio)).toHaveCount(0);
        }
    }

    async confirmDeleteHeir() {
        await this.page.locator(this.confirmDelete).click()
    }

      async checkMissingFieldsValidation() {
        await this.commonElements.clickAddButton()
        await expect(this.page.locator(this.missingDate).locator("//ancestor::div[@id='wrapped-input']").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await this.fillMisingDate(deceasedInfo.hijriDOB)
        await this.page.locator(this.gregorianMissingRadio).click()
        await this.verifyDateValue(deceasedInfo.gregorianDOB)
        await this.page.locator(this.hijriMissingRadio).click()
        await this.verifyDateValue(deceasedInfo.hijriDOB)

      }

      async fillMisingDate(date: string){
        await this.page.locator(this.missingDate).clear()
        await this.page.locator(this.missingDate).fill(date)
    }
      async selectMissingHeir() {
        await this.page.locator(this.isHeirMissing).click()
      }

      async selectMinorHeir() {
        await this.page.locator(this.mentallyUnderageRadio).click()
      }

    async checkMinorFieldsValidation() {
        await this.commonElements.clickAddButton()
        await expect(this.page.locator(this.uploadMinorFile).locator("..//..").locator(this.errorMsg).nth(1)).toHaveText(constants.required_Field_Error)
       
        await this.uploadMinorDocument(constants.largeImgFilePath)
        await expect(this.page.locator(this.uploadMinorFile).locator("..//..").locator(this.errorMsg).nth(0)).toHaveText(heirConstants.largeCertificateFileError)
    
        await this.uploadMinorDocument(constants.excelFilePath)
        await expect(this.page.locator(this.uploadMinorFile).locator("..//..").locator(this.errorMsg).nth(0)).toHaveText(heirConstants.invalidCertificateFileError)
    
    }

    async verifyDefaultSelectedProperities() {
        await this.general.verifyLocatorVisibility(this.page.locator(this.aliveDisabledRadio)) 
        await this.general.verifyLocatorVisibility(this.page.locator(this.deadDisabledRadio)) 
        await expect(this.page.locator(this.mentallyNotUnderageRadio)).toHaveAttribute('checked')
        await expect(this.page.locator(this.notHeirMissing)).toHaveAttribute('checked')
    }

      
    async uploadMinorDocument(path: string) {
        await this.page.locator(this.uploadMinorFile).setInputFiles(path)
        await this.commonElements.waitUntilSpinnerIsInvisible()
    }

    async verifyStep5PageOpened(){
        await expect(this.page.locator(this.witnessTitle)).toBeVisible()
    }

    async clickSaveAsDraft() {
        await this.page.locator(this.saveAsDraftButton).click()
    }

    async verifyStep5RequiredFields(){
        await expect(this.page.locator(this.relationToInheritor).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.mobileNumber).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.idType).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.witnessIdNumber).locator("..//..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)

    }

    async fillWitnessIdNumber(idNumber: string) {
        await this.page.locator(this.witnessIdNumber).clear()
        await this.page.locator(this.witnessIdNumber).fill(idNumber)
    }

    async fillWitnessDOB(date: string){
        await this.page.locator(this.deceasedDateOfBirth).clear()
        await this.page.locator(this.deceasedDateOfBirth).fill(date)
    }

    async clickWitnessInfoMessage(){
        await this.page.locator(this.witnessInfoMessage).click()
    }

    async verifyFirstWitnessInfo() {
        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).first()
        .locator('span.text-base:text-is("'+ this.witnessInfo.full_name +'")'))

        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).first()
        .locator('div:text-is("'+ firstWitneesInfo.idType+'")'))


        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).first()
        .locator('div:text-is("'+ firstWitneesInfo.id+'")'))

        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).first()
        .locator('div:text-is("'+ firstWitneesInfo.hijriDOB +' هـ")'))


        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).first()
        .locator('div:text-is("ذكر")'))

        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).first()
        .locator('div:text-is("العم الشقيق")'))
        
        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).first()
        .locator('div:text-is("'+ this.witnessInfo.nationality+'")'))

        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).first()
        .locator('div:text-is("0512121200")'))

    }

    async getWitnessInfo(){
        const witnessResponse = await this.page.waitForResponse(process.env.TRKT_BE_API_URL +'v1/inheritance/request/validate/witnessinfo/')
        const witnessBody = await witnessResponse.json();
        this.witnessInfo = await witnessBody.result
    }

    async waitUntilCheckButtonVisible(){
        await this.general.verifyLocatorVisibility( this.page.locator(this.checkbutton))
    }

    async verifySecondWitnessInfo() {
        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).nth(1)
        .locator('span.text-base:text-is("'+ this.witnessInfo.full_name +'")'))

        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).nth(1)
        .locator('div:text-is("'+ secondWitneesInfo.idType+'")'))


        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).nth(1)
        .locator('div:text-is("'+ secondWitneesInfo.id+'")'))

        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).nth(1)
        .locator('div:text-is("'+ secondWitneesInfo.hijriDOB +' هـ")'))


        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).nth(1)
        .locator('div:text-is("ذكر")'))

        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).nth(1)
        .locator('div:text-is("الخال لأم")'))
        
        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).nth(1)
        .locator('div:text-is("'+ this.witnessInfo.nationality+'")'))

        await this.general.verifyLocatorVisibility( this.page.locator(this.witnessAccordion).nth(1)
        .locator('div:text-is("0512121210")'))

    }

    
    async verifyReviewRequestStepOpened() {
        await this.general.verifyLocatorVisibility(this.page.locator(this.reviewRequestTitle))
    }

    async validateTheWitnessWasDeleted() {
        await this.general.verifyLocatorNotVisible( this.page.locator(this.witnessAccordion))
    }

    async checkNumberOfAddedWitnesses(count: number){
        await expect(this.page.locator(this.witnessAccordion)).toHaveCount(count)
    }

    async confirmDeleteWitness() {
        await this.commonElements.clickYesButton()
    }

    async editDeceasedInfoSection() {
        await this.page.locator(this.editDeceasedInfo).click()
    }
    
    async editCalcualtedHeirsSection() {
        await this.page.locator(this.editCalcualtedHeirs).click()
    }

    async editHeirsInfoSection() {
        await this.page.locator(this.editHeirsInfo).click()
    }
    
    async editWitnessesInfoSection() {
        await this.page.locator(this.editWitnessesInfo).click()
    }

    async reviewWitnessesInfoSection() {
        let count = await this.page.locator(this.reviewSections).count();
        let section = await this.page.locator(this.reviewSections).nth(count - 2)
        section.click()
        let content = await this.page.locator(this.sectionContent).nth(count - 2)

        await this.general.verifyLocatorVisibility( section.locator('span.font-bold'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("'+ firstWitneesInfo.idType+'")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("'+ firstWitneesInfo.id+'")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("'+ firstWitneesInfo.hijriDOB +' هـ")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("ذكر")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("العم الشقيق")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("الحنسية:")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("0512121200")'))

        section = await this.page.locator(this.reviewSections).last()
        section.click()
        content = await this.page.locator(this.sectionContent).last()
        await this.general.verifyLocatorVisibility( section.locator('span.font-bold'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("'+ secondWitneesInfo.idType+'")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("'+ secondWitneesInfo.id+'")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("'+ secondWitneesInfo.hijriDOB +' هـ")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("ذكر")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("الخال لأم")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("الحنسية:")'))
        await this.general.verifyLocatorVisibility( content.locator('div:text-is("0512121210")'))
    }

    async reviewHeirsInfoSection() {
        await this.page.locator(this.reviewSections).nth(2).click()
        
        // const data = HomePage.UserInfo
        // await this.general.verifyLocatorVisibility(this.page.locator(this.reviewSections).nth(2).locator('p.font-bold:text-is("'+ data.username +'")'))
        // await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("'+ data.nationality +'")'))
        // await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("' + data.id_type.name +'")'))
        // await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("'+ data.id_number +'")'))
       

        let counter = 2
        for (const heir of heirsInfo) {
            counter ++;
            let section = await this.page.locator(this.reviewSections).nth(counter)
            section.click()
            let content = await this.page.locator(this.sectionContent).nth(counter)

            await this.general.verifyLocatorVisibility(section.locator('p.font-bold'))
            await this.general.verifyLocatorVisibility(content.locator('div:text-is("' + heir.idType +'")'))
            await this.general.verifyLocatorVisibility(content.locator('div:text-is("'+ heir.id +'")'))
            await this.general.verifyLocatorVisibility(content.locator('div:text-is("الجنسية")'))

        }

    }

    async reviewCalcualtedHeirsSection() {
        await this.validateTheHeirs(listOfHeirs)

    }

    async reviewApplicantInfoSection() {
        await this.page.locator(this.reviewSections).nth(1).click()

        // const data = HomePage.UserInfo
        // await expect(this.page.locator(this.reviewSections).nth(1).locator('span.font-bold').first()).toHaveText(data.username)
        // await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(1).locator('div:text-is("'+ data.nationality +'")'))
        // await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(1).locator('div:text-is("' + data.id_type.name +'")'))
        // await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(1).locator('div:text-is("'+ data.id_number +'")'))
        // await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(1).locator('div:text-is("'+ data.dob +' هـ")'))
        // await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(1).locator('div:has-text("رقم الجوال")'))

        // const gender = this.general.getGenderByID(data.gender)
        // await this.general.verifyLocatorVisibility(
        //     this.page
        //         .locator(this.sectionContent)
        //         .nth(1)
        //         .locator('div:text-is("' + gender + '")')
        // )
        
    }

    async reviewDeceasedInfoSection(){
        await this.page.locator(this.reviewSections).nth(0).click()
        const info =  this.deceasedinfoResponse.result

        await this.general.verifyLocatorVisibility(this.page.locator(this.reviewSections).nth(0).locator('span:text-is("'+ info.name+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(0).locator('p:text-is("'+ info.nationality+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(0).locator('p:text-is("'+ deceasedInfo.idType+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(0).locator('p:text-is("'+ deceasedInfo.id+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(0).locator('p:text-is("'+ deceasedInfo.hijriDOB+' هـ")'))

        const formatedDate = info.date_of_death.replace(/-/g, "/")
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).locator('p:text-is("'+ formatedDate+' هـ")'))

    
        let gender = this.general.getGenderByID(info.gender)
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).locator('p:text-is("'+ gender+'")'))
        
        await this.page.locator(this.deathCertificateButton).click()
        await this.page.locator(this.familyCertificateButton).click()

    }

    async clickShowDetailsButton() {
        await this.page.locator(this.showDetailsButton).click()
    }

    async verifyRequestDetails() {
        await this.general.verifyLocatorVisibility(this.page.locator(this.requestDetailsTitle))
        await this.general.verifyLocatorVisibility(this.page.locator(this.requestDetailsStatus))

    }

    async getRequestTawtheeqID() {
        const tawtheeqRequestID = await this.page.locator(this.requestIDValue).innerText();
    
        // Store the extracted tawtheeqRequestID in credentials
        credentials.tawtheeqRequestID = { tawthereqID: tawtheeqRequestID };
    
        console.log("tawtheeqRequestID stored in credentials :", credentials.tawtheeqRequestID.tawthereqID);
       
    }

    async clickConfirmIfVisible() {
        const confirmButton = this.page.locator(this.commonElements.confirmButton);
        try {
            await confirmButton.waitFor({ state: 'visible', timeout: 3000 });
            await confirmButton.click()
        } catch (error) {
        }
    }

    async cancelHeirRequest() {
        await this.page.locator(this.cancelRequest).click();
        await this.page.locator(this.dialogCancelbutton).click();
        await this.commonElements.fillOTP("123456")

        const clickPromise = this.commonElements.clickCheckButton()
        const responsePromise = this.page.waitForResponse((response) =>
            response.url().includes('/v1/inheritance/heirs/verify-otp?code=')
        );
    
        await Promise.all([clickPromise, responsePromise])
            .then(([clickResult, response]) => {
                expect(response.status()).toBe(200);
            })
            .catch((error) => {
            });
    }


    async clickCheckAndGetDeceasedInfo() {
        const clickPromise = this.page.locator(this.commonElements.checkButton).click()
        const responsePromise = this.page.waitForResponse(process.env.TRKT_BE_API_URL +'v1/inheritance/request/validate/deceasedinfo/')
        
        await Promise.all([clickPromise, responsePromise])
        .then(async ([clickResult, response]) => {
            this.deceasedinfoResponse = await response.json()
        })
        .catch((error) => {
            console.log(error)
        });
    }

    async clickCheckAndGetHeirInfo() {
        const clickPromise = this.page.locator(this.commonElements.checkButton).click()
        // const responsePromise = this.page.waitForResponse(process.env.TRKT_BE_API_URL +'v1/inheritance/request/validate/deceasedinfo/')
        
        // await Promise.all([clickPromise, responsePromise])
        // .then(async ([clickResult, response]) => {
        //     this.deceasedinfoResponse = await response.json()
        // })
        // .catch((error) => {
        //     console.log(error)
        // });
    }
    

    async selectAgencyRelationToInheritor() {
        await this.selectRelationToInheritor(heirConstants.AgencyRelationToInheritor)
    }

    
    async fillAgentDOB(date: string){
        await this.page.locator(this.agent_dateOfBirth).clear()
        await this.page.locator(this.agent_dateOfBirth).fill(date)
        await this.commonElements.clickOutSideField()
    }

    async fillAgentID(type: string, id: string){
        await this.page.locator(this.idType).nth(1).click()
        await this.page.locator(this.idTypeList).getByLabel(type).click()
        await this.page.locator(this.agent_idNumber).clear()
        await this.page.locator(this.agencyNumber).fill(id)
    }

    async fillAgentIDUpdated(type: string, id: string)
    {
        await this.page.locator(this.idType).nth(1).click()
        await this.page.locator(this.idTypeList).getByLabel(type).click()
        await this.page.locator(this.agent_idNumber).nth(0).fill(id)
    }

    async verifyAgentIdValidation(){
        await this.fillAgentID(heirConstants.idNumber,"256")
        await this.clickCheckButton()
        await expect(this.page.locator(this.idNumber).locator("..").locator(this.errorMsg)).toHaveText(heirConstants.idNumberError)

        await this.fillAgentID(heirConstants.iqamaNumber,"156")
        await this.clickCheckButton()
        await expect(this.page.locator(this.idNumber).locator("..").locator(this.errorMsg)).toHaveText(heirConstants.iqamaNumberError)

    }

    async verifyStep1AgnetInfo(data) {
        
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(1).locator('.p-card-content div:text-is("'+ data.full_name+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(1).locator('div:text-is("'+ data.identity_number+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(1).locator('div:text-is("'+ agencyInfo.idType+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(1).locator('div:text-is("'+ data.birth_date_hijri +' هـ")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(1).locator('div:text-is("0512312312")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(1).locator('div:text-is("'+ data.nationality+'")'))

        let gender = this.general.getGenderByID(data.gender)
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(1).locator('div:text-is("'+ gender+'")'))
    }

    async verifyStep2AgentAndAgencySummery() {
        // await this.general.verifyLocatorVisibilityAndTextContent(this.page.locator('.p-card-body').nth(1)
        // .locator('.text-new-neutral-shades-primary').nth(0), HomePage.UserInfo.username)

        await this.general.verifyLocatorVisibilityAndTextContent(this.page.locator('.p-card-body').nth(1)
        .locator('.text-new-neutral-shades-primary').nth(1), agencyInfo.agentRelationToInheritor)


        await this.general.verifyLocatorVisibilityAndTextContent(this.page.locator('.p-card-body').nth(1)
        .locator('.text-new-neutral-shades-primary').nth(2), HeirRequest.clientInfo.full_name)

        await this.general.verifyLocatorVisibilityAndTextContent(this.page.locator('.p-card-body').nth(1)
        .locator('.text-new-neutral-shades-primary').nth(3), agencyInfo.heirRelationToInheritor)
    }

    
    async getClientInfo(id: string){

        const response = await this.page.waitForResponse(async (res) => {
            const isCorrectURL = res.url().includes('v1/inheritance/request/validate/beneficiaryinfo/');
            const request = res.request();
            const payload = request.postData();
        
            if (payload) {
              const parsedPayload = JSON.parse(payload);
              return (
                isCorrectURL &&
                parsedPayload.id_number === id
              );
            }
            return false;
          });
        
          const clientInfoBody = await response.json();
          HeirRequest.clientInfo = await clientInfoBody.result        
    }


    async selectAgencyType(option: string) {
        await this.page.locator(this.agencyTypes).click()
        await this.page.getByLabel(option).click()
    }


    async fillAgencyNumber(number: string){
        await this.page.locator(this.agencyNumber).clear()
        await this.page.locator(this.agencyNumber).fill(number)
    }

    
    async verifyAgentRequiredFields(){
        await expect(this.page.locator(this.agent_idType).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.agent_idNumber).locator("..//..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.agent_dateOfBirth).locator("..//..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
        await expect(this.page.locator(this.agent_mobileNumber).locator("..").locator(this.errorMsg)).toHaveText(constants.required_Field_Error)
    }

    async fillAgentMobileNumber(number: string) {
        await this.page.locator(this.agent_mobileNumber).nth(1).clear()
        await this.page.locator(this.agent_mobileNumber).nth(1).fill(number)
    }

    async verifyAgentInvalidMobileValidation(msg: string){
        await expect(this.page.locator(this.agent_mobileNumber).locator("..").locator(this.errorMsg)).toHaveText(msg)
    }

    async verifyAgencyInfo(data) {
    
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(2).locator('div:text-is("'+ agencyInfo.agencyType+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator('.p-card-body').nth(2).locator('div:text-is("'+ agencyInfo.agencyNumber+'")'))
       
        const issue_date_hijri = data.issue_date_hijri.replace(/-/g, "/")
        await this.general.verifyLocatorVisibility(this.page.locator('div:text-is("'+ issue_date_hijri+' هـ")'))

        const end_date_hijri = data.end_date_hijri.replace(/-/g, "/")
        await this.general.verifyLocatorVisibility(this.page.locator('div:text-is("'+ end_date_hijri+' هـ")'))

        const issue_date = data.issue_date.replace(/-/g, "/")
        await this.general.verifyLocatorVisibility(this.page.locator('div:text-is("'+ issue_date+'")'))

        const end_date = data.end_date.replace(/-/g, "/")
        await this.general.verifyLocatorVisibility(this.page.locator('div:text-is("'+ end_date+'")'))

    }

    async getAgencyInfo() {
        const agencyInfoResponse = await this.page.waitForResponse(process.env.TRKT_BE_API_URL +'v1/inheritance/request/validate/agencyinfo/')
        const agencyInfoBody = await agencyInfoResponse.json();
        HeirRequest.agencyData = await agencyInfoBody.result
    }

    async verifyAgencySuccessMessage() {
        await this.general.verifyLocatorVisibilityAndTextContent(this.page.locator(this.agencySuccessMessage), `تم التحقق من الوكالة الداخلية رقم ${agencyInfo.agencyNumber}`)
        await this.commonElements.clickContinueButton()
    }


    async verifyExternalAgencySuccessMessage() {
        await this.general.verifyLocatorVisibilityAndTextContent(this.page.locator(this.agencySuccessMessage), `تم التحقق من الوكالة الخارجية رقم ${agencyInfo.agencyNumber}`)
        await this.commonElements.clickContinueButton()
    }

    async selectHeirRelationToInheritor(option: string) {
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.heirRelationToInheritor).click()
        await this.page.getByRole(this.searchFieldRole).fill(option);
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.relationToInheritorlist).locator('li[aria-label="' + option + '"]').click()
    }

    async selectAgentRelationToInheritor(option: string) {
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.agentRelationToInheritor).click()
        await this.page.getByRole(this.searchFieldRole).fill(option);
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.relationToInheritorlist).locator('li[aria-label="' + option + '"]').click()
    }


    async reviewAgentInfoSection() {
        await this.page.locator(this.reviewSections).nth(2).click()
        const data = HeirRequest.clientInfo

        await expect(this.page.locator(this.reviewSections).nth(2).locator('span.font-bold')).toHaveText(data.full_name)
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("'+ data.identity_number+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("'+ agencyInfo.idType+'")'))
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("'+ data.birth_date_hijri +' هـ")'))
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("0512312312")'))
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("'+ data.nationality+'")'))

        let gender = this.general.getGenderByID(data.gender)
        await this.general.verifyLocatorVisibility(this.page.locator(this.sectionContent).nth(2).locator('div:text-is("'+ gender+'")'))
       
    }

    async verifyHeirRelationToInheritorAgeValidation() {
        await this.selectAgentRelationToInheritor("العم الشقيق")
        await this.selectHeirRelationToInheritor("أب")
        await this.commonElements.clickSaveAndContinue()
        await this.commonElements.verifyPopupMessage(heirConstants.relationToInheritorAgeError)
        await this.commonElements.clickOnAgreeButton()
    }

    async verifyAgentRelationToInheritorAgeValidation() {
        await this.selectAgentRelationToInheritor("أب الأب")
        await this.selectHeirRelationToInheritor("العم الشقيق")
        await this.commonElements.clickSaveAndContinue()
        await this.commonElements.verifyPopupMessage(heirConstants.relationToInheritorAgeError)
        await this.commonElements.clickOnAgreeButton()

    }

    async verifyAgentHeirasSameRelationToInheritorValidation() {
        await this.selectAgentRelationToInheritor("أب")
        await this.selectHeirRelationToInheritor("أب")
        await this.commonElements.clickSaveAndContinue()
        await this.commonElements.verifyPopupMessage(heirConstants.sameAgentHeirRelationError)
        await this.commonElements.clickOnAgreeButton()

    }

    async logoutUser(page: Page): Promise<void> {
        // Define the logout locator inside the function
        const logOut = page.locator('div.font-bold.text-new-primary-80.cursor-pointer:text("خروج")');
    
        // Logout Functionality 
        await expect(logOut).toBeVisible();
        await logOut.click();
    
        // Clear Local Storage
        await page.evaluate(() => localStorage.clear());
        console.log('Local storage cleared.');
    
        // Clear Cache and Cookies
        const context = page.context();
        await context.clearCookies();
        console.log('Cookies cleared.');
        await context.clearPermissions(); // Clears granted permissions
        console.log('Cache and permissions cleared.');
    
        console.log('All storage, cache, and cookies cleared after logout.');
}



async  sendInheritanceWebhook(page: Page): Promise<void> {
    // Create an API context using Playwright's request module
    const apiContext = await request.newContext();

    // Request headers (ensuring they match Postman)
    const headers = {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'application/json, text/plain, */*',
        'Referer': 'https://merathdcstgadmin.moj.gov.sa/', 
        'Origin': 'https://merathdcstgadmin.moj.gov.sa',
        'Cookie': 'MOJi=1090691594.6007.0000', // Ensure this is still valid
    };

    // Request body
    const body = {
        request_number: deceasedInfo.id,
        identity_id: credentials.tawtheeqRequestID.tawthereqID,
        action_id: 3,
    };

    // Perform API request
    const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/inheritance-webhook/', {
        headers,
        data: body,
        timeout: 30000, // Increase timeout to handle potential delays
    });

    // Log response for debugging
    console.log('Status Code:', response.status());
    console.log('Response Headers:', response.headers());

    try {
        const responseBody = await response.json();
        console.log('Response:', responseBody);
    } catch (error) {
        console.error('Failed to parse JSON response:', await response.text());
    }
    
    // Close API context
    await apiContext.dispose();
}





    




}

