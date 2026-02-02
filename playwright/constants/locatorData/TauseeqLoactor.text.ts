export const TauseeqLocators = {
    usernameField: 'label:text("اسم المستخدم")',
    passwordField: 'label:text("كلمه المرور")',
    loginButton: 'button:text("تسجيل الدخول")',
    dashboardTextTauseeq: 'h1:has-text("مركز التدقيق")',
    cancelRequestLocator: 'label[for="input-66"]:text("رقم الطلب أو الوثيقة")',
    selectRequestType: 'input[name="ddlInput_requestType_QcTestAuto"]',
    selectAllOption: 'div.v-list-item__content:text("أختر الكل")',
    searchRequestButton: 'button:has-text("بحث")',
    cancelRequestContinue: 'button:has-text("عرض الطلب")',
    requestDetails: '//h1[@class="ml-8 text-h5" and text()="تفاصيل الطلب"]',
    // Locator for بيانات المتوفى
    deceasedInput: 'input#input-356[placeholder="اختر"]',

    // Locator for بيانات مقدم الطلب
    applicantInput: 'input#input-397[placeholder="اختر"]',

    // Locator for بيانات الورثة
    heirsInput: 'input#input-448[placeholder="اختر"]',

    // Locator for بيانات الشهود
    witnessesInput: 'input#input-503[placeholder="اختر"]',

    deceasedCancelType: '//div[text()="مقبول"]' ,

    applicantCancelType : 'div.v-list-item__title:text("ارجاع الطلب لعدم اكمال البيانات")',

    heirsCancelType: 'div.v-list-item__title:text("بيانات الورثة")',

    witnessCancelType : 'div.v-list-item__title:text("بيانات الشهود")' , 

    cancelRequestButton : 'span.v-btn__content:has-text("رفض الطلب")',

    selectRejectionType : 'div.v-input--selection-controls__ripple',

    saveCancelRequestButton: 'span.v-btn__content:has-text("حفظ")',

    yesProceed : 'span.v-btn__content:text("نعم")'
};

export default TauseeqLocators;
