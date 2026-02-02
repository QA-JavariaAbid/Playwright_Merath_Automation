import { Page, Locator, expect, BrowserContext } from '@playwright/test';
import NafithLoginPage from '../utils/nafithLogin.page';
import HomePage from '../homepage/homePage.page';
import LandingPage from '../landingPage.page';
import { HeirCredential } from '../../constants/credentails';
import { requestDetailsLocators } from '../../constants/locatorData/requestDetailslocator.text';
import { EstatesInverotyAssetLocator } from '../../constants/locatorData/EstatesInverotyAssetlocator.text';
import { orderDataLocators } from '../../constants/locatorData/orderdatalocator.text';
import fs from 'fs';
import * as path from 'path';


import { genericText } from '../../constants/testData/generic.text';
import { text } from 'node:stream/consumers';
import exp from 'node:constants';
import { heirsDeceasedLocators } from '../../constants/locatorData/heirsdeceasedlocator.text';
import { estateasstesPageLocators } from '../../constants/locatorData/estateasstespage.text';
import { DJangoLoginLocators } from '../../constants/locatorData/DJangoLocators/DJangoLoginLocator.text';
import { DepositInquiryLocators } from '../../constants/locatorData/DJangoLocators/DepositInquiryLocator';
import { BankInquiryLocators } from '../../constants/locatorData/DJangoLocators/BankInquiryLocator.text';
import { InvestmentInquiryquiryLocators } from '../../constants/locatorData/DJangoLocators/InvestmentInquiryquiryLocator.text';
import { CommandmentsInquiryLocators } from '../../constants/locatorData/DJangoLocators/commandmentsinquirylocators.text';
import { CommercialRecordInquiryLocators } from '../../constants/locatorData/DJangoLocators/CommercialRecordInquiryLocator.text';

import { APIRequestContext, request } from '@playwright/test';

// Importing function of generateRandomAccNum and generateRandomIBAN
import { generateRandomAccNum as AccNum, generateRandomIBAN as IBAN, credentials } from '../../constants/credentails';

// Importing function of ReadJSON and UpdateJSON
import { readJson as Read, updateJson as update } from '../../constants/credentails';
import { deceasedInfo } from '../../constants/testData/deceasedInfo.text';

const BASE_URL = 'https://merathdcstgadmin.moj.gov.sa/api/v1/callback/bank-account';

interface Heir {
    name: string;
    id: string;
    relation: string;
}

// TypeGuard Function for Heir Login 
function isHeirCredential(credential: any): credential is HeirCredential {
    return (
        typeof credential === 'object' &&
        credential !== null &&
        'name' in credential &&
        'id' in credential &&
        'username' in credential &&
        'password' in credential
    );
}



// Generate Random Account Number 
export function generateRandomAccNum(): string {
    const bankCode = "000"; // Keep this part fixed for the Bank Code
    const randomPart = Array.from({ length: 15 }, () => Math.floor(Math.random() * 10)).join("");
    return `${bankCode}${randomPart}`; // Concatenate Bank Code with random digits
}

// Genrate Random IBAN
export function generateRandomIBAN(accNum: string): string {
    const countryCode = "SA";
    const checkDigits = "03";
    const bankCode = "80";
    return `${countryCode}${checkDigits}${bankCode}${accNum}`;
}


export default class EstateInventory {


    private readonly page: Page;
    // Applicant Information Locator 

    private apiContext: APIRequestContext;


    // Estate Inventory Asset Page
    public readonly copyID: Locator;
    public readonly OrderDataHeader: Locator;
    public readonly orderNoText: Locator;
    public readonly orderNoData: Locator;
    public readonly applicantNameText: Locator;
    public readonly applicantName: Locator;
    public readonly applicantiDText: Locator;
    public readonly applicantTextData: Locator;
    public readonly applicantID: Locator;
    public readonly orderSttaus: Locator;
    public readonly orderStatusText: Locator;

    // Search Request Details 
    public readonly HeirLimitationText: Locator;
    public readonly EstateInventoryText: Locator;
    public readonly DivisionOfStateText: Locator;
    public readonly orderNumText: Locator;
    public readonly applicationSubmissionDateText: Locator;
    public readonly applicationSubmissionFormatText: Locator;
    public readonly applicantText: Locator;
    public readonly ordersStatusText: Locator;

    // Verify Text of حصر التركة Tab || Order Data
    public readonly OrderNoText: Locator;
    public readonly ApplicantText: Locator;
    public readonly ApplicantIDNotext: Locator;
    public readonly RequestOrderStatus: Locator;

    // Estate Assets Text 
    public readonly EstateAssets: Locator;
    public readonly CashAssets: Locator;
    public readonly InvestmnentAssets: Locator;
    public readonly RealEstateAssets: Locator;
    public readonly DeclarationsAssets: Locator;
    public readonly BondsAssets: Locator;
    public readonly CommercialRecordsAssets: Locator;
    public readonly DocumnetDebtsAssets: Locator;
    public readonly CommandmentsAssets: Locator;

    // DJango Locators
    public readonly username: Locator;
    public readonly password: Locator;
    public readonly clickLogin: Locator;
    public readonly searchID: Locator;
    public readonly inheritanceID: Locator;
    public readonly searchEstateList: Locator;

    // Open Deposits
    public readonly openDeposit: Locator;
    public readonly nafithNum: Locator;
    public readonly depositState: Locator;
    public readonly calendarDate: Locator;
    public readonly calendarTime: Locator;
    public readonly todayDate: Locator;
    public readonly todayTime: Locator;
    public readonly saveInquiryData: Locator;

    // Open Banks 
    public readonly openBank: Locator;
    public readonly nafithNumBank: Locator;
    public readonly msgUID: Locator;
    public readonly BankState: Locator;
    public readonly saveInquiryDataBank: Locator;

    // Open Investmnents
    public readonly openInvestmnent: Locator;
    public readonly nafithNumInvestment: Locator;
    public readonly msgUIDInvestment: Locator;
    public readonly InvestmentState: Locator;
    public readonly saveInquiryDataInvestment: Locator;

    // Open Commandments
    public readonly openCommandments: Locator;
    public readonly nafithNumCommandments: Locator;
    public readonly msgUIDommandments: Locator;
    public readonly commandmentsState: Locator;
    public readonly saveInquiryCommandments: Locator;

    // Open Commercial Records
    public readonly openCommercialRecords: Locator;
    public readonly nafithNumCommericalRecords: Locator;
    public readonly msgUIDCommercialrecords: Locator;
    public readonly commercialRecordsState: Locator;
    public readonly saveInquiryCommercialRecord: Locator;

    // Inquiries Completed
    public readonly allInquiryStatus: Locator;
    public readonly estateInventoryText: Locator;

    // PDF Download Deceased Person
    public readonly deceasedInfoDownloadButton: Locator;

    // Re-Inquiry Button 
    public readonly reinquiryButton: Locator;

    // Submit Request Button
    public readonly submitRequest: Locator;
    public readonly viewDetailsButton: Locator;
    public readonly viewRequest: Locator;
    public readonly searchRequest: Locator;
    public readonly infoText: Locator;

    // View Cash Asset Functionality
    public readonly cashAsset: Locator;
    public readonly cashAssetStatus: Locator;
    public readonly viewCashAssetButton: Locator;

    // Cash Asset Details Page 
    public readonly cashAssetheader: Locator;
    public readonly cashinbankaccounts: Locator;
    public readonly cashininvestmentaccount: Locator
    //--- Back to Estate Inventory----//
    public readonly backEstateInventory: Locator;

    // Initiate Estate Division 
    public readonly estateDivisionText: Locator;
    public readonly startDivisionButton: Locator;
    public readonly showDivisionButton: Locator;

    // Division Page 
    public readonly divisionTitle: Locator;
    public readonly divisionTitle1: Locator;
    public readonly divisionTitle2: Locator;

    // Asset Title text 
    public readonly cashAssetTextTitle: Locator;
    public readonly investmentAssetTextTitle: Locator;
    public readonly depositAssetTextTitle: Locator;
    public readonly fundAssetTextTitle: Locator;


    // Cash Summary 
    public readonly cashSummryTitle: Locator;
    public readonly cashSummaryHeader: Locator;
    public readonly countAmount: Locator;

    // Approve Division
    public readonly approveDivisionButton: Locator;
    public readonly enterOTP: Locator;
    public readonly clickVerifyOTP: Locator;
    public readonly viewBankInfo: Locator;
    public readonly divisionCheckBox: Locator;
    public readonly backToDivision: Locator;

    // Logout 
    public readonly logOut: Locator;

    // Search Heir
    public readonly searchHeir: Locator;
    public readonly heirmsgID: Locator;
    public readonly heirSRN: Locator;
    public readonly heirStatus: Locator;
    public readonly heirsavedInquiry: Locator;







    public readonly electronicServicesTab = 'a[href="/online-services"]';
    public readonly stateInventoryServiceButton = 'a[href="/state-inventory-service"]';
    public readonly openRequestPage = 'a[href="/my-orders"]';

    // Define the selector as a readonly property
    public readonly startServiceButton = '.text-white.text-lg.font-bold.leading-\\[18px\\]';

    // Define the dropdowns
    public readonly dropdown = '#selectedType'; // Container selector
    public readonly dropdownTrigger = '#selectedType .p-dropdown-trigger'; // Trigger selector to open the dropdown
    public readonly dropdownItem = '#selectedType_list .p-dropdown-item'; // Dropdown item selector (assuming .p-dropdown-item class is used for items)
    //public readonly idNumber = '.flex.flex-wrap.justify-between.pb-\\[10px\\].border-b.border-new-neutral-grey-40';
    public readonly sendRequestButton = '.p-button-label[data-pc-section="label"]';
    public readonly acceptButton = '.p-button-label[data-pc-section="label"]';
    public readonly homePageRedirectionButton = 'button[data-pc-name="button"] .px-2';
    public readonly EstatePhonenumber: Locator;
    public readonly Dropdown: Locator;
    public readonly himself: Locator;
    public readonly Deceasedlist: Locator;
    public readonly Deceasedname: Locator;
    public readonly DeceasedName: Locator;
    public readonly Trigger: Locator;
    public readonly ShowDetails: Locator;
    




    // Function to click the start service button


    //state-inventory-service

    // Selector for the error message using class
    public readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        //Initialize Applicant Person Locator's using constants
        this.submitRequest = page.locator(requestDetailsLocators.submitRequest);
        this.copyID = page.locator(EstatesInverotyAssetLocator.copyID);
        this.viewRequest = page.locator(requestDetailsLocators.viewRequest);
        this.searchRequest = page.locator(requestDetailsLocators.searchRequest);
        this.viewDetailsButton = page.locator(requestDetailsLocators.viewDetailsButton).nth(0);
        this.infoText = page.locator(requestDetailsLocators.infoText);
        this.OrderDataHeader = page.locator(EstatesInverotyAssetLocator.OrderDataHeader);

        this.orderNoText = page.locator(EstatesInverotyAssetLocator.orderNoText);
        this.orderNoData = page.locator(EstatesInverotyAssetLocator.orderNoData);
        this.applicantNameText = page.locator(EstatesInverotyAssetLocator.applicantNameText);
        this.applicantName = page.locator(EstatesInverotyAssetLocator.applicantName);
        this.applicantiDText = page.locator(EstatesInverotyAssetLocator.applicantiDText);
        this.applicantTextData = page.locator(EstatesInverotyAssetLocator.applicantTextData);
        this.applicantID = page.locator(EstatesInverotyAssetLocator.applicantID);
        this.orderSttaus = page.locator(EstatesInverotyAssetLocator.orderSttaus);
        this.orderStatusText = page.locator(EstatesInverotyAssetLocator.orderStatusText);

        // Search Request Details Text
        this.HeirLimitationText = page.locator(requestDetailsLocators.HeirLimitationText);
        this.EstateInventoryText = page.locator(requestDetailsLocators.EstateInventoryText);
        this.DivisionOfStateText = page.locator(requestDetailsLocators.DivisionOfStateText);
        this.orderNumText = page.locator(requestDetailsLocators.orderNumText);
        this.applicationSubmissionDateText = page.locator(requestDetailsLocators.applicationSubmissionDateText);
        this.applicationSubmissionFormatText = page.locator(requestDetailsLocators.applicationSubmissionFormatText);
        this.applicantText = page.locator(requestDetailsLocators.applicantText);
        this.ordersStatusText = page.locator(requestDetailsLocators.ordersStatusText);

        // Request : Order Data Details
        this.OrderNoText = page.locator(orderDataLocators.orderNoText);
        this.ApplicantText = page.locator(orderDataLocators.applicantText);
        this.ApplicantIDNotext = page.locator(orderDataLocators.applicantIDNotext);
        this.RequestOrderStatus = page.locator(orderDataLocators.requestOrderStatus);

        // Initialize Locate Estate Assets Text using global locators
        this.EstateAssets = page.locator(estateasstesPageLocators.EstateAssets);
        this.CashAssets = page.locator(estateasstesPageLocators.CashAssets);
        this.InvestmnentAssets = page.locator(estateasstesPageLocators.InvestmnentAssets);
        this.RealEstateAssets = page.locator(estateasstesPageLocators.RealEstateAssets);
        this.DeclarationsAssets = page.locator(estateasstesPageLocators.DeclarationsAssets);
        this.BondsAssets = page.locator(estateasstesPageLocators.BondsAssets);
        this.CommercialRecordsAssets = page.locator(estateasstesPageLocators.CommercialRecordsAssets);
        this.DocumnetDebtsAssets = page.locator(estateasstesPageLocators.DocumnetDebtsAssets);
        this.CommandmentsAssets = page.locator(estateasstesPageLocators.CommandmentsAssets);

        // DJango Initialize Locators 
        this.username = page.locator('label[for="id_username"].required');
        this.password = page.locator('label[for="id_password"].required');
        this.clickLogin = page.locator('input[type="submit"][value="Log in"]');
        //this.searchID = page.locator('span.select2-selection__rendered#select2-durd-container', { hasText: 'inheritance' });
        //this.searchID = page.locator('//body/span/span/span[contains(@class, "select2-search--dropdown")]/input');
        this.searchID = page.locator('span[class*="select2-selection__rendered"]:has-text("inheritance")');
        this.searchEstateList = page.locator('span[class*="select2-selection__rendered"]:has-text(" estates list ")');






        //-----Deposits-----//
        // Open Deposit Inquiry
        this.openDeposit = page.locator(DepositInquiryLocators.openDeposit);
        //this.inheritanceID = page.locator('#select2-1jhx-container', { hasText: 'inheritance' });

        // Nafith Number
        this.nafithNum = page.locator(DepositInquiryLocators.nafithNum);

        // Change State as Completed
        this.depositState = page.locator(DepositInquiryLocators.depositState);

        // Calendar Date
        this.calendarDate = page.locator(DepositInquiryLocators.calendarDate);
        // Calendar Time
        this.calendarTime = page.locator(DepositInquiryLocators.calendarTime);
        // Today Date
        this.todayDate = page.locator(DepositInquiryLocators.todayDate);
        // Today Time
        this.todayTime = page.locator(DepositInquiryLocators.todayTime);

        // Save Inquiry Data
        this.saveInquiryData = page.locator(DepositInquiryLocators.saveInquiryData);

        //------Banks------//
        this.openBank = page.locator(BankInquiryLocators.openBank);
        //this.inheritanceID = page.locator('#select2-1jhx-container', { hasText: 'inheritance' });

        // Nafith Number
        this.nafithNumBank = page.locator(BankInquiryLocators.nafithNumBank);

        // Message UID
        this.msgUID = page.locator(BankInquiryLocators.msgUID);

        // Change State as Completed
        this.BankState = page.locator(BankInquiryLocators.BankState);

        // Save Inquiry Data
        this.saveInquiryDataBank = page.locator(BankInquiryLocators.saveInquiryDataBank);

        //------Investmnets------//
        this.openInvestmnent = page.locator(InvestmentInquiryquiryLocators.openInvestmnent);

        // Nafith Number
        this.nafithNumInvestment = page.locator(InvestmentInquiryquiryLocators.nafithNumInvestment);

        // Message UID
        this.msgUIDInvestment = page.locator(InvestmentInquiryquiryLocators.msgUIDInvestment);

        // Change State as Completed
        this.InvestmentState = page.locator(InvestmentInquiryquiryLocators.InvestmentState);

        // Save Inquiry Data
        this.saveInquiryDataInvestment = page.locator(InvestmentInquiryquiryLocators.saveInquiryDataInvestment);


        // ------ Commandments -------//
        this.openCommandments = page.locator(CommandmentsInquiryLocators.openCommandments);
        this.nafithNumCommandments = page.locator(CommandmentsInquiryLocators.nafithNumCommandments);
        this.msgUIDommandments = page.locator(CommandmentsInquiryLocators.msgUIDommandments);
        // Change State as Completed
        this.commandmentsState = page.locator(CommandmentsInquiryLocators.commandmentsState);

        // Save Inquiry Data
        this.saveInquiryCommandments = page.locator(CommandmentsInquiryLocators.saveInquiryCommandments);

        // ------ Commercial Records -------//
        this.openCommercialRecords = page.locator(CommercialRecordInquiryLocators.openCommercialRecords);
        this.nafithNumCommericalRecords = page.locator(CommercialRecordInquiryLocators.nafithNumCommericalRecords);
        this.msgUIDCommercialrecords = page.locator(CommercialRecordInquiryLocators.msgUIDCommercialrecords);
        // Change State as Completed
        this.commercialRecordsState = page.locator(CommercialRecordInquiryLocators.commercialRecordsState);
        // Save Inquiry Data
        this.saveInquiryCommercialRecord = page.locator(CommercialRecordInquiryLocators.saveInquiryCommercialRecord);

        // Estate Inventory Tab Shift
        this.estateInventoryText = page.locator('div.text-lg.font-bold.text-new-neutral-shades-secondary-dark:text("حصر التركة")');
        // All Inquiries Completed Status 
        this.allInquiryStatus = page.locator('div.bg-new-positive-dark-green div.flex p:text("مكتمل")');

        // ---- Deceased Info Download ------// 
        this.deceasedInfoDownloadButton = page.locator('span.ml-2:text("تحميل وثيقة حصر التركة الكاملة');

        // Re-Inquie Button 
        this.reinquiryButton = page.locator('span.ml-2:text("إعادة الاستعلام")');

        // ------ // View Cash Asset Functionality -------//
        this.cashAsset = page.locator('h1.text-lg.font-bold.text-new-neutral-shades-primary.pb-1:text("الاموال النقدية")');
        this.cashAssetStatus = page.locator('p.bg-new-positive-surface.text-new-positive-success:text("تم التنفيذ")');
        this.viewCashAssetButton = page.locator('span.font-bold.inline-block.mr-[6px]:text("عرض الأصول")');

        //----- View Cash Assets Details ------//
        this.cashAssetheader = page.locator('div.text-black.text-[22px].font-bold:text("أصول الاموال النقدية")');
        this.cashinbankaccounts = page.locator('h3.text-new-primary-70.font-bold.pr-5.text-xl:text("الأموال النقدية في الحسابات البنكية")');
        this.cashininvestmentaccount = page.locator('h3.text-new-primary-70.font-bold.pr-5.text-xl:text("الأموال النقدية في الحسابات البنكية")');
        this.backEstateInventory = page.locator('rect[fill="#F0F0F0"][width="34"][height="35"][rx="10"][y="0.896973"]');

        // Initiate Estate Divsion
        this.estateDivisionText = page.locator('div[class*="active-title"]', { hasText: "قسمة التركة" });


        // Start Divison Button 
        this.startDivisionButton = page.locator('span.font-bold.inline-block.mr-\\[6px\\]:text("بدء القسمة")').nth(0);
        this.showDivisionButton = page.locator('span.font-bold.inline-block.mr-\\[6px\\]:has-text("عرض القسمة")').nth(0);

        // Division Title Text 
        this.divisionTitle = page.locator('p.text-new-info-informative.font-bold.text-base.w-full:text("ملاحظة")');
        this.divisionTitle1 = page.locator('li.text-dialog-blue.text-sm.pb-1:text("البيانات الظاهرة للقسمة تعتبر النصيب النظامي لكل وارث ولا يمكن التعديل عليها.")');
        this.divisionTitle2 = page.locator('li.text-dialog-blue.text-sm.pb-1:text("في حال عدم توفر حساب بنكي للوارث يجب عليه إنشاء حساب بنكي وتزويد المنصة ببياناته خلال مدة لا تزيد على 14 يومًا عبر شاشة تحديد الحساب البنكي ، وفي حال تعذر ذلك سيتم تحويل نصيب الوارث من الأموال النقدية الى الهيئة العامة للولاية على أموال القاصرين ومن في حكمهم.")');

        // Cash Asset Titles Text 
        this.cashAssetTextTitle = page.locator('h3.text-new-primary-70.font-bold.pr-5.text-xl:text("الأموال النقدية في الحسابات البنكية")');
        this.investmentAssetTextTitle = page.locator('h3.text-new-primary-70.font-bold.pr-5.text-xl:text("الأموال النقدية في الحسابات الاستثمارية")');
        this.depositAssetTextTitle = page.locator('text=الأموال النقدية في الودائع');
        this.fundAssetTextTitle = page.locator('text=الصناديق');

        // Cash summary 
        this.cashSummryTitle = page.locator('h1.text-new-primary-80.font-bold.text-lg.px-\\[30px\\].border-b.pb-\\[18px\\]:text("ملخص الأموال النقدية الخاصة بك")');
        this.cashSummaryHeader = page.locator('tr:has-text("الاسم"):has-text("اجمالي الرصيد المتاح القابل للتقسيم"):has-text("العملة")');

        // Approve Division
        this.approveDivisionButton = page.locator('span.p-button-label[data-pc-section="label"]:has-text("موافق")').nth(0);
        this.enterOTP = page.locator('input.p-inputtext.p-component.p-inputotp-input[data-pc-name="input"][data-pc-section="root"]');
        this.clickVerifyOTP = page.locator('span.p-button-label[data-pc-section="label"]:has-text("تحقق")');
        this.viewBankInfo = page.locator('span.p-button-label[data-pc-section="label"]:has-text("عرض معلومات الحساب البنكي")');
        this.divisionCheckBox = page.locator('input.p-checkbox-input[data-pc-section="input"]');
        this.backToDivision = page.locator('svg.cursor-pointer');

        // Logout Functionality 
        this.logOut = page.locator('div.font-bold.text-new-primary-80.cursor-pointer:text("خروج")');

        // Search Heir
        this.searchHeir = page.locator('span.select2-selection__rendered[title*="heir"]');

        this.heirSRN = page.locator('//input[@id="id_srn"]');

        // Message UID
        this.heirmsgID = page.locator('input[name="msg_uid"]');

        // Change State as Completed 
        this.heirStatus = page.locator('span#select2-id_status-container');

        // Save Inquiry Data
        this.heirsavedInquiry = page.locator('input[type="submit"][value="Save"]');

        //Eservice Estaetlist
        this.EstatePhonenumber = page.locator('#userMobileNumber');
        this.Dropdown = page.locator('[aria-label="الصفة"]');
        this.himself = page.locator('li[aria-label="أصالة عن نفسه"]');
        this.Deceasedname = page.locator('span[title="اسم المورث"]');
        this.Deceasedlist = page.locator('[aria-controls="deceasedList_list"]');
        this.DeceasedName = page.locator('li[aria-label="مبارك محمد حسن الشهراني"]');
        this.Trigger = page.locator ('span', { hasText: 'إنشاء طلب حصر تركة' });
        this.ShowDetails = page.locator('span.p-button-label', { hasText: 'عرض التٝاصيل' });

        //Eservice Estaetlist
        this.EstatePhonenumber = page.locator('#userMobileNumber');
        this.Dropdown = page.locator('[aria-label="الصفة"]');
        this.himself = page.locator('li[aria-label="أصالة عن نفسه"]');
        this.Deceasedname = page.locator('span[title="اسم المورث"]');
        this.Deceasedlist = page.locator('[aria-controls="deceasedList_list"]');
        this.DeceasedName = page.locator('li[aria-label="مبارك محمد حسن الشهراني"]');
        this.Trigger = page.locator ('span', { hasText: 'إنشاء طلب حصر تركة' });
        this.ShowDetails = page.locator('span.p-button-label', { hasText: 'عرض التٝاصيل' });

    }

    async open() {
        // Clear cookies and storage to reset the cache
        // await this.page.context().clearCookies();
        // await this.page.context().clearPermissions();

        // Navigate to the homepage
        await this.page.goto("https://merathdcstg.moj.gov.sa/");
    }

    // Function to verify dashboard text sections
    async verifyDashboardTexts() {
        // Verify Electronic Service Section Text
        const electronicServiceSectionLocator = this.page.locator(genericText.electronicServiceSection.locator);
        await expect(electronicServiceSectionLocator).toHaveText(genericText.electronicServiceSection.text);

        // Verify Heirs Collection Request Text
        const heirsCollectionRequestLocator = this.page.locator(genericText.heirsCollectionRequest.locator).first();
        await expect(heirsCollectionRequestLocator).toHaveText(genericText.heirsCollectionRequest.text);

        // Verify Inheritance Collection Request Text
        const inheritanceCollectionRequestLocator = this.page.locator(genericText.inheritanceCollectionRequest.locator).nth(1);
        await expect(inheritanceCollectionRequestLocator).toHaveText(genericText.inheritanceCollectionRequest.text);
    }

    async electronicService() {
        await this.page.waitForTimeout(5000);
        // Wait until the electronic services tab is visible and clickable
        await this.page.locator(this.electronicServicesTab).waitFor();
        await this.page.locator(this.electronicServicesTab).click();

        // Wait for the electronic service request label to be present and verify the text
        const electronicServiceRequestLabelLocator = this.page.locator(genericText.electronicServiceRequestLabel.locator).nth(1);
        await electronicServiceRequestLabelLocator.waitFor();
        await expect(electronicServiceRequestLabelLocator).toHaveText(genericText.electronicServiceRequestLabel.text);

        // Wait for the state inventory service button to be clickable and verify its text, then click it
        const serviceDetailsButton = this.page.locator(genericText.serviceDetailsButton.locator).nth(1);
        await serviceDetailsButton.waitFor();
        await expect(serviceDetailsButton).toHaveText(genericText.serviceDetailsButton.text);
        await serviceDetailsButton.click();
    }

    async verifyElectronicServiceDetails() {

        // Verify the Inheritance Title Text after clicking the service button
        const inheritanceTitleLocator = this.page.locator(genericText.inheritanceTitle.locator);
        await inheritanceTitleLocator.waitFor();
        await expect(inheritanceTitleLocator).toHaveText(genericText.inheritanceTitle.text);

        // Verify Service Description Title Text
        const serviceDescriptionTitleLocator = this.page.locator(genericText.serviceDescriptionTitle.locator).first();
        await serviceDescriptionTitleLocator.waitFor();
        await expect(serviceDescriptionTitleLocator).toHaveText(genericText.serviceDescriptionTitle.text);

        // Verify Service Description Text
        const serviceDescriptionTextLocator = this.page.locator(genericText.serviceDescriptionText.locator).nth(0);
        await serviceDescriptionTextLocator.waitFor();
        await expect(serviceDescriptionTextLocator).toHaveText(genericText.serviceDescriptionText.text);

        // Verify Service Requirements Title Text
        const serviceRequirementsTitleLocator = this.page.locator(genericText.serviceRequirementsTitle.locator).nth(1);
        await serviceRequirementsTitleLocator.waitFor();
        await expect(serviceRequirementsTitleLocator).toHaveText(genericText.serviceRequirementsTitle.text);

        // Verify Service Requirement 1 Text
        const serviceRequirement1Locator = this.page.locator(genericText.serviceRequirement1.locator).first();
        await serviceRequirement1Locator.waitFor();
        await expect(serviceRequirement1Locator).toHaveText(genericText.serviceRequirement1.text);

        // Verify Service Requirement 2 Text
        const serviceRequirement2Locator = this.page.locator(genericText.serviceRequirement2.locator).nth(1);
        await serviceRequirement2Locator.waitFor();
        await expect(serviceRequirement2Locator).toHaveText(genericText.serviceRequirement2.text);

        //Click on Start Service Button
        const startServiceButtonLocator = this.page.locator(this.startServiceButton);
        await startServiceButtonLocator.waitFor();
        await startServiceButtonLocator.click();

        // // Open the dropdown
        // await this.page.locator(this.dropdownTrigger).click();
        // // Open the dropdown
        // await this.page.locator(this.dropdownTrigger).click();

        // // Wait for the dropdown items to appear and select the first item
        // const firstItemLocator = this.page.locator(this.dropdownItem).last();
        // await firstItemLocator.waitFor();
        // await firstItemLocator.click();

        // // Wait for the dropdown items to appear and select the first item
        // const firstItemLocator = this.page.locator(this.dropdownItem).last();
        // await firstItemLocator.waitFor();
        // await firstItemLocator.click();

    }
    async PhoneNumber(page: Page): Promise<void> {
        if (!page) {
            throw new Error('Page object is not defined.');
        }

        await expect(this.EstatePhonenumber).toBeVisible();
        await this.EstatePhonenumber.click(); // Click on the phone number field to focus it
        await this.page.waitForTimeout(1000); // Wait for the field to be ready
        await this.EstatePhonenumber.fill('0555555555'); // Fill the phone number field with a valid number
    }

    async DropDown(page: Page): Promise<void> {


        await this.page.waitForTimeout(1000); // Wait for the page to load
        await this.Dropdown.click();
        await this.page.waitForTimeout(1000); // Wait for the dropdown to be ready
        await this.himself.click(); // Click on the "Himself" option in the dropdown
        await this.page.waitForTimeout(1000); // Wait for the selection to be applied
        await this.Deceasedname.click(); // Click on the deceased name field to focus it
        await this.page.waitForTimeout(1000); // Wait for the field to be ready

        await this.Deceasedlist.click(); // Click on the deceased list to select the name
        await this.page.waitForTimeout(1000); // Wait for the selection to be applied
       
        await this.DeceasedName.click(); // Click on the deceased name in the dropdown list
     
        await this.Trigger.click(); // Click on the "Create Inheritance Request" button
        // ----- Input OTP Implementation -----//
        // Selector for all 6 input fields
        const pinInputs = page.locator('input.p-inputtext.p-component.p-inputotp-input[data-pc-name="input"][data-pc-section="root"]');

        // Ensure there are 6 input fields PIN
        const inputCount = await pinInputs.count();
        if (inputCount !== 6) {
            console.log(`Expected 6 input fields, but found ${inputCount}`);
            throw new Error('Invalid number of input fields for PIN');
        }

        // The 6-digit PIN to input
        const pin = '123456';

        // Iterate through each digit and input it into the respective field
        for (let i = 0; i < 6; i++) {
            await pinInputs.nth(i).fill(pin[i]); // Fill each input field with the corresponding digit
        }

        console.log('Successfully entered the 6-digit PIN');

        // Click Verify OTP
        await expect(this.clickVerifyOTP).toBeVisible();
        await this.clickVerifyOTP.click();

        await this.page.waitForTimeout(2000); // Wait for the OTP verification to complete
        await expect(this.ShowDetails).toBeVisible(); // Ensure the view details button is visible
        await this.ShowDetails.click(); // Click the view details button to proceed
        await this.page.waitForTimeout(2000); // Wait for the details page to load


    }

  

    async deceasedInformation(page: Page): Promise<void> {

        if (!page) {
            throw new Error('Page object is not defined.');
        }

        await expect(this.page.locator(heirsDeceasedLocators.nameOfDeceasedPerson)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.namedOfDeceasedPersonText).nth(0)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.nationality)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.nationalityText).nth(1)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.identityType)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.identityTypeText).nth(2)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.idNumber)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.idNumberText)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.gender)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.genderText)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.dateOfDeath)).toBeVisible();
        // await expect(this.dateOfDeathText).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.dateOfBirth)).toBeVisible();
        // await expect(this.dateOfBirthText).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.inheritanceCertificateNo)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.inheritanceCertificateNoText)).toBeVisible();
        await expect(this.page.locator(heirsDeceasedLocators.heirsListText)).toBeVisible();


        // Extract deceased data
        const deceasedName = await this.page.locator(heirsDeceasedLocators.saveDeceasedName).textContent();
        const idNumber = await this.page.locator(heirsDeceasedLocators.saveDeceasedIdNumber).textContent();
        const heirrelation = await this.page.locator(heirsDeceasedLocators.saverelation).allTextContents();


        if (!deceasedName || !idNumber || !heirrelation) {
            throw new Error('Failed to extract deceased name or ID.');
        }

        // Trim data
        const trimmedName = deceasedName.trim();
        const trimmedIdNumber = idNumber.trim();
        const trimmedRelation = heirrelation.map(rel => rel.trim());

        console.log(`Deceased Name: ${trimmedName}`);
        console.log(`ID Number: ${trimmedIdNumber}`);
        console.log(`Relation: ${trimmedRelation}`);

        // Initialize the JSON object to store data
        const deceasedData = {
            deceased: {
                name: trimmedName,
                id: trimmedIdNumber,
                relation: trimmedRelation,
            },
            heirs: [] as Heir[], // Explicitly define the type for heirs
        };

        // Locate heir containers
        await page.waitForTimeout(1500);
        const heirContainers = page.locator('div.border.border-solid.py-5');
        const heirCount = await heirContainers.count();
        await page.waitForTimeout(1500);

        console.log(`Number of heirs found: ${heirCount}`);

        // Iterate through each heir and extract their details
        for (let i = 0; i < heirCount; i++) {
            const heirContainer = heirContainers.nth(i);

            const heirName = await heirContainer.locator('h1.text-black.font-bold').textContent();
            const heirId = await heirContainer.locator('p:text("رقم الهوية") + div p.font-bold.text-sm.text-new-neutral-shades-primary').textContent();
            const heirRelation = await heirContainer.locator('p:text("صلة القرابة") + div p.font-bold.text-sm.text-new-neutral-shades-primary').textContent();

            if (heirName && heirId && heirRelation) {
                const trimmedHeirName = heirName.trim();
                const trimmedHeirId = heirId.trim();
                const trimmedRelation = heirRelation

                console.log(`Heir ${i + 1} Name: ${trimmedHeirName}`);
                console.log(`Heir ${i + 1} ID: ${trimmedHeirId}`);
                console.log(`Heir ${i + 1} Relation: ${trimmedRelation}`);

                // Add the heir details to the array
                deceasedData.heirs.push({ name: trimmedHeirName, id: trimmedHeirId, relation: trimmedRelation });
            } else {
                console.log(`Failed to retrieve details for heir ${i + 1}.`);
            }
        }

        // Write the data to DeceasedAndHeirs.json
        const filePath1 = './DeceasedAndHeirs.json';
        fs.writeFileSync(filePath1, JSON.stringify(deceasedData, null, 2), 'utf-8');

        // Also write the data to data.json
        const filePath2 = './data.json';
        fs.writeFileSync(filePath2, JSON.stringify(deceasedData, null, 2), 'utf-8');

        console.log(`✅ All data saved to ${filePath1} and ${filePath2}`);





        // Download Heirs Inventory Document
        await expect(this.page.locator(heirsDeceasedLocators.heirsInventoryDocument)).toBeVisible();
        await this.page.locator(heirsDeceasedLocators.heirsInventoryDocument).click();
        await this.page.waitForTimeout(3000);

        // if (await this.viewHeirs.isVisible()) {
        //     await this.viewHeirs.click();
        //     await this.page.waitForTimeout(3000);
        // } else {
        //     console.log("Heir element not visible, skipping this step.");
        // } 
    }


    async startestateInventory() {
        const submitRequestButton = this.page.locator(requestDetailsLocators.submitRequest);
        await expect(submitRequestButton).toBeVisible();
        await submitRequestButton.click();
        await this.page.waitForTimeout(5000);
    }

    async copyIDNumber() {
        // Declare uniqueId variable outside of the if block
        let uniqueId: string | undefined;

        const copyIDPopup = this.page.locator(requestDetailsLocators.copyID);
        await expect(copyIDPopup).toBeVisible();

        // Extract the text content of the popup
        const popupText = await copyIDPopup.textContent();

        const idMatch = popupText?.match(/طلب حصر التركة رقم \((\d+)\)/);
        if (idMatch && idMatch[1]) {
            uniqueId = idMatch[1]; // Extracted ID
            credentials.RequestNumber.reqno = uniqueId; // Store the ID in reqno
            update("RequestNumber", { reqno: uniqueId });
            console.log(`Extracted ID: ${credentials.RequestNumber.reqno}`);
        }

        // Wait for the 'viewRequest' button to be visible and click it
        const viewRequestButton = this.page.locator(requestDetailsLocators.viewRequest);
        await expect(viewRequestButton).toBeVisible();
        await viewRequestButton.click();

        // Wait for 5 seconds (you can adjust this if needed)
        await this.page.waitForTimeout(5000);

        // Wait for the 'searchRequest' input field to be visible
        const searchRequestInput = this.page.locator(requestDetailsLocators.searchRequest);
        await expect(searchRequestInput).toBeVisible();

        // Retrieve the request number from credentials.ts or data.json
        const storedRequestNumber = credentials.RequestNumber.reqno || Read()?.RequestNumber?.reqno;

        if (storedRequestNumber) {
            // Fill the extracted or stored ID into the 'searchRequest' input field
            await searchRequestInput.fill(storedRequestNumber);
        }
        await this.page.waitForTimeout(5000);

        // View Details Estate Inventory
        const viewDetailsButton = this.page.locator(requestDetailsLocators.viewDetailsButton).nth(0);
        await expect(viewDetailsButton).toBeVisible();
        await viewDetailsButton.click();
        await this.page.waitForTimeout(5000);

        // Check Visibilty Estate Assets Text 
        await expect(this.EstateAssets).toBeVisible();
        await expect(this.CashAssets).toBeVisible();
        await expect(this.InvestmnentAssets).toBeVisible();
        await expect(this.RealEstateAssets).toBeVisible();
        await expect(this.DeclarationsAssets).toBeVisible();
        await expect(this.BondsAssets).toBeVisible();
        await expect(this.CommercialRecordsAssets).toBeVisible();
        await expect(this.DocumnetDebtsAssets).toBeVisible();
        await expect(this.CommandmentsAssets).toBeVisible();

        // View Info Text
        await expect(this.page.locator(requestDetailsLocators.infoText)).toBeVisible();
        await this.page.waitForTimeout(5000);

    }

    async EstateInventoryAssets() {
        await expect(this.OrderDataHeader).toBeVisible();
    }

    async ExtractInheritance(page: Page): Promise<void> {
        const url = page.url();
        const regex = /\/order\/([a-f0-9\-]+)/; // Regex to match the inheritance ID pattern
        const match = url.match(regex);

        if (match && match[1]) {
            const inheritanceId = match[1]; // Extracted inheritance ID

            // Store the extracted ID in the credentials object
            credentials.InheritanceDetails.inheritanceId = inheritanceId;

            // Stored in Data Json
            update("InheritanceDetails", { inheritanceId });

            // Optionally copy the ID to the clipboard
            await page.evaluate((id) => {
                navigator.clipboard.writeText(id)
                    .then(() => console.log(`Inheritance ID copied to clipboard: ${id}`))
                    .catch(err => console.error('Failed to copy to clipboard:', err));
            }, inheritanceId);

            console.log(`Inheritance ID: ${inheritanceId} has been stored in credentials and copied to clipboard.`);
        } else {
            console.error('Inheritance ID not found in the URL.');
        }
    }

    async openDjango(page: Page): Promise<void> {
        // await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/login/?next=/admin/");
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/login/?next=/admin/", { timeout: 120000 });  // Increase timeout to 120 seconds

    }


    async djangoLogin(page: Page): Promise<void> {

        // Viewport is automatically maximized via global configuration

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

    // Django: Open Estate List Page
    async openEstateList(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/estates_list/estateslist/");
    }

    async searchAndExtractEstateListID(page: Page): Promise<void> {
        // Retrieve inheritance ID from credentials
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;
        
        // Build the URL to search by inheritance ID
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/estates_list/estateslist/?inheritance__id__exact=${inheritanceId}`;
        
        // Navigate to the URL and wait for the network to idle
        await page.goto(url);
        await page.waitForLoadState('networkidle');
        
        // Locate the estate list ID from the table
        const estateListIdLocator = page.locator('td.field-id');
        const estateListId = await estateListIdLocator.textContent();
        
        // Check if estate list ID is found
        if (!estateListId) {
            throw new Error('Failed to retrieve the estate list ID from the page.');
        }
    
        // Trim and log the estate list ID
        const trimmedEstateListId = estateListId.trim();
        console.log(`Estate List ID: ${trimmedEstateListId}`);
    
        // Store the estate list ID in the credentials file
        credentials.EstateListIDs = { estateListId: trimmedEstateListId };
        update("EstateListIDs", { estateListId: trimmedEstateListId });
    
        console.log('Estate List ID stored in credentials file.');
    
        // Optionally copy the estate list ID to clipboard
        await page.evaluate((id) => navigator.clipboard.writeText(id), trimmedEstateListId);
        console.log('Estate List ID copied to clipboard.');
    }
    

    // Get Estate List ID
    // async searchInheritance(page: Page): Promise<void> {
        
    //     const inheritanceId = credentials.InheritanceDetails.inheritanceId;
    //     const url = `https://merathdcstgadmin.moj.gov.sa/admin/estates_list/estateslist/?inheritance__id__exact=${inheritanceId}`;
    //     await page.goto(url);
    //     await page.waitForLoadState('networkidle');

    // }

    // // Cope the estated list ID
    // async extractEstateListID(page: Page): Promise<void> {
    //     // Locate the unique ID in the table
    //     const estateListIdLocator = page.locator('td.field-id');
    //     const estateListId = await estateListIdLocator.textContent();
    //     if (!estateListId) {
    //         throw new Error('Failed to retrieve the unique ID from the page.');
    //     }

    //     // Trim and log the unique ID
    //     const trimmedEstateListId = estateListId.trim();
    //     console.log(`Estate List ID: ${trimmedEstateListId}`);

    //     // Store the unique ID in the credentials file
    //     credentials.EstateListIDs = { estateListId: trimmedEstateListId };
    //     // Stored in Data JSON
    //     update("EstateListIDs", { estateListId: trimmedEstateListId });

    //     console.log('Estate List stored  in credentials file.');

    //     // Optionally copy the unique ID to clipboard (if necessary in your workflow)
    //     await page.evaluate((id) => navigator.clipboard.writeText(id), trimmedEstateListId);
    //     console.log('Estate List  ID copied to clipboard.');
    // }

    // DJango : Open Estate Division ID
    async extractEstateDisvionID(page: Page): Promise<void> {
        const estateId = credentials.EstateListIDs?.estateListId || Read()?.EstateListIDs?.estateListId;
        if (!estateId) {
            throw new Error('Unique ID is not available in credentials or JSON.');
        }

        // Navigate to the Inquiry page
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/estates_list/estatedivision/");
        console.log('Navigated to the Inquiry page.');

        // Wait for the Dropdown to open
        await this.searchEstateList.click();
        console.log('Dropdown clicked.');

        const searchInput = page.locator('input.select2-search__field');
        await searchInput.waitFor({ state: 'visible' });
        console.log('Search input field is now visible.');

        // Fill in the unique ID
        await searchInput.fill(estateId);
        console.log(`Entered unique ID: ${estateId} in the search input.`);

        // Press Enter to search
        await searchInput.press('Enter');
        console.log('Search triggered with the unique ID.');

        // Wait for the results to load
        await page.waitForTimeout(3000);
        console.log('Search results loaded.');

        // Locate the unique ID in the table
        const estateDivisionIDLocator = page.locator('th.field-division_id a').nth(0);
        const estateDivisionId = await estateDivisionIDLocator.textContent();
        if (!estateDivisionId) {
            throw new Error('Failed to retrieve the unique ID from the page.');
        }

        // Trim and log the unique ID
        const trimmedestateDivisionId = estateDivisionId.trim();
        console.log(`Estate Division ID: ${trimmedestateDivisionId}`);

        // Store the unique ID in the credentials file
        credentials.estateDivisiin = { estateDivisionID: trimmedestateDivisionId };
        // Stored in Data JSON
        update("estateDivisiin", { estateDivisionID: trimmedestateDivisionId });

        console.log('Estate Division ID stored in credentials file.');

        // Optionally copy the unique ID to clipboard (if necessary in your workflow)
        await page.evaluate((id) => navigator.clipboard.writeText(id), trimmedestateDivisionId);
        console.log('Estate Division ID copied to clipboard.');
    }

    // Django: Open Estate List Page
    async openHeirList(page: Page): Promise<void> {
        await page.goto("https://merathdcstgadmin.moj.gov.sa/admin/heirs_list/heirslist/");
    }

    // Cope the estated list ID
    async extractHeirListID(page: Page): Promise<void> {
        // Locate the unique ID in the table
        const heirlistLocator = page.locator('td.field-id');
        const heirID = await heirlistLocator.textContent();
        if (!heirID) {
            throw new Error('Failed to retrieve the unique ID from the page.');
        }

        // Trim and log the unique ID
        const trimmeHeirId = heirID.trim();
        console.log(`Retrieved unique ID: ${trimmeHeirId}`);

        // Store the unique ID in the credentials file
        credentials.HeirList = { heirID: trimmeHeirId };
        // Store the Heir List ID in Data JSON
        update("HeirList", { heirID: trimmeHeirId });
        console.log('Unique ID stored in credentials file.');

        // Optionally copy the unique ID to clipboard (if necessary in your workflow)
        await page.evaluate((id) => navigator.clipboard.writeText(id), trimmeHeirId);
        console.log('Unique ID copied to clipboard.');
    }

    // Open Estate List Version ID

    // Open Inquiries Page
    async openInquiry(page: Page): Promise<void> {
        const uniqueId = credentials.EstateListIDs?.estateListId || Read()?.EstateListIDs?.estateListId;
        
        if (!uniqueId) {
            throw new Error('Unique ID is not available in credentials or JSON.');
        }
    
        // Build the URL with the correct query parameter (estates_list_id)
        const url = `https://merathdcstgadmin.moj.gov.sa/admin/estates_list/inquiry/?estates_list_id=${uniqueId}`;
        
        // Navigate to the Inquiry page with the unique estate list ID as a query parameter
        await page.goto(url);
        console.log(`Navigated to the Inquiry page with estates_list_id: ${uniqueId}`);
    
        // Wait for the page to load
        await page.waitForLoadState('networkidle');
        console.log('Inquiry page loaded with results based on the estates_list_id.');
    
        // Optionally wait for 10 seconds to ensure all data is rendered (adjust this as needed)
        await page.waitForTimeout(10000);
    }
    

    /// ----- Deposits -----///
    async openDepositInquiry(): Promise<void> {
        // Ensure the "openDeposit" button is visible and click it
        await expect(this.openDeposit).toBeVisible();
        await this.openDeposit.click();
        console.log('Clicked on the openDeposit button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNum).toBeVisible();
        await this.nafithNum.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Fill the Nafith number input field with the generated value
        await this.nafithNum.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Change State to Completed
        await expect(this.depositState).toBeVisible();
        await this.depositState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Select Today's Date and Time for Completed At
        await expect(this.calendarDate).toBeVisible();
        await this.calendarDate.click();
        await expect(this.todayDate).toBeVisible();
        await this.todayDate.click();
        await expect(this.calendarTime).toBeVisible();
        await this.calendarTime.click();
        await expect(this.todayTime).toBeVisible();
        await this.todayTime.click();
        console.log('Selected today\'s date and time for the deposit inquiry.');

        // Save the Deposit Data
        await expect(this.saveInquiryData).toBeVisible();
        await this.saveInquiryData.click();
        await this.page.waitForTimeout(3000);

    }

    /// ----- Bank -----///
    async openBankInquiry(): Promise<void> {
        // Ensure the "openBank" button is visible and click it
        await expect(this.openBank).toBeVisible();
        await this.openBank.click();
        console.log('Clicked on the openBank button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNumBank).toBeVisible();
        await this.nafithNumBank.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Store the Nafith number in credentials
        credentials.NafithDetails = { nafithNumBank: randomNafithNumber };
        // Store the Nafith number in Data JSON
        update("NafithDetails", { nafithNumBank: randomNafithNumber });
        console.log(`Stored Nafith number in credentials: ${randomNafithNumber}`);

        // Fill the Nafith number input field with the generated value
        await this.nafithNumBank.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Copy the Message UID
        await expect(this.msgUID).toBeVisible();
        console.log('Msg UID input field is visible.');

        // Retrieve the value of the msgUID input field
        const msgUidValue = await this.msgUID.inputValue();
        console.log(`Retrieved Msg UID value: ${msgUidValue}`);

        // Store the value in the credentials as Bank message uid
        credentials.BankMessageDetails = { msgUID: msgUidValue };
        // Store the Bank Message UID in Data JSON
        update("BankMessageDetails", { msgUID: msgUidValue });
        console.log('Msg UID value stored in credentials as Bank message uid.');


        // Change State to Completed
        await expect(this.BankState).toBeVisible();
        await this.BankState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Save the Bank Data
        await expect(this.saveInquiryDataBank).toBeVisible();
        await this.saveInquiryDataBank.click();
        console.log('Clicked on the save button for bank inquiry.');
        await this.page.waitForTimeout(3000);
    }

    /// ----- Investments -----///
    async openInvestmentInquiry(): Promise<void> {
        // Ensure the "Investmenet" button is visible and click it
        await expect(this.openInvestmnent).toBeVisible();
        await this.openInvestmnent.click();
        console.log('Clicked on the Investmenet button.');

        // Ensure the Nafith number input field is visible
        await expect(this.nafithNumInvestment).toBeVisible();
        await this.nafithNumInvestment.click();
        console.log('Clicked on the Nafith number input field.');

        // Generate a random 15-character alphanumeric string
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const randomNafithNumber = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        // Store the Nafith number in credentials
        credentials.NafithDetailsInvestmenet = { nafithNumInvestment: randomNafithNumber };
        // Store the Nafith number in Data JSON
        update("NafithDetailsInvestmenet", { nafithNumInvestment: randomNafithNumber });
        console.log(`Stored Nafith number in credentials: ${randomNafithNumber}`);

        // Fill the Nafith number input field with the generated value
        await this.nafithNumInvestment.fill(randomNafithNumber);
        console.log(`Filled the Nafith number input with: ${randomNafithNumber}`);

        // Copy the Message UID
        await expect(this.msgUIDInvestment).toBeVisible();
        console.log('Msg UID input field is visible.');

        // Retrieve the value of the msgUID input field
        const msgUidValue = await this.msgUIDInvestment.inputValue();
        console.log(`Retrieved Msg UID value: ${msgUidValue}`);

        // Store the value in the credentials as Investment message uid
        credentials.InvestmenetMessageDetails = { msgUIDInvestment: msgUidValue };
        // Store the Bank Message UID in Data JSON
        update("InvestmenetMessageDetails", { msgUIDInvestment: msgUidValue });
        console.log('Msg UID value stored in credentials as Bank message uid.');


        // Change State to Completed
        await expect(this.InvestmentState).toBeVisible();
        await this.InvestmentState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Save the Investment Data
        await expect(this.saveInquiryDataInvestment).toBeVisible();
        await this.saveInquiryDataInvestment.click();
        console.log('Clicked on the save button for bank inquiry.');
        await this.page.waitForTimeout(3000);
    }

    //--------- Commandments -------//
    async openCommandmentsInquiry(): Promise<void> {
        // Ensure the "Commandments" button is visible and click it
        await expect(this.openCommandments).toBeVisible();
        await this.openCommandments.click();
        console.log('Clicked on the Commandments button.');

        // Change State to Completed
        await expect(this.commandmentsState).toBeVisible();
        await this.commandmentsState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Save the Investment Data
        await expect(this.saveInquiryCommandments).toBeVisible();
        await this.saveInquiryCommandments.click();
        console.log('Clicked on the save button for bank inquiry.');
        await this.page.waitForTimeout(3000);
    }

    // Commercial Records
    async openCommercialInquiry(): Promise<void> {
        // Ensure the "Commandments" button is visible and click it
        await expect(this.openCommercialRecords).toBeVisible();
        await this.openCommercialRecords.click();
        console.log('Clicked on the Commercial Records button.');

        // Change State to Completed
        await expect(this.commercialRecordsState).toBeVisible();
        await this.commercialRecordsState.click();
        console.log('Clicked on the State dropdown.');

        // Wait for the search input field to appear
        const searchInput = this.page.locator('input.select2-search__field');
        await expect(searchInput).toBeVisible();
        console.log('Search input field is visible.');

        // Enter "completed" and select it
        await searchInput.fill('completed');
        console.log('Entered "completed" in the search input.');
        await searchInput.press('Enter');
        console.log('Selected "completed" as the state.');

        // Save the Investment Data
        await expect(this.saveInquiryCommercialRecord).toBeVisible();
        await this.saveInquiryCommercialRecord.click();
        console.log('Clicked on the save button for commercial record inquiry.');
        await this.page.waitForTimeout(3000);
    }


    // Bank Account Call Back 
    async BankAccountCallBack(): Promise<void> {
        // Create an API context using Playwright's request module
        const apiContext = await request.newContext();

        // Deceased Person Bank Account - generate mock data
        const accBankNumFirst = AccNum();  // Ensure AccNum() is defined elsewhere in your code
        const ibanBankNumFirst = IBAN(accBankNumFirst);  // Ensure IBAN() is defined elsewhere in your code
        const accBankNumSecond = AccNum(); // Ensure AccNum() is defined elsewhere in your code
        const ibanBankNumSecond = IBAN(accBankNumSecond); // Ensure IBAN() is defined elsewhere in your code

        // Store in credentials.ts
        credentials.DeceasedBankAccount = {
            accFirst: accBankNumFirst,
            ibanFirst: ibanBankNumFirst,
            accSecond: accBankNumSecond,
            ibanSecond: ibanBankNumSecond
        };

        // Store in data.json using the update function
        update("DeceasedBankAccount", {
            accFirst: accBankNumFirst,
            ibanFirst: ibanBankNumFirst,
            accSecond: accBankNumSecond,
            ibanSecond: ibanBankNumSecond
        });

        console.log("DeceasedBankAccount data stored successfully in credentials.ts and data.json");

        // Request headers
        const headers = {
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=1124246026.6007.0000',
        };

        // Request body
        const body = {
            Envelope: {
                Header: {
                    MsgHdrRq: {
                        MsgUID: '24000226544656-S20240729091810',
                        Cnfd: '0',
                        PID: '10100',
                        CRN: credentials.BankMessageDetails.msgUID,  // Ensure credentials is defined
                        Status: 'S0000000',
                        SRN: credentials.NafithDetails.nafithNumBank, // Ensure credentials is defined
                        MsgDtTm: '2024-07-29T09:18:10',
                        ChID: 'B2B',
                    },
                },
                Body: {
                    RPGetBalsInfoCallBackRq: {
                        FIRsGetBalsInfo: [
                            {
                                AcctsList: {
                                    AccInfo: [
                                        {
                                            AccStatus: '01',
                                            PrdUsrsList: {
                                                UsrInfo: [
                                                    {
                                                        Name: deceasedInfo.name,
                                                        Id: deceasedInfo.id,
                                                        UsrType: '01',
                                                        IdType: '1',
                                                    },
                                                ],
                                            },
                                            AvailBal: '500.50980',
                                            AccNum: accBankNumFirst,
                                            TotBal: '1000.09878',
                                            JntAcc: 'n',
                                            IBAN: ibanBankNumFirst,
                                            AccType: 'حساب جاري',
                                            AccCur: '1',
                                            BalDt: '2024-07-29',
                                        },
                                    ],
                                },
                                FIRsStatus: 'S0000000',
                                FICode: '6',
                            },
                            {
                                AcctsList: {
                                    AccInfo: [
                                        {
                                            AccStatus: '01',
                                            PrdUsrsList: {
                                                UsrInfo: [
                                                    {
                                                        Name: deceasedInfo.name,
                                                        Id: deceasedInfo.id,
                                                        UsrType: '01',
                                                        IdType: '1',
                                                    },
                                                ],
                                            },
                                            AvailBal: '1000.90878',
                                            AccNum: accBankNumSecond,
                                            TotBal: '1500.09876',
                                            JntAcc: 'n',
                                            IBAN: ibanBankNumSecond,
                                            AccType: 'CA',
                                            AccCur: '1',
                                            BalDt: '2024-07-29',
                                        },
                                    ],
                                },
                                FIRsStatus: 'S0000000',
                                FICode: '1',
                            },
                        ],
                    },
                },
            },
        };

        // Make the POST request using the API request context
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/callback/bank-account', {
            headers: headers,
            data: body,
        });

        // Validate the response
        expect(response.status()).toBe(200);

        // Log the response JSON (optional)
        console.log(await response.json());
    }


    // Investment Account
    async InvestmentAccountCallBack(): Promise<void> {
        // Create an API context using Playwright's request module
        const apiContext = await request.newContext();

        // Investment Account mock data
        const accInvsNumFirst = AccNum();
        const accNumInvsSecond = AccNum();

        // Storing Investmenet Account in Crdentials
        credentials.DeceasedInvestmentAccount = {
            accFirst: accInvsNumFirst,
            accSecond: accNumInvsSecond,
        };

        // Storing Investmenet Account in Data JSON
        update("DeceasedInvestmentAccount", {
            accFirst: accInvsNumFirst,
            accSecond: accNumInvsSecond,
        });

        // Request headers
        const headers = {
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=1124246026.6007.0000',
        };

        // Request body
        const body = {
            Envelope: {
                Header: {
                    SOAPHeader: {
                        ServiceKey: 'NULL',
                        SourceName: 'CMA',
                        SourceID: '9000',
                        Parameters: [
                            {
                                Value: '8645e550-500d-4c9e-b4c1-2faffbf8378c',
                                Name: 'MsgId',
                            },
                        ],
                        AuthenticationKey: 'test',
                    },
                },
                Body: {
                    Result: {
                        ReplyDate: '2024-08-07',
                        NafithNumber: credentials.NafithDetailsInvestmenet.nafithNumInvestment,
                        ReplyStatus: '2',
                        InquiryReplies: [
                            {
                                ReplyDate: '2024-08-07',
                                HasRestrictions: 'false',
                                APNumber: '1',
                            },
                            {
                                ReplyDate: '2024-08-07',
                                HasRestrictions: 'false',
                                InvestmentAccounts: [
                                    {
                                        AccountBalance: '1000',
                                        AccountNumber: accInvsNumFirst,
                                    },
                                    {
                                        AccountBalance: '2000',
                                        AccountNumber: accNumInvsSecond,
                                    },
                                ],
                                InvestmentPortfolios: [
                                    {
                                        IsLocal: 'true',
                                        PortfolioNumber: '00502366032',
                                        SharesQuantity: '8',
                                        CompanyName: 'شركة أسمنت ام القرى',
                                        CompanyCode: '3005',
                                        MarketPrice: '15.78',
                                    },
                                ],
                                Certificates: [
                                    {
                                        IsLocal: 'true',
                                        CertificateNumber: '00772366032',
                                        SharesQuantity: '5',
                                        CompanyName: 'شركة أسمنت ام القرى',
                                        CompanyCode: '3005',
                                        MarketPrice: '16.50',
                                    },
                                ],
                                MurualFunds: [
                                    {
                                        IsLocal: 'true',
                                        MutualFundName: 'some fund name',
                                        UnitsQuantity: '10',
                                        UnitPrice: '7000',
                                        BlockedUnit: '5',
                                        HasSellingImpediments: 'true',
                                    },
                                ],
                                Derivatives: [
                                    {
                                        ContractName: 'some contract name',
                                        ContractQuantity: '10',
                                        ContractPrice: '7000',
                                        BlockedQuantity: '5',
                                    },
                                ],
                                APNumber: '56',
                            },
                        ],
                    },
                },
            },
        };

        // Make the POST request using the API request context
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/callback/cma-inquiry', {
            headers: headers,
            data: body,
        });

        // Validate the response
        expect(response.status()).toBe(200);

        // Log the response JSON (optional)
        console.log(await response.json());
    }


    // Division Initiation - Celery Task 
    async initiateEstateDivision(): Promise<void> {
        // Create an API context using Playwright's request module
        const apiContext = await request.newContext();

        // Request headers
        const headers = {
            'source-key': '9223d30d-41a9-4d15-a02b-5506441e8d03',
            'Cookie': 'MOJi=1124246026.6007.0000',
        };

        // Form data
        const formData = {
            task_name: 'project.apps.inheritance.estates_list.tasks.initiate_estate_division',
        };

        // Make the POST request using the API request context
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/tasks/', {
            headers: headers,
            form: formData,  // Use form data for the POST request
        });

        // Validate the response
        if (response.ok()) {
            console.log('Estate division task initiated successfully.');
        } else {
            console.error('Failed to initiate estate division task.', await response.text());
        }
    }

    // Auditor Approval - API call
    // Auditor Approval - API call
    async auditorApproval(): Promise<void> {
        // Create an API context using Playwright's request module
        const apiContext = await request.newContext();

        // Request headers
        const headers = {
            'source-key': 'e5eadbe6-225b-4237-8cac-cc3f8d8c5c10',
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=!VzLmXIU4RG5j7IlMIybQlNXbENDlhKQnK1cbP2PCbT3FEeRIGOMf4Cf0AR6sO+n7GTCsPKuUvxj6x+nbxjnGdLCsGXXmKpRpJiKp2jP3U4RJwPd3PjYvaovAep2jdg8RgdFlTMxrn8yMnNtupPJD0oFgoFQe0U8=',
        };

        // Resolve IDs from credentials or data.json
        const inheritanceId = credentials.InheritanceDetails?.inheritanceId || Read()?.InheritanceDetails?.inheritanceId;
        const auditorId = credentials.auditorID?.auditorId || Read()?.auditorID?.auditorId;

        if (!inheritanceId || !auditorId) {
            throw new Error('Required IDs are missing in credentials or data.json');
        }

        // Request body
        const body = {
            status: 'approved',
            rejection_reason: null,
            inheritance_id: inheritanceId,
            auditor_id: auditorId,
        };

        // Make the POST request using the API request context
        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/update_auditor_status/', {
            headers: headers,
            data: body,
        });

        // Validate the response
        if (response.ok()) {
            console.log('Auditor status updated successfully.');
        } else {
            console.error('Failed to update auditor status.', await response.text());
        }
    }


    // Returning to the Merath Portal and using the inherited ID
    async returnToMerathPortal(page: Page): Promise<void> {
        await page.waitForTimeout(5000); // Wait for 5 seconds
        await page.reload();
        const inheritanceId = credentials.InheritanceDetails.inheritanceId;

        if (!inheritanceId) {
            throw new Error('Inheritance ID is not available in credentials.');
        }

        const url = `https://merathdcstg.moj.gov.sa/my-orders/order/${inheritanceId}`;
        console.log(`Navigating to: ${url}`);

        // Open the page in the current tab, and wait until it's fully loaded
        await page.goto(url, { waitUntil: 'load' });

        // Verify page load and ensure tab switch
        console.log(`Returned to Merath portal with Inheritance ID: ${inheritanceId}`);

        // Ensure the tab is active, especially if this page is opened in a new tab
        const allTabs = await page.context().pages(); // Get all open tabs
        const [merathTab, djangoTab] = allTabs;

        // If the Merath portal is not the current tab, bring it to the front
        if (merathTab !== page) {
            await merathTab.bringToFront();
            console.log("Switched back to Merath portal.");
        }

        // Close the Django tab if it was opened in a new tab
        if (djangoTab !== page) {
            await djangoTab.close();
            console.log("Closed the Django tab.");
        }

        // Wait for a longer timeout if necessary to allow for additional actions
        await page.waitForTimeout(5000);  // Adjust this based on your flow

        // Ensure the estateInventoryText is visible and click on it
        await expect(this.estateInventoryText).toBeVisible();
        await this.estateInventoryText.click();
        console.log("Clicked on Estate Inventory Text");

        // Wait for the specific element to appear after page load (adjust selector accordingly)
        await expect(this.allInquiryStatus).toBeVisible();
        await page.waitForTimeout(5000);  // Adjust this based on your flow
    }

    // View Download Button & Clickable
    async decceasedPDFDownload(page: Page): Promise<void> {
        await expect(this.deceasedInfoDownloadButton).toBeVisible();
        await expect(this.reinquiryButton).toBeVisible();
        await this.deceasedInfoDownloadButton.click();
        await page.waitForTimeout(1000);

    }

    async viewAssets(page: Page): Promise<void> {
        await expect(this.cashAsset).toBeVisible();
        // await expect(this.cashAssetStatus).toBeVisible();
        await expect(this.viewCashAssetButton).toBeVisible();
        await this.viewCashAssetButton.click();
        await page.waitForTimeout(1000);

        await expect(this.cashAssetheader).toBeVisible();
        await expect(this.cashinbankaccounts).toBeVisible();
        await expect(this.cashininvestmentaccount).toBeVisible();

        await expect(this.backEstateInventory).toBeVisible();
        await this.backEstateInventory.click();
        await page.waitForTimeout(3000);


    }

    async startCashDivision(page: Page): Promise<void> {
        await expect(this.estateDivisionText).toBeVisible();
        await this.estateDivisionText.click();
        await page.waitForTimeout(1500);
        await this.startDivisionButton.click();
        await page.waitForTimeout(1000);

        try {
            await expect(this.divisionTitle).toBeVisible({ timeout: 300 });
        } catch (error) {
            console.log("divisionTitle is not visible:", error.message);
        }

        try {
            await expect(this.divisionTitle1).toBeVisible({ timeout: 300 });
        } catch (error) {
            console.log("divisionTitle1 is not visible:", error.message);
        }

        try {
            await expect(this.divisionTitle2).toBeVisible({ timeout: 300 });
        } catch (error) {
            console.log("divisionTitle2 is not visible:", error.message);
        }


        try {
            await expect(this.cashAssetTextTitle).toBeVisible({ timeout: 300 });
        } catch (error) {
            console.log("cashAssetTextTitle is not visible:", error.message);
        }

        try {
            await expect(this.investmentAssetTextTitle).toBeVisible({ timeout: 300 });
        } catch (error) {
            console.log("investmentAssetTextTitle is not visible:", error.message);
        }

        try {
            await expect(this.depositAssetTextTitle).toBeVisible({ timeout: 300 });
        } catch (error) {
            console.log("depositAssetTextTitle is not visible:", error.message);
        }

        try {
            await expect(this.fundAssetTextTitle).toBeVisible({ timeout: 300 });
        } catch (error) {
            console.log("fundAssetTextTitle is not visible:", error.message);
        }

        try {
            await expect(this.cashSummryTitle).toBeVisible({ timeout: 300 });
        } catch (error) {
            console.log("fundAssetTextTitle is not visible:", error.message);
        }

        // await expect(this.cashSummaryHeader).toBeVisible();

        const rows = await page.locator('tr.border-b.border-new-neutral-grey-30');

        // Count of rows
        const rowCount = await rows.count();
        let totalSum = 0;

        // Iterate through all rows to calculate the total
        for (let i = 0; i < rowCount; i++) {
            // Get the amount (second <td>)
            const amountText = await rows.nth(i).locator('td:nth-child(2)').textContent();

            console.log(`Row ${i + 1} Amount Text:`, amountText); // Log extracted text

            if (amountText) {
                // Remove any unwanted characters and parse the number
                const cleanedAmount = amountText.trim().replace(/[^\d.-]/g, ''); // Strip non-numeric chars
                const amount = parseFloat(cleanedAmount);

                if (!isNaN(amount)) {
                    totalSum += amount;
                } else {
                    console.log(`Invalid or non-numeric amount in row ${i + 1}: "${amountText}"`);
                }
            } else {
                console.log(`Amount not found in row ${i + 1}`);
            }
        }

        // Verify the total
        // Selector for the total row
        const totalRow = page.locator('tr.py-\\[10px\\]');
        // Get the total amount from the total row
        const totalAmountText = await totalRow.locator('td:nth-child(2)').textContent();

        if (totalAmountText) {
            const totalAmount = parseFloat(totalAmountText.trim().replace(/[^\d.-]/g, ''));
            console.log(`Calculated Total: ${totalSum}`);
            console.log(`Total Row Value: ${totalAmount}`);

            if (totalSum === totalAmount) {
                console.log('The calculated total matches the total row value:', totalAmount);
            } else {
                console.log(`Mismatch! Calculated Total: ${totalSum}, Total Row Value: ${totalAmount}`);
            }
        } else {
            console.log('Total row value not found.');
        }
    }

    async approveCashDivision(page: Page): Promise<void> {

        await expect(this.divisionCheckBox).toBeVisible();
        await this.divisionCheckBox.click();

        // Ensure the approve division button is visible and click it
        await expect(this.approveDivisionButton).toBeVisible();
        await this.approveDivisionButton.click();

        // ----- Input OTP Implementation -----//
        // Selector for all 6 input fields
        const pinInputs = page.locator('input.p-inputtext.p-component.p-inputotp-input[data-pc-name="input"][data-pc-section="root"]');

        // Ensure there are 6 input fields
        const inputCount = await pinInputs.count();
        if (inputCount !== 6) {
            console.log(`Expected 6 input fields, but found ${inputCount}`);
            throw new Error('Invalid number of input fields for PIN');
        }

        // The 6-digit PIN to input
        const pin = '123456';

        // Iterate through each digit and input it into the respective field
        for (let i = 0; i < 6; i++) {
            await pinInputs.nth(i).fill(pin[i]); // Fill each input field with the corresponding digit
        }

        console.log('Successfully entered the 6-digit PIN');

        // Click Verify OTP
        await expect(this.clickVerifyOTP).toBeVisible();
        await this.clickVerifyOTP.click();

        // Click View Bank Information
        await expect(this.viewBankInfo).toBeVisible();
        await this.viewBankInfo.click();
        await page.waitForTimeout(1500);

        // Logout Functionality 
        await expect(this.logOut).toBeVisible();
        await this.logOut.click();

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

    // Function to match IDs and log in with credentials
    async heirApproval(page: Page): Promise<void> {
        // Open URL
        await page.goto('https://merathdcstg.moj.gov.sa/my-orders');

        // Wait for the page to load
        await page.waitForTimeout(3000);

        // Ensure searchRequest is visible before interacting
        const searchRequestInput = this.page.locator(requestDetailsLocators.searchRequest);
        await expect(searchRequestInput).toBeVisible();

        // Wait before filling the 'searchRequest' input field
        await this.page.waitForTimeout(1000);

        const storedRequestNumber = credentials.RequestNumber.reqno || Read()?.RequestNumber?.reqno;

        if (storedRequestNumber) {
            // Fill the extracted or stored ID into the 'searchRequest' input field
            await searchRequestInput.fill(storedRequestNumber);
        }
        await this.page.waitForTimeout(5000);

        // Proceed with Estate Inventory Details interaction
        const viewDetailsButton = this.page.locator(requestDetailsLocators.viewDetailsButton).nth(0);
        await expect(viewDetailsButton).toBeVisible();
        await viewDetailsButton.click();
        await this.page.waitForTimeout(5000);

        await expect(this.estateDivisionText).toBeVisible();
        await this.estateDivisionText.click();
        await page.waitForTimeout(1500);

        await this.showDivisionButton.click();
        await page.waitForTimeout(1000);

        await expect(this.divisionCheckBox).toBeVisible();
        await this.divisionCheckBox.click();

        // Approve division
        await expect(this.approveDivisionButton).toBeVisible();
        await this.approveDivisionButton.click();

        // ----- Input OTP Implementation -----//
        const pinInputs = page.locator('input.p-inputtext.p-component.p-inputotp-input[data-pc-name="input"][data-pc-section="root"]');

        const inputCount = await pinInputs.count();
        if (inputCount !== 6) {
            console.log(`Expected 6 input fields, but found ${inputCount}`);
            throw new Error('Invalid number of input fields for PIN');
        }

        const pin = '123456';

        for (let i = 0; i < 6; i++) {
            await pinInputs.nth(i).fill(pin[i]);  // Fill each input field with the corresponding digit
        }

        console.log('Successfully entered the 6-digit PIN');

        await expect(this.clickVerifyOTP).toBeVisible();
        await this.clickVerifyOTP.click();

        // Click View Bank Information
        await expect(this.viewBankInfo).toBeVisible();
        await this.viewBankInfo.click();
        await page.waitForTimeout(1500);

        // Logout Functionality
        await expect(this.logOut).toBeVisible();
        await this.logOut.click();

        // Clear Local Storage, Cookies, and Cache
        await page.evaluate(() => localStorage.clear());
        console.log('Local storage cleared.');

        const context = page.context();
        await context.clearCookies();
        console.log('Cookies cleared.');
        await context.clearPermissions(); // Clears granted permissions
        console.log('Cache and permissions cleared.');

        console.log('All storage, cache, and cookies cleared after logout.');
    }



    // Heir Inquiries - Celery Task (unchanged)
    async heirInquiries(): Promise<void> {
        const apiContext = await request.newContext();

        const headers = {
            'source-key': '9223d30d-41a9-4d15-a02b-5506441e8d03',
            'Cookie': 'MOJi=1124246026.6007.0000',
        };

        const formData = {
            task_name: 'project.apps.inheritance.heirs_list.tasks.initiate_kyc_process',
        };

        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/tasks/', {
            headers: headers,
            form: formData,
        });

        if (response.ok()) {
            console.log('Heirs Inquiries Created');
        } else {
            console.error('Failed to create Heirs Inquiries', await response.text());
        }
    }

    // Open Heir Inquiries - Searching Heirs (unchanged)
    async openHeirInquiries(page: Page): Promise<void> {
        console.log('Navigating to Heir Inquiry page...');
        await page.goto('https://merathdcstgadmin.moj.gov.sa/admin/heirs_list/heirinquiry/', { waitUntil: 'networkidle' });
        await page.waitForTimeout(3000);

        // Load heir list ID from credentials.ts
        const heirID = credentials.HeirList.heirID || Read()?.HeirList?.heirID

        // Load heir names from JSON file
        const data = JSON.parse(fs.readFileSync('./DeceasedAndHeirs.json', 'utf-8'));

        for (let i = 0; i < data.heirs.length; i++) {
            const heir = data.heirs[i];
            const heirName = heir.name;
            const formattedHeirText = `${heirID} - ${heirName}`;
            console.log(`Processing Heir: ${formattedHeirText}`);

            // Ensure dropdown is interactable
            const dropdown = page.locator('span.select2-selection--single').nth(0);
            await dropdown.waitFor({ state: 'visible', timeout: 5000 });
            console.log('Clicking dropdown...');
            await dropdown.click({ force: true });
            await page.waitForTimeout(1000);

            // Ensure search input is interactable
            const searchInput = page.locator('input.select2-search__field');
            await searchInput.waitFor({ state: 'visible', timeout: 5000 });
            console.log('Typing search text...');
            await searchInput.fill(formattedHeirText);
            await page.waitForTimeout(2000);

            // Ensure heir option is present before clicking
            const specificHeirOption = page.locator(`.select2-results__option:has-text("${formattedHeirText}")`);
            await specificHeirOption.waitFor({ state: 'visible', timeout: 5000 });
            console.log('Selecting heir...');
            await specificHeirOption.first().click({ force: true });
            await page.waitForTimeout(2000);

            // Locate all anchor elements that contain the formattedHeirText
            const heirLinks = page.locator(`a:has-text("${formattedHeirText}")`);
            await heirLinks.nth(0).waitFor({ state: 'visible', timeout: 5000 });
            await heirLinks.nth(0).click();

            console.log('Interacting with SRN number input...');
            await this.heirSRN.click();
            await page.waitForTimeout(2000);

            // Generate a random 15-character alphanumeric string
            const randomNafithNumber = Array.from({ length: 15 }, () =>
                'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 62))
            ).join('');

            credentials.HeirInquiryDetails[`heir${i + 1}`] = {
                SRN: randomNafithNumber,
                MsgUID: '',
                Status: ''
            };
            console.log(`Generated Nafith number for heir ${i + 1}: ${randomNafithNumber}`);

            await this.heirSRN.fill(randomNafithNumber);
            await page.waitForTimeout(1000);

            console.log('Fetching message UID...');
            await this.heirmsgID.waitFor({ state: 'visible', timeout: 5000 });
            const msgUidValue = await this.heirmsgID.inputValue();
            credentials.HeirInquiryDetails[`heir${i + 1}`].MsgUID = msgUidValue;
            console.log(`Stored message UID for heir ${i + 1}: ${msgUidValue}`);

            console.log('Selecting state...');
            await this.heirStatus.waitFor({ state: 'visible', timeout: 5000 });
            await this.heirStatus.click({ force: true });
            await page.waitForTimeout(1000);

            const searchHeirStatusInput = page.locator('input.select2-search__field');
            await searchHeirStatusInput.waitFor({ state: 'visible', timeout: 5000 });
            await searchHeirStatusInput.fill('S1000000');
            console.log(`Entered "S1000000" in the state search field for heir ${i + 1}`);
            await searchHeirStatusInput.press('Enter');
            credentials.HeirInquiryDetails[`heir${i + 1}`].Status = 'S1000000';

            // Save the inquiry
            console.log('Saving inquiry...');
            await this.heirsavedInquiry.waitFor({ state: 'visible', timeout: 5000 });
            await this.heirsavedInquiry.click({ force: true });
            await page.waitForTimeout(3000);

            console.log(`Waiting 30 seconds before processing next heir...`);
            await page.waitForTimeout(15000);
        }
    }

    async openSubmittedRequest(page: Page): Promise<void> {
        await page.goto('https://merathdcstg.moj.gov.sa/my-orders');
        await page.waitForTimeout(5000);

        // Ensure searchRequest is visible before interacting
        const searchRequestInput = this.page.locator(requestDetailsLocators.searchRequest);
        await expect(searchRequestInput).toBeVisible();

        // Wait before filling the 'searchRequest' input field
        await this.page.waitForTimeout(1000);

        // Retrieve stored reqno from credentials
        const reqno = credentials.RequestNumber.reqno || Read()?.RequestNumber?.reqno;
        if (reqno) {
            await searchRequestInput.fill(reqno);  // Fill the stored reqno into the 'searchRequest' input field
        }

        await this.page.waitForTimeout(5000);  // Wait for the search to complete
        await page.waitForTimeout(3000);

        console.log("I am Here");


        // Proceed with Estate Inventory Details interaction
        const viewDetailsButton = this.page.locator(requestDetailsLocators.viewDetailsButton).nth(0);
        await expect(viewDetailsButton).toBeVisible();
        await viewDetailsButton.click();
        await this.page.waitForTimeout(5000);


    }

    async openEstateInventory(page: Page): Promise<void> {
        // Define the selector and expected text
        const locator = '.text-lg.font-bold.text-new-neutral-shades-secondary-dark';
        const expectedText = 'حصر التركة';

        // Wait for the element to be visible in the DOM
        await page.waitForSelector(locator, { state: 'visible' });

        // Find the element with the exact text and click it
        await page.locator(locator, { hasText: expectedText }).click();

    }

    async initiateInquiries(page: Page): Promise<void> {
        // First element: "بدء حصر التركة"
    const startInheritanceLocator = '.text-base.ml-2';
    const startInheritanceText = 'بدء حصر التركة';

    // Second element: "تأكيد"
    const confirmButtonLocator = '.p-button-label[data-pc-section="label"]';
    const confirmButtonText = 'تأكيد';

    // Click on "بدء حصر التركة"
    await page.waitForSelector(startInheritanceLocator, { state: 'visible' });
    await page.locator(startInheritanceLocator, { hasText: startInheritanceText }).click();

    // Wait for and click on "تأكيد"
    await page.waitForSelector(confirmButtonLocator, { state: 'visible' });
    await page.locator(confirmButtonLocator, { hasText: confirmButtonText }).click();
    }


    async openRequestOrdersPage() {
        await this.page.waitForTimeout(5000);
        // Wait until the electronic services tab is visible and clickable
        await this.page.locator(this.openRequestPage).nth(0).waitFor();
        await this.page.locator(this.openRequestPage).nth(0).click();
    }

    async updateAuditorStatus(request: APIRequestContext, deceasedInfo: any): Promise<void> {
        const deceasedInfoId = Number(deceasedInfo.id);
        const apiUrl = `https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/update_auditor_status/${deceasedInfoId}/`;

        console.log(`Making request to: ${apiUrl}`);

        const response = await request.post(apiUrl, {
            headers: {
                'source-key': '9223d30d41a94d15a02b5506441e8d03',
                'Content-Type': 'application/json',
                'Cookie': 'MOJi=1107468810.6007.0000'
            },
            data: { status: 'approved' }
        });

        console.log(`Response Status: ${response.status()}`);
        console.log(`Response Body: ${await response.text()}`);

        // Fail the test if response is not 200
        expect(response.status(), `API returned error: ${await response.text()}`).toBe(200);
    }

    // Retreive Heir Bank Accounts 
    async HeirBankRetrieving(): Promise<void> {
        const apiContext = await request.newContext();
        const data = JSON.parse(fs.readFileSync('./DeceasedAndHeirs.json', 'utf-8'));
        if (!data.heirs || data.heirs.length === 0) {
            console.error("No heirs found in the JSON file!");
            return;
        }

        for (let i = 0; i < data.heirs.length; i++) {
            const heir = data.heirs[i];
            const storedHeir = credentials.HeirInquiryDetails[`heir${i + 1}`];
            if (!storedHeir) {
                console.error(`Heir ${i + 1} details not found in stored data!`);
                continue;
            }

            const accNumFirst = AccNum();
            const ibanNumFirst = IBAN(accNumFirst);
            const accNumSecond = AccNum();
            const ibanNumSecond = IBAN(accNumSecond);

            credentials.HeirBankAccounts = {
                accFirst: accNumFirst,
                ibanFirst: ibanNumFirst,
                accSecond: accNumSecond,
                ibanSecond: ibanNumSecond
            };

            update("HeirBankAccounts", {
                accFirst: accNumFirst,
                ibanFirst: ibanNumFirst,
                accSecond: accNumSecond,
                ibanSecond: ibanNumSecond
            });

            const headers = {
                'Content-Type': 'application/json',
                'Cookie': 'MOJi=1124246026.6007.0000',
            };

            const body = {
                Envelope: {
                    Header: {
                        MsgHdrRq: {
                            MsgUID: '106-1-bff7372f-6660-4200-98d1-b7ec3b358d83',
                            Cnfd: '0',
                            PID: '10100',
                            CRN: storedHeir.MsgUID,
                            Status: storedHeir.Status,
                            SRN: storedHeir.SRN,
                            MsgDtTm: '2024-07-29T09:18:10',
                            ChID: 'B2B',
                        },
                    },
                    Body: {
                        RPGetAcctsInfoCallBackRq: {
                            FIRsGetAcctsInfo: [
                                {
                                    AcctsList: {
                                        AccInfo: [
                                            {
                                                AccStatus: '01',
                                                PrdUsrsList: {
                                                    UsrInfo: [
                                                        {
                                                            Name: heir.name,
                                                            Id: heir.id,
                                                            UsrType: '01',
                                                            IdType: '1'
                                                        }
                                                    ]
                                                },
                                                AvailBal: '1000',
                                                AccNum: accNumFirst,
                                                TotBal: '1000',
                                                JntAcc: 'n',
                                                IBAN: ibanNumFirst,
                                                AccType: 'حساب جاري',
                                                AccCur: '1',
                                                BalDt: '2024-07-29',
                                            }
                                        ]
                                    },
                                    FIRsStatus: 'S0000000',
                                    FICode: '6',
                                },
                                {
                                    AcctsList: {
                                        AccInfo: [
                                            {
                                                AccStatus: '01',
                                                PrdUsrsList: {
                                                    UsrInfo: [
                                                        {
                                                            Name: heir.name,
                                                            Id: heir.id,
                                                            UsrType: '01',
                                                            IdType: '1'
                                                        }
                                                    ]
                                                },
                                                AvailBal: '5000',
                                                AccNum: accNumSecond,
                                                TotBal: '5000',
                                                JntAcc: 'n',
                                                IBAN: ibanNumSecond,
                                                AccType: 'حساب جاري',
                                                AccCur: '1',
                                                BalDt: '2024-07-29',
                                            }
                                        ]
                                    },
                                    FIRsStatus: 'S0000000',
                                    FICode: '1',
                                }
                            ]
                        }
                    }
                }
            };

            const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/callback/heir-bank-account', {
                headers: headers,
                data: body,
            });

            const responseJson = await response.json(); // Get the JSON response

            if (response.status() !== 200) {
                console.error(`Error for Heir ${i + 1}:`, response.status(), responseJson);
            } else {
                console.log(`Response for Heir ${i + 1}:`, responseJson);
            }
        }
    }

    async initializeApiContext() {
        this.apiContext = await request.newContext();
    }

    async fetchBillingToken() {
        const apiContext = await request.newContext();

        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/Billing_Integrate/', {
            headers: {
                'Content-Type': 'application/json',
                'Cookie': 'MOJi=1124246026.6007.0000; csrftoken=UkRFhpw3xENoQcHYomoPYvUcLQ3E7NVg; MOJi=!/w5NiAfj+5jhOklMIybQlNXbENDlhERS0jdaDL/ZfzthPZTQU7l06PyZHI26V5Pz4iJ/qZzVxCK7qXPUDGnB/EntnKkCXgmogSKGF172/1Xoa2pzVPvL1Oaw+73x4ox9XLBPRwGZVQt49WHZrtlQmH5hkGYMC80=',
            },
            data: {
                api_key: 'ZGY3NjozYWFh',
            },
        });

        if (response.ok()) {
            const responseBody = await response.json();
            const extractedToken = responseBody.result?.token;

            if (extractedToken) {
                credentials.BillingsToken = { token: extractedToken };
                update('BillingsToken', { token: extractedToken });
                console.log('Billing token stored:', credentials.BillingsToken);
            } else {
                console.error('Token not found in response:', responseBody);
            }
        } else {
            console.error('API request failed with status:', response.status());
        }
    }

    // Tarika Fund Transfer Status - Bank Account 
    async sendTarikaFundTransferStatusBank() {
        const apiContext = await request.newContext();

        const requestBody = {
            model: {
                idNumber: deceasedInfo.id,
                assetType: 240,
                TarikaRequestNumber: credentials.estateDivisiin.estateDivisionID || Read()?.estateDivisiin?.estateDivisionID,
                requestStatus: 1,
                BankAccountStatusList: [
                    {
                        IBAN: credentials.DeceasedBankAccount.ibanFirst || Read()?.DeceasedBankAccount?.ibanFirst,
                        ErrorCode: null,
                        ErrorDescription: null,
                        Amount: 100,
                        ExchangeRate: null,
                        transactionStatus: "250",
                    },
                    {
                        IBAN: credentials.DeceasedBankAccount.ibanSecond || Read()?.DeceasedBankAccount?.ibanSecond,
                        ErrorCode: null,
                        ErrorDescription: null,
                        Amount: 100,
                        ExchangeRate: null,
                        transactionStatus: "250",
                    },
                ],
                IsCompleted: false,
            },
        };

        // ✅ Print request payload to console before sending request
        console.log('🔄 Sending Tarika Fund Transfer Status Payload:', JSON.stringify(requestBody, null, 2));

        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/Transfer_Tarika_Funds_Status/', {
            headers: {
                'Content-Type': 'application/json',
                'tarekat-billing-intg': credentials.BillingsToken.token || Read()?.BillingsToken?.token,
                'Cookie': 'MOJi=1124246026.6007.0000; csrftoken=UkRFhpw3xENoQcHYomoPYvUcLQ3E7NVg; MOJi=!/w5NiAfj+5jhOklMIybQlNXbENDlhERS0jdaDL/ZfzthPZTQU7l06PyZHI26V5Pz4iJ/qZzVxCK7qXPUDGnB/EntnKkCXgmogSKGF172/1Xoa2pzVPvL1Oaw+73x4ox9XLBPRwGZVQt49WHZrtlQmH5hkGYMC80=',
            },
            data: requestBody,
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('✅ Full Tarika Fund Transfer Status Response:', JSON.stringify(responseBody, null, 2));
            return responseBody;
        } else {
            console.error('❌ Failed to send Tarika Fund Transfer Status:', response.status(), await response.text());
            return null;
        }
    }

    // Tarika Fund Transfer Status - Investment  Account 
    async sendTarikaFundTransferStatusInvestment() {
        const apiContext = await request.newContext();

        const response = await apiContext.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/Transfer_Tarika_Funds_Status/', {
            headers: {
                'Content-Type': 'application/json',
                'tarekat-billing-intg': credentials.BillingsToken.token || Read()?.BillingsToken?.token,
                'Cookie': 'MOJi=1124246026.6007.0000; csrftoken=UkRFhpw3xENoQcHYomoPYvUcLQ3E7NVg; MOJi=!/w5NiAfj+5jhOklMIybQlNXbENDlhERS0jdaDL/ZfzthPZTQU7l06PyZHI26V5Pz4iJ/qZzVxCK7qXPUDGnB/EntnKkCXgmogSKGF172/1Xoa2pzVPvL1Oaw+73x4ox9XLBPRwGZVQt49WHZrtlQmH5hkGYMC80=',
            },
            data: {
                model: {
                    idNumber: deceasedInfo.id,
                    assetType: 241,
                    TarikaRequestNumber: credentials.estateDivisiin.estateDivisionID || Read()?.estateDivisiin?.estateDivisionID,
                    requestStatus: 1,
                    InvestmentAccountList: [
                        {
                            transactionStatus: "250",
                            AccountNumber: credentials.DeceasedInvestmentAccount.accFirst || Read()?.DeceasedInvestmentAccount?.accFirst
                        },
                        {
                            transactionStatus: "250",
                            AccountNumber: credentials.DeceasedInvestmentAccount.accSecond || Read()?.DeceasedInvestmentAccount?.accSecond
                        }
                    ],

                    IsCompleted: true,
                },
            },
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Response:', responseBody);
            return responseBody;
        } else {
            console.error('API request failed with status:', response.status(), await response.text());
            return null;
        }
    }

    // Tarika Distribution Request
    async sendTarikaDistributeRequest() {
        const response = await this.page.request.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/Tarika_Distribute_Req/', {
            headers: {
                'Content-Type': 'application/json',
                'tarekat-billing-intg': credentials.BillingsToken.token || Read()?.BillingsToken?.token,
                'Cookie': 'MOJi=!/w5NiAfj+5jhOklMIybQlNXbENDlhERS0jdaDL/ZfzthPZTQU7l06PyZHI26V5Pz4iJ/qZzVxCK7qXPUDGnB/EntnKkCXgmogSKGF172/1Xoa2pzVPvL1Oaw+73x4ox9XLBPRwGZVQt49WHZrtlQmH5hkGYMC80=',
            },
            data: {
                idNumber: deceasedInfo.id,
                idType: 1,
                TarikaRequestNumber: credentials.estateDivisiin.estateDivisionID || Read()?.estateDivisiin?.estateDivisionID,
            },
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Full Tarika Distribute Request Response:', JSON.stringify(responseBody, null, 2));

            // ✅ Extract WarithList from response
            const warithList = responseBody.result?.WarithList || [];

            if (warithList.length > 0) {
                // ✅ Store in credentials.ts for runtime access, rounding share to 2 decimal places
                credentials.WarithList = warithList.map(warith => ({
                    id: warith.id,
                    share: parseFloat(parseFloat(warith.share).toFixed(2)), // ✅ Convert to number then fix decimals
                }));

                console.log('Stored in credentials.ts:', credentials.WarithList);

                // ✅ Store in data.json for persistent access using updateJson
                update('WarithList', credentials.WarithList);

                console.log('Stored in data.json');
            } else {
                console.log('WarithList is empty or missing.');
            }

            return responseBody;
        } else {
            console.error('Failed to send Tarika Distribute Request:', response.status(), await response.text());
            return null;
        }
    }

    // Transfer Heir Results
    // async sendTransferHeirResult() {
    //     // ✅ Read data from data.json
    //     const storedData = Read();
    //     const warithList = storedData.WarithList || [];
    //     const heirBankAccounts = storedData.HeirBankAccounts || {};

    //     // ✅ Read DeceasedAndHeirs.json to get heir names
    //     const deceasedHeirsFilePath = path.join(__dirname, 'DeceasedAndHeirs.json');
    //     let deceasedHeirsData: any = { heirs: [] };

    //     if (fs.existsSync(deceasedHeirsFilePath)) {
    //         const fileContent = fs.readFileSync(deceasedHeirsFilePath, 'utf8');
    //         deceasedHeirsData = JSON.parse(fileContent);
    //     }

    //     // ✅ Transform WarithList into heirs format with name replacement & IBAN logic
    //     const heirs = warithList.map((warith, index) => {
    //         const matchingHeir = deceasedHeirsData.heirs.find(heir => heir.id === warith.id);

    //         // ✅ Select IBAN from data.json based on index
    //         let iban = warith.iban || '';
    //         if (index === 0 && heirBankAccounts.ibanFirst) {
    //             iban = heirBankAccounts.ibanFirst;
    //         } else if (index === 1 && heirBankAccounts.ibanSecond) {
    //             iban = heirBankAccounts.ibanSecond;
    //         }

    //         return {
    //             idNumber: warith.id,
    //             idType: 1,
    //             name: warith.name,
    //             IBAN: iban,
    //             TRF_Status: 250,
    //             TRF_amount: parseFloat(parseFloat(warith.share).toFixed(2)),
    //             ErrorCode: null,
    //             TarikaRequestNumber: credentials.estateDivisiin?.estateDivisionID || storedData.estateDivisiin?.estateDivisionID,
    //         };
    //     });

    //     const requestBody = {
    //         idNumber: deceasedInfo.id,
    //         heirs,
    //     };

    //     // ✅ Print request payload to console
    //     console.log('🔄 Sending Transfer Heir Result Payload:', JSON.stringify(requestBody, null, 2));

    //     const response = await this.page.request.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/Transfer_Funds_result/', {
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'tarekat-billing-intg': credentials.BillingsToken?.token || storedData?.BillingsToken?.token,
    //             'Cookie': 'MOJi=!/w5NiAfj+5jhOklMIybQlNXbENDlhERS0jdaDL/ZfzthPZTQU7l06PyZHI26V5Pz4iJ/qZzVxCK7qXPUDGnB/EntnKkCXgmogSKGF172/1Xoa2pzVPvL1Oaw+73x4ox9XLBPRwGZVQt49WHZrtlQmH5hkGYMC80=',
    //         },
    //         data: requestBody,
    //     });

    //     if (response.ok()) {
    //         const responseBody = await response.json();
    //         console.log('✅ Full Transfer Heir Result Response:', JSON.stringify(responseBody, null, 2));
    //         return responseBody;
    //     } else {
    //         console.error('❌ Failed to send Transfer Heir Result:', response.status(), await response.text());
    //         return null;
    //     }
    // }

    async sendTransferHeirResult() {
        // ✅ Read data from data.json
        const storedData = Read();
        const warithList = storedData.WarithList || [];
        const heirBankAccounts = storedData.HeirBankAccounts || {};
        const storedHeirs = storedData.heirs || [];

        // ✅ Transform WarithList into heirs format with name from data.json
        const heirs = warithList.map((warith, index) => {
            // Ensure ID type consistency
            const warithId = String(warith.id).trim();
            const matchingHeir = storedHeirs.find((heir: any) => String(heir.id).trim() === warithId);

            if (!matchingHeir) {
                console.error(`❌ No matching heir found for ID in data.json: ${warithId}`);
            }

            // Select IBAN from data.json based on index
            let iban = warith.iban || '';
            if (index === 0 && heirBankAccounts.ibanFirst) {
                iban = heirBankAccounts.ibanFirst;
            } else if (index === 1 && heirBankAccounts.ibanSecond) {
                iban = heirBankAccounts.ibanSecond;
            }

            return {
                idNumber: warith.id,
                idType: 1,
                name: matchingHeir ? matchingHeir.name : warith.name || '', // Prefer name from data.json
                IBAN: iban,
                TRF_Status: 250,
                TRF_amount: parseFloat(parseFloat(warith.share).toFixed(2)),
                ErrorCode: null,
            };
        });

        const requestBody = {
            idNumber: deceasedInfo.id,
            TarikaRequestNumber: credentials.estateDivisiin?.estateDivisionID || storedData.estateDivisiin?.estateDivisionID,
            heirs,
        };

        console.log('🔄 Sending Transfer Heir Result Payload:', JSON.stringify(requestBody, null, 2));

        const response = await this.page.request.post('https://merathdcstgadmin.moj.gov.sa/api/v1/inheritance/Transfer_Funds_result/', {
            headers: {
                'Content-Type': 'application/json',
                'tarekat-billing-intg': credentials.BillingsToken?.token || storedData?.BillingsToken?.token,
                'Cookie': 'MOJi=!/w5NiAfj+5jhOklMIybQlNXbENDlhERS0jdaDL/ZfzthPZTQU7l06PyZHI26V5Pz4iJ/qZzVxCK7qXPUDGnB/EntnKkCXgmogSKGF172/1Xoa2pzVPvL1Oaw+73x4ox9XLBPRwGZVQt49WHZrtlQmH5hkGYMC80=',
            },
            data: requestBody,
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('✅ Full Transfer Heir Result Response:', JSON.stringify(responseBody, null, 2));
            return responseBody;
        } else {
            console.error('❌ Failed to send Transfer Heir Result:', response.status(), await response.text());
            return null;
        }
    }


}


