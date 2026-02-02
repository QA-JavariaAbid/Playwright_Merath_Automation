import { test, expect } from '@playwright/test'
import LandingPage from '../pages/landingPage.page';
import NafithLoginPage from '../pages/utils/nafithLogin.page';
import HomePage from '../pages/homepage/homePage.page';
import { credentials } from '../constants/credentails';
import Helppage from '../pages/crmPage.page';
import RequestPage from '../pages/RequestPage.page';
import HeirRequest from '../pages/electronicServices/heirRequest.page';
import EstateInventory from '../pages/EstateInventory/EstateInventory.page'
import { Page, BrowserContext, Browser } from '@playwright/test';
import { formConfig, formData } from '../constants/testData/complaintForm.text';
import { crmLocatorData } from '../constants/locatorData/crmLocators.text';


test('E2E CRM Test', async ({ page, browser }) => {

     const landingPage = new LandingPage(page);
     const nafithLoginPage = new NafithLoginPage(page);
     const homePage = new HomePage(page);
     const requestPage = new RequestPage(page);
     const heirRequest = new HeirRequest(page);
     const helpPage = new Helppage(page);


     await landingPage.open();
     await landingPage.clickLoginbuttonLandingPage()
     await nafithLoginPage.clickNafathLoginButton()
     await nafithLoginPage.loginWithCredentials(credentials.Najiz01.username, credentials.Najiz01.password)
     await homePage.verifyHomepageAfterLogin()
     await helpPage.navigateToOrdersPage()
     await helpPage.fetchReqNoAndDeceased()



     await helpPage.navigateToHelpTab()
     await helpPage.verifyNavigationtoHelpTab()
     await helpPage.verifyTitleOnHelpTab()
     await helpPage.verifyDescOnHelpTab()
     await helpPage.navigateToComplaintPage()
     await helpPage.verifyURLOnComplaintPage()
     await helpPage.verifyTitleOnComplaintPage()
     await helpPage.verifyButtonIsVisible(crmLocatorData.backButton)



     //Step 1
     await helpPage.navigateToComplaintForm()
     await helpPage.verifyURLOnComplaintForm()  
     await helpPage.clickButton(crmLocatorData.backButton)
     await helpPage.verifyURLOnComplaintPage()
     await helpPage.navigateToComplaintForm()
     // await helpPage.setCRMUserInfo()
     await helpPage.verifyUserInfo(helpPage.userInfo)
     await helpPage.verifyApplicantTypeSelection()
     await helpPage.fillMobileNumber('')
     await helpPage.verifyRequiredField(crmLocatorData.applicantMobNo,crmLocatorData.requiredMobNoErrorText)
     await helpPage.fillMobileNumber('1111')
     await helpPage.verifyInvalidMobNoError()
     await helpPage.fillMobileNumber('0512345678')
     await helpPage.generateOtp()



     //OTP Verification
     await helpPage.enterInvalidOTP('0000')
     await helpPage.clickVerifyButton()
     await helpPage.verifyInvalidOtpError()
     await helpPage.clickButton(crmLocatorData.cancelOtpButton)
     await helpPage.verifyOtpDialogClosed()
     await helpPage.generateOtp()


     //Open django
     const context = await browser.newContext();
     const djangoPage = await context.newPage(); 
     const django = new Helppage(djangoPage);

     await django.openDjango(djangoPage); // Call openDjango
     await django.djangoLogin(djangoPage);
     await django.openOTPModel(djangoPage);
     const nationalID = await helpPage.userInfo.user_details.id_number
     console.log('National ID:', nationalID);
     await django.searchOtpByNationalID(nationalID);
     var otp = await django.saveOTP();
     await djangoPage.close();

     await helpPage.enterOTP(otp)
     await helpPage.clickVerifyButton()



     //Step 2 
     await helpPage.navigateToNextStep()
     await helpPage.verifySecondTabIsSelected()
     await helpPage.verifyTitleOnSecondStep()
     await helpPage.selectTicketType()
     await helpPage.verifyTicketTypeSelected()
     await helpPage.selectMainCategory(Object.keys(formConfig)[0])
     await helpPage.verifyCategorySelected()
     await helpPage.selectSubCategory(Object.keys(formConfig['خدمة حصر التركة'])[1])
     await helpPage.verifySubCategorySelected()
     await helpPage.fillFormData(formData) 
     await helpPage.navigateToNextStep()


     //Step 3

     await helpPage.verifyDetails()
     await helpPage.clickButton(crmLocatorData.createButtonLocator)
     await helpPage.confirmTicketCreation()
     await helpPage.verifyTicketCreatedDialog()
     await helpPage.clickDialogCloseButton()



     //Add notes to ticket

     await helpPage.clickViewTicketDetailsButton()
     await helpPage.verifyButtonIsVisible(crmLocatorData.addNoteButton)
     await helpPage.clickButton(crmLocatorData.addNoteButton)
     await helpPage.verifyAddNoteDialogIsOpened()
     await helpPage.verifyArabicTextOfDialog()
     await helpPage.verifyAddNoteInputField()
     await helpPage.addNoteDescription('')
     await helpPage.verifyRequiredField(crmLocatorData.addNoteInputFieldLocator, crmLocatorData.requiredMobNoErrorText)
     await helpPage.addNoteDescription('mmm')
     await helpPage.verifyRequiredField(crmLocatorData.addNoteInputFieldLocator, crmLocatorData.inputValidationErrorText)
     await helpPage.uploadFile(crmLocatorData.addNoteFileUploadField,['playwright/constants/attachments/10MB.jpg'])
     await helpPage.verifyAttachmentError(crmLocatorData.attachmentLimitErrorLocator, crmLocatorData.attachmentLimitErrorText)
     await helpPage.uploadFile(crmLocatorData.addNoteFileUploadField,['playwright/constants/attachments/file1MB.jpg'])
     await helpPage.verifyAttachmentError(crmLocatorData.attachmentBase64ErrorLocator, crmLocatorData.attachmentBase64ErrorText)
     await helpPage.uploadFile(crmLocatorData.addNoteFileUploadField,['playwright/constants/attachments/invalidFile.txt'])
     await helpPage.verifyAttachmentError(crmLocatorData.attachmentLimitErrorLocator, crmLocatorData.attachmetInvalidFileErrorText)
     await helpPage.uploadFile(crmLocatorData.addNoteFileUploadField,['playwright/constants/attachments/dummy.pdf', 'playwright/constants/attachments/validjpg.jpg', 'playwright/constants/attachments/merath logo.png', 'playwright/constants/attachments/validbmp.bmp'])


})